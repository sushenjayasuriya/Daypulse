import {
  COUNTRIES,
  EXTRA_COUNTRY_META,
  countryCodeToFlag,
} from '../data/countries';
import {
  getCuratedCountryHolidays,
  hasRichCuratedHolidays,
} from '../data/curatedCountryHolidays';
import type {
  CalendarEvent,
  CountryMeta,
  EventCategory,
  HolidayDataStatus,
} from '../types/calendar';

interface NagerHolidayRaw {
  date: string;
  localName: string;
  name: string;
  countryCode: string;
  fixed: boolean;
  global: boolean;
  counties: string[] | null;
  launchYear: number | null;
  types: string[];
}

interface NagerCountryRaw {
  countryCode: string;
  name: string;
}

interface CachedHolidaysEntry {
  timestamp: number;
  events: CalendarEvent[];
}

const HOLIDAY_CACHE_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours
const COUNTRIES_CACHE_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const memoryHolidayCache = new Map<string, CalendarEvent[]>();

function mapNagerCategory(types: string[]): EventCategory {
  const publicTypes = ['Public', 'Bank', 'School', 'Authorities'];
  if (types?.some((t) => publicTypes.includes(t))) {
    return 'public';
  }
  return 'observance';
}

function normalizeNagerHolidays(raw: NagerHolidayRaw[], countryCode: string): CalendarEvent[] {
  return raw.map((item, idx) => ({
    id: `nager-${countryCode}-${item.date}-${idx}`,
    date: item.date,
    name: item.name,
    localName: item.localName && item.localName !== item.name ? item.localName : undefined,
    category: mapNagerCategory(item.types),
    isNationwide: item.global,
    counties: item.counties ?? undefined,
    description: item.types?.length ? `${item.types.join(', ')} holiday` : undefined,
    source: 'nager',
  }));
}

export async function fetchAvailableCountries(): Promise<CountryMeta[]> {
  const merged = new Map<string, CountryMeta>();
  for (const c of COUNTRIES) {
    merged.set(c.code, c);
  }

  const addNagerCountry = (item: NagerCountryRaw) => {
    const code = item.countryCode.toUpperCase();
    if (merged.has(code)) return;
    const extra = EXTRA_COUNTRY_META[code];
    merged.set(code, {
      code,
      name: item.name,
      flag: countryCodeToFlag(code),
      region: extra?.region ?? 'Europe',
      timezones: extra?.timezones ?? ['UTC'],
      weekStart: extra?.weekStart ?? 1,
      coords: extra?.coords ?? [20, 0],
    });
  };

  const cacheKey = 'daypulse-available-countries-v3';
  try {
    const rawCache = localStorage.getItem(cacheKey);
    if (rawCache) {
      const parsed = JSON.parse(rawCache) as { timestamp: number; list: NagerCountryRaw[] };
      if (Date.now() - parsed.timestamp < COUNTRIES_CACHE_TTL_MS) {
        for (const item of parsed.list) {
          addNagerCountry(item);
        }
        return Array.from(merged.values());
      }
    }
  } catch {
    // ignore cache error
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch('https://date.nager.at/api/v3/AvailableCountries', {
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (res.ok) {
      const list = (await res.json()) as NagerCountryRaw[];
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), list }));
      } catch {
        // ignore storage quota
      }
      for (const item of list) {
        addNagerCountry(item);
      }
    }
  } catch {
    // gracefully keep bundled list
  }

  return Array.from(merged.values());
}

export interface HolidayFetchResult {
  events: CalendarEvent[];
  status: HolidayDataStatus;
  warning?: string;
}

export async function fetchCountryHolidays(
  countryCode: string,
  year: number
): Promise<HolidayFetchResult> {
  const code = countryCode.toUpperCase();
  const key = `${code}:${year}`;

  const memHit = memoryHolidayCache.get(key);
  if (memHit) {
    return { events: memHit, status: 'cache' };
  }

  const lsKey = `daypulse-holidays-v1:${key}`;
  try {
    const raw = localStorage.getItem(lsKey);
    if (raw) {
      const parsed = JSON.parse(raw) as CachedHolidaysEntry;
      if (Date.now() - parsed.timestamp < HOLIDAY_CACHE_TTL_MS && Array.isArray(parsed.events)) {
        memoryHolidayCache.set(key, parsed.events);
        return { events: parsed.events, status: 'cache' };
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${code}`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok && res.status !== 204) {
      const rawList = (await res.json()) as NagerHolidayRaw[];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const events = normalizeNagerHolidays(rawList, code);
        memoryHolidayCache.set(key, events);
        try {
          localStorage.setItem(lsKey, JSON.stringify({ timestamp: Date.now(), events }));
        } catch {
          // ignore storage quota
        }
        return { events, status: 'live' };
      }
    }

    // Country not covered by Nager.Date (e.g., India, UAE, Saudi Arabia, Malaysia, etc.)
    const curated = getCuratedCountryHolidays(code, year);
    memoryHolidayCache.set(key, curated);
    return {
      events: curated,
      status: 'curated',
      warning: hasRichCuratedHolidays(code)
        ? undefined
        : 'Showing curated core holidays for this country.',
    };
  } catch {
    // Check stale localStorage cache before curated fallback
    try {
      const raw = localStorage.getItem(lsKey);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedHolidaysEntry;
        if (Array.isArray(parsed.events) && parsed.events.length > 0) {
          return {
            events: parsed.events,
            status: 'offline',
            warning: 'Live API unreachable — showing cached country holidays.',
          };
        }
      }
    } catch {
      // ignore
    }

    const curated = getCuratedCountryHolidays(code, year);
    return {
      events: curated,
      status: hasRichCuratedHolidays(code) ? 'curated' : 'offline',
      warning: hasRichCuratedHolidays(code)
        ? undefined
        : 'Live API unreachable — showing curated fallback holidays.',
    };
  }
}
