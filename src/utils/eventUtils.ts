import type { CalendarEvent, EventCategory, PersonalEvent } from '../types/calendar';

export const CATEGORY_META: Record<
  EventCategory,
  {
    label: string;
    shortLabel: string;
    dotClass: string;
    pillClass: string;
    badgeClass: string;
    confettiColors: string[];
  }
> = {
  public: {
    label: 'Public Holiday',
    shortLabel: 'Public',
    dotClass: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]',
    pillClass:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    badgeClass:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
    confettiColors: ['#10b981', '#34d399', '#6ee7b7', '#22d3ee'],
  },
  observance: {
    label: 'Observance',
    shortLabel: 'Observance',
    dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.75)]',
    pillClass:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    badgeClass:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35',
    confettiColors: ['#f59e0b', '#fbbf24', '#fcd34d', '#fb7185'],
  },
  global: {
    label: 'Global Day',
    shortLabel: 'Global',
    dotClass: 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.75)]',
    pillClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35',
    confettiColors: ['#0ea5e9', '#38bdf8', '#818cf8', '#22d3ee'],
  },
  astronomical: {
    label: 'Astronomical',
    shortLabel: 'Astro',
    dotClass: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.75)]',
    pillClass:
      'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
    badgeClass:
      'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/35',
    confettiColors: ['#8b5cf6', '#a78bfa', '#c084fc', '#38bdf8'],
  },
  personal: {
    label: 'Personal',
    shortLabel: 'Personal',
    dotClass: 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.75)]',
    pillClass:
      'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    badgeClass:
      'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35',
    confettiColors: ['#f43f5e', '#fb7185', '#f472b6', '#fbbf24'],
  },
};

const CATEGORY_PRIORITY: Record<EventCategory, number> = {
  public: 0,
  personal: 1,
  observance: 2,
  astronomical: 3,
  global: 4,
};

export function personalToCalendarEvents(items: PersonalEvent[]): CalendarEvent[] {
  return items.map((item) => ({
    id: item.id,
    date: item.date,
    name: item.name,
    category: 'personal',
    isNationwide: true,
    description: item.description,
    source: 'personal',
  }));
}

export function mergeAndSortEvents(
  countryEvents: CalendarEvent[],
  globalEvents: CalendarEvent[],
  personalEvents: CalendarEvent[]
): CalendarEvent[] {
  const combined = [...countryEvents, ...personalEvents];
  const seen = new Set(
    combined.map((e) => `${e.date}::${e.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`)
  );

  for (const g of globalEvents) {
    const key = `${g.date}::${g.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(g);
    }
  }

  return combined.sort((a, b) => {
    const dateCmp = a.date.localeCompare(b.date);
    if (dateCmp !== 0) return dateCmp;
    return CATEGORY_PRIORITY[a.category] - CATEGORY_PRIORITY[b.category];
  });
}

export function groupEventsByDate(events: CalendarEvent[]): Map<string, CalendarEvent[]> {
  const map = new Map<string, CalendarEvent[]>();
  for (const event of events) {
    const list = map.get(event.date);
    if (list) {
      list.push(event);
    } else {
      map.set(event.date, [event]);
    }
  }
  return map;
}

export function findNextUpcomingEvent(
  events: CalendarEvent[],
  todayIso: string
): CalendarEvent | null {
  const upcoming = events.filter((e) => e.date >= todayIso);
  if (upcoming.length === 0) return null;

  // Prefer public/observance/personal over generic global on a later date,
  // but if today has any event, prioritize today's highest-priority event!
  const todayEvents = upcoming.filter((e) => e.date === todayIso);
  if (todayEvents.length > 0) {
    return todayEvents[0];
  }

  // Otherwise find the earliest date with a country holiday/personal/astro, or earliest overall
  const priorityUpcoming = upcoming.find(
    (e) => e.category === 'public' || e.category === 'personal' || e.category === 'observance'
  );
  return priorityUpcoming ?? upcoming[0];
}
