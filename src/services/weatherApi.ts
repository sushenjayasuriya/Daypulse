export type WeatherKind =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'rain'
  | 'snow'
  | 'storm';

export interface CountryWeather {
  tempC: number;
  feelsLikeC: number;
  windKmh: number;
  isDay: boolean;
  label: string;
  kind: WeatherKind;
  sunriseLabel: string; // HH:MM
  sunsetLabel: string; // HH:MM
  daylightDurationLabel: string;
}

interface CachedWeatherEntry {
  timestamp: number;
  data: CountryWeather;
}

const WEATHER_CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes
const memoryWeatherCache = new Map<string, CachedWeatherEntry>();

function decodeWmoCode(code: number): { label: string; kind: WeatherKind } {
  if (code === 0) return { label: 'Clear Sky', kind: 'clear' };
  if (code === 1 || code === 2) return { label: 'Partly Cloudy', kind: 'partly' };
  if (code === 3) return { label: 'Overcast', kind: 'cloudy' };
  if (code === 45 || code === 48) return { label: 'Foggy', kind: 'fog' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: 'Rain', kind: 'rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Snow', kind: 'snow' };
  }
  if (code >= 95) return { label: 'Thunderstorm', kind: 'storm' };
  return { label: 'Fair', kind: 'partly' };
}

function extractTimeHm(isoDateTime: string | undefined): string {
  if (!isoDateTime || !isoDateTime.includes('T')) return '--:--';
  return isoDateTime.split('T')[1].slice(0, 5);
}

function computeDaylightDuration(sunrise: string, sunset: string): string {
  const [srH, srM] = sunrise.split(':').map(Number);
  const [ssH, ssM] = sunset.split(':').map(Number);
  if ([srH, srM, ssH, ssM].some((v) => Number.isNaN(v))) return '';
  const totalMinutes = Math.max(0, ssH * 60 + ssM - (srH * 60 + srM));
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${hours}h ${mins}m daylight`;
}

export async function fetchCountryWeather(
  countryCode: string,
  coords: [number, number],
  timezone: string
): Promise<CountryWeather | null> {
  const key = `${countryCode.toUpperCase()}:${timezone}`;
  const mem = memoryWeatherCache.get(key);
  if (mem && Date.now() - mem.timestamp < WEATHER_CACHE_TTL_MS) {
    return mem.data;
  }

  const lsKey = `daypulse-weather-v1:${key}`;
  try {
    const raw = localStorage.getItem(lsKey);
    if (raw) {
      const parsed = JSON.parse(raw) as CachedWeatherEntry;
      if (Date.now() - parsed.timestamp < WEATHER_CACHE_TTL_MS) {
        memoryWeatherCache.set(key, parsed);
        return parsed.data;
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const [lat, lng] = coords;
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(2)}&longitude=${lng.toFixed(2)}` +
      `&current=temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m` +
      `&daily=sunrise,sunset&timezone=${encodeURIComponent(timezone)}&forecast_days=1`;

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timer);

    if (!res.ok) return null;

    const json = (await res.json()) as {
      current?: {
        temperature_2m?: number;
        apparent_temperature?: number;
        weather_code?: number;
        is_day?: number;
        wind_speed_10m?: number;
      };
      daily?: {
        sunrise?: string[];
        sunset?: string[];
      };
    };

    if (!json.current || typeof json.current.temperature_2m !== 'number') {
      return null;
    }

    const decoded = decodeWmoCode(json.current.weather_code ?? 0);
    const sunriseLabel = extractTimeHm(json.daily?.sunrise?.[0]);
    const sunsetLabel = extractTimeHm(json.daily?.sunset?.[0]);

    const data: CountryWeather = {
      tempC: Math.round(json.current.temperature_2m),
      feelsLikeC: Math.round(
        json.current.apparent_temperature ?? json.current.temperature_2m
      ),
      windKmh: Math.round(json.current.wind_speed_10m ?? 0),
      isDay: json.current.is_day === 1,
      label: decoded.label,
      kind: decoded.kind,
      sunriseLabel,
      sunsetLabel,
      daylightDurationLabel: computeDaylightDuration(sunriseLabel, sunsetLabel),
    };

    const entry: CachedWeatherEntry = { timestamp: Date.now(), data };
    memoryWeatherCache.set(key, entry);
    try {
      localStorage.setItem(lsKey, JSON.stringify(entry));
    } catch {
      // ignore quota
    }

    return data;
  } catch {
    return null;
  }
}
