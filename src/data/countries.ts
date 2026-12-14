import type { CountryMeta, WorldRegion } from '../types/calendar';

export const COUNTRIES: CountryMeta[] = [
  { code: 'IN', name: 'India', flag: '🇮🇳', region: 'Asia', timezones: ['Asia/Kolkata'], weekStart: 0 },
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    region: 'Americas',
    timezones: [
      'America/New_York',
      'America/Chicago',
      'America/Denver',
      'America/Los_Angeles',
      'America/Anchorage',
      'Pacific/Honolulu',
    ],
    weekStart: 0,
  },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', region: 'Europe', timezones: ['Europe/London'], weekStart: 1 },
  {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    region: 'Americas',
    timezones: [
      'America/Toronto',
      'America/Vancouver',
      'America/Edmonton',
      'America/Winnipeg',
      'America/Halifax',
      'America/St_Johns',
    ],
    weekStart: 0,
  },
  {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    timezones: [
      'Australia/Sydney',
      'Australia/Melbourne',
      'Australia/Brisbane',
      'Australia/Adelaide',
      'Australia/Perth',
    ],
    weekStart: 0,
  },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', region: 'Asia', timezones: ['Asia/Tokyo'], weekStart: 0 },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', region: 'Europe', timezones: ['Europe/Berlin'], weekStart: 1 },
  { code: 'FR', name: 'France', flag: '🇫🇷', region: 'Europe', timezones: ['Europe/Paris'], weekStart: 1 },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', region: 'Asia', timezones: ['Asia/Singapore'], weekStart: 0 },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', region: 'Middle East', timezones: ['Asia/Dubai'], weekStart: 1 },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', region: 'Asia', timezones: ['Asia/Seoul'], weekStart: 0 },
  {
    code: 'BR',
    name: 'Brazil',
    flag: '🇧🇷',
    region: 'Americas',
    timezones: ['America/Sao_Paulo', 'America/Manaus', 'America/Recife'],
    weekStart: 0,
  },
  {
    code: 'MX',
    name: 'Mexico',
    flag: '🇲🇽',
    region: 'Americas',
    timezones: ['America/Mexico_City', 'America/Cancun', 'America/Tijuana'],
    weekStart: 0,
  },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', region: 'Europe', timezones: ['Europe/Rome'], weekStart: 1 },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', region: 'Europe', timezones: ['Europe/Madrid', 'Atlantic/Canary'], weekStart: 1 },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', region: 'Europe', timezones: ['Europe/Amsterdam'], weekStart: 1 },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪', region: 'Europe', timezones: ['Europe/Stockholm'], weekStart: 1 },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭', region: 'Europe', timezones: ['Europe/Zurich'], weekStart: 1 },
  { code: 'IE', name: 'Ireland', flag: '🇮🇪', region: 'Europe', timezones: ['Europe/Dublin'], weekStart: 1 },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', region: 'Europe', timezones: ['Europe/Lisbon', 'Atlantic/Azores'], weekStart: 1 },
  { code: 'PL', name: 'Poland', flag: '🇵🇱', region: 'Europe', timezones: ['Europe/Warsaw'], weekStart: 1 },
  { code: 'NO', name: 'Norway', flag: '🇳🇴', region: 'Europe', timezones: ['Europe/Oslo'], weekStart: 1 },
  { code: 'FI', name: 'Finland', flag: '🇫🇮', region: 'Europe', timezones: ['Europe/Helsinki'], weekStart: 1 },
  { code: 'DK', name: 'Denmark', flag: '🇩🇰', region: 'Europe', timezones: ['Europe/Copenhagen'], weekStart: 1 },
  { code: 'BE', name: 'Belgium', flag: '🇧🇪', region: 'Europe', timezones: ['Europe/Brussels'], weekStart: 1 },
  { code: 'AT', name: 'Austria', flag: '🇦🇹', region: 'Europe', timezones: ['Europe/Vienna'], weekStart: 1 },
  { code: 'CZ', name: 'Czechia', flag: '🇨🇿', region: 'Europe', timezones: ['Europe/Prague'], weekStart: 1 },
  { code: 'GR', name: 'Greece', flag: '🇬🇷', region: 'Europe', timezones: ['Europe/Athens'], weekStart: 1 },
  { code: 'UA', name: 'Ukraine', flag: '🇺🇦', region: 'Europe', timezones: ['Europe/Kyiv'], weekStart: 1 },
  { code: 'RO', name: 'Romania', flag: '🇷🇴', region: 'Europe', timezones: ['Europe/Bucharest'], weekStart: 1 },
  { code: 'HU', name: 'Hungary', flag: '🇭🇺', region: 'Europe', timezones: ['Europe/Budapest'], weekStart: 1 },
  { code: 'HR', name: 'Croatia', flag: '🇭🇷', region: 'Europe', timezones: ['Europe/Zagreb'], weekStart: 1 },
  { code: 'IS', name: 'Iceland', flag: '🇮🇸', region: 'Europe', timezones: ['Atlantic/Reykjavik'], weekStart: 1 },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', region: 'Oceania', timezones: ['Pacific/Auckland'], weekStart: 1 },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', region: 'Africa', timezones: ['Africa/Johannesburg'], weekStart: 0 },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', region: 'Africa', timezones: ['Africa/Lagos'], weekStart: 1 },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', region: 'Africa', timezones: ['Africa/Cairo'], weekStart: 0 },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', region: 'Africa', timezones: ['Africa/Nairobi'], weekStart: 0 },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦', region: 'Africa', timezones: ['Africa/Casablanca'], weekStart: 1 },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', region: 'Middle East', timezones: ['Europe/Istanbul'], weekStart: 1 },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East', timezones: ['Asia/Riyadh'], weekStart: 0 },
  { code: 'IL', name: 'Israel', flag: '🇮🇱', region: 'Middle East', timezones: ['Asia/Jerusalem'], weekStart: 0 },
  { code: 'CN', name: 'China', flag: '🇨🇳', region: 'Asia', timezones: ['Asia/Shanghai'], weekStart: 1 },
  { code: 'HK', name: 'Hong Kong', flag: '🇭🇰', region: 'Asia', timezones: ['Asia/Hong_Kong'], weekStart: 0 },
  { code: 'TW', name: 'Taiwan', flag: '🇹🇼', region: 'Asia', timezones: ['Asia/Taipei'], weekStart: 0 },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', region: 'Asia', timezones: ['Asia/Kuala_Lumpur'], weekStart: 1 },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', region: 'Asia', timezones: ['Asia/Bangkok'], weekStart: 0 },
  {
    code: 'ID',
    name: 'Indonesia',
    flag: '🇮🇩',
    region: 'Asia',
    timezones: ['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura'],
    weekStart: 0,
  },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', region: 'Asia', timezones: ['Asia/Manila'], weekStart: 0 },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', region: 'Asia', timezones: ['Asia/Ho_Chi_Minh'], weekStart: 1 },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', region: 'Asia', timezones: ['Asia/Karachi'], weekStart: 1 },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', region: 'Asia', timezones: ['Asia/Colombo'], weekStart: 1 },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', region: 'Asia', timezones: ['Asia/Dhaka'], weekStart: 0 },
  { code: 'NP', name: 'Nepal', flag: '🇳🇵', region: 'Asia', timezones: ['Asia/Kathmandu'], weekStart: 0 },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', region: 'Americas', timezones: ['America/Argentina/Buenos_Aires'], weekStart: 0 },
  { code: 'CL', name: 'Chile', flag: '🇨🇱', region: 'Americas', timezones: ['America/Santiago'], weekStart: 1 },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴', region: 'Americas', timezones: ['America/Bogota'], weekStart: 0 },
  { code: 'PE', name: 'Peru', flag: '🇵🇪', region: 'Americas', timezones: ['America/Lima'], weekStart: 0 },
  { code: 'CR', name: 'Costa Rica', flag: '🇨🇷', region: 'Americas', timezones: ['America/Costa_Rica'], weekStart: 1 },
  { code: 'PA', name: 'Panama', flag: '🇵🇦', region: 'Americas', timezones: ['America/Panama'], weekStart: 0 },
  { code: 'JM', name: 'Jamaica', flag: '🇯🇲', region: 'Americas', timezones: ['America/Jamaica'], weekStart: 0 },
  { code: 'BG', name: 'Bulgaria', flag: '🇧🇬', region: 'Europe', timezones: ['Europe/Sofia'], weekStart: 1 },
  { code: 'SK', name: 'Slovakia', flag: '🇸🇰', region: 'Europe', timezones: ['Europe/Bratislava'], weekStart: 1 },
  { code: 'SI', name: 'Slovenia', flag: '🇸🇮', region: 'Europe', timezones: ['Europe/Ljubljana'], weekStart: 1 },
  { code: 'EE', name: 'Estonia', flag: '🇪🇪', region: 'Europe', timezones: ['Europe/Tallinn'], weekStart: 1 },
  { code: 'LV', name: 'Latvia', flag: '🇱🇻', region: 'Europe', timezones: ['Europe/Riga'], weekStart: 1 },
  { code: 'LT', name: 'Lithuania', flag: '🇱🇹', region: 'Europe', timezones: ['Europe/Vilnius'], weekStart: 1 },
];

export const POPULAR_COUNTRY_CODES = ['IN', 'US', 'GB', 'JP', 'DE', 'AU', 'CA', 'SG'];

export const EXTRA_COUNTRY_META: Record<
  string,
  { region: WorldRegion; timezones: string[]; weekStart: 0 | 1 }
> = {
  AD: { region: 'Europe', timezones: ['Europe/Andorra'], weekStart: 1 },
  AL: { region: 'Europe', timezones: ['Europe/Tirane'], weekStart: 1 },
  AM: { region: 'Asia', timezones: ['Asia/Yerevan'], weekStart: 1 },
  AO: { region: 'Africa', timezones: ['Africa/Luanda'], weekStart: 1 },
  AI: { region: 'Americas', timezones: ['America/Anguilla'], weekStart: 0 },
  AG: { region: 'Americas', timezones: ['America/Antigua'], weekStart: 0 },
  AW: { region: 'Americas', timezones: ['America/Aruba'], weekStart: 0 },
  AX: { region: 'Europe', timezones: ['Europe/Mariehamn'], weekStart: 1 },
  AZ: { region: 'Asia', timezones: ['Asia/Baku'], weekStart: 1 },
  BA: { region: 'Europe', timezones: ['Europe/Sarajevo'], weekStart: 1 },
  BB: { region: 'Americas', timezones: ['America/Barbados'], weekStart: 0 },
  BJ: { region: 'Africa', timezones: ['Africa/Porto-Novo'], weekStart: 1 },
  BO: { region: 'Americas', timezones: ['America/La_Paz'], weekStart: 0 },
  BS: { region: 'Americas', timezones: ['America/Nassau'], weekStart: 0 },
  BW: { region: 'Africa', timezones: ['Africa/Gaborone'], weekStart: 0 },
  BY: { region: 'Europe', timezones: ['Europe/Minsk'], weekStart: 1 },
  BZ: { region: 'Americas', timezones: ['America/Belize'], weekStart: 0 },
  CU: { region: 'Americas', timezones: ['America/Havana'], weekStart: 1 },
  CY: { region: 'Europe', timezones: ['Asia/Nicosia'], weekStart: 1 },
  DO: { region: 'Americas', timezones: ['America/Santo_Domingo'], weekStart: 0 },
  DZ: { region: 'Africa', timezones: ['Africa/Algiers'], weekStart: 0 },
  EC: { region: 'Americas', timezones: ['America/Guayaquil'], weekStart: 1 },
  FO: { region: 'Europe', timezones: ['Atlantic/Faroe'], weekStart: 1 },
  GA: { region: 'Africa', timezones: ['Africa/Libreville'], weekStart: 1 },
  GD: { region: 'Americas', timezones: ['America/Grenada'], weekStart: 0 },
  GE: { region: 'Asia', timezones: ['Asia/Tbilisi'], weekStart: 1 },
  GG: { region: 'Europe', timezones: ['Europe/Guernsey'], weekStart: 1 },
  GI: { region: 'Europe', timezones: ['Europe/Gibraltar'], weekStart: 1 },
  GL: { region: 'Americas', timezones: ['America/Nuuk'], weekStart: 1 },
  GM: { region: 'Africa', timezones: ['Africa/Banjul'], weekStart: 1 },
  GT: { region: 'Americas', timezones: ['America/Guatemala'], weekStart: 0 },
  GY: { region: 'Americas', timezones: ['America/Guyana'], weekStart: 0 },
  HN: { region: 'Americas', timezones: ['America/Tegucigalpa'], weekStart: 0 },
  HT: { region: 'Americas', timezones: ['America/Port-au-Prince'], weekStart: 1 },
  IM: { region: 'Europe', timezones: ['Europe/Isle_of_Man'], weekStart: 1 },
  JE: { region: 'Europe', timezones: ['Europe/Jersey'], weekStart: 1 },
  KZ: { region: 'Asia', timezones: ['Asia/Almaty'], weekStart: 1 },
  LI: { region: 'Europe', timezones: ['Europe/Vaduz'], weekStart: 1 },
  LS: { region: 'Africa', timezones: ['Africa/Maseru'], weekStart: 1 },
  LU: { region: 'Europe', timezones: ['Europe/Luxembourg'], weekStart: 1 },
  MC: { region: 'Europe', timezones: ['Europe/Monaco'], weekStart: 1 },
  MD: { region: 'Europe', timezones: ['Europe/Chisinau'], weekStart: 1 },
  ME: { region: 'Europe', timezones: ['Europe/Podgorica'], weekStart: 1 },
  MG: { region: 'Africa', timezones: ['Indian/Antananarivo'], weekStart: 1 },
  MK: { region: 'Europe', timezones: ['Europe/Skopje'], weekStart: 1 },
  MN: { region: 'Asia', timezones: ['Asia/Ulaanbaatar'], weekStart: 1 },
  MS: { region: 'Americas', timezones: ['America/Montserrat'], weekStart: 0 },
  MT: { region: 'Europe', timezones: ['Europe/Malta'], weekStart: 0 },
  MZ: { region: 'Africa', timezones: ['Africa/Maputo'], weekStart: 0 },
  NA: { region: 'Africa', timezones: ['Africa/Windhoek'], weekStart: 1 },
  NE: { region: 'Africa', timezones: ['Africa/Niamey'], weekStart: 1 },
  NI: { region: 'Americas', timezones: ['America/Managua'], weekStart: 0 },
  PG: { region: 'Oceania', timezones: ['Pacific/Port_Moresby'], weekStart: 1 },
  PR: { region: 'Americas', timezones: ['America/Puerto_Rico'], weekStart: 0 },
  PY: { region: 'Americas', timezones: ['America/Asuncion'], weekStart: 0 },
  RS: { region: 'Europe', timezones: ['Europe/Belgrade'], weekStart: 1 },
  RU: { region: 'Europe', timezones: ['Europe/Moscow'], weekStart: 1 },
  SJ: { region: 'Europe', timezones: ['Arctic/Longyearbyen'], weekStart: 1 },
  SM: { region: 'Europe', timezones: ['Europe/San_Marino'], weekStart: 1 },
  SR: { region: 'Americas', timezones: ['America/Paramaribo'], weekStart: 1 },
  SV: { region: 'Americas', timezones: ['America/El_Salvador'], weekStart: 0 },
  TN: { region: 'Africa', timezones: ['Africa/Tunis'], weekStart: 1 },
  UY: { region: 'Americas', timezones: ['America/Montevideo'], weekStart: 1 },
  VA: { region: 'Europe', timezones: ['Europe/Vatican'], weekStart: 1 },
  VE: { region: 'Americas', timezones: ['America/Caracas'], weekStart: 0 },
  VG: { region: 'Americas', timezones: ['America/Tortola'], weekStart: 0 },
  ZW: { region: 'Africa', timezones: ['Africa/Harare'], weekStart: 0 },
};

const TZ_ALIASES: Record<string, string> = {
  'Asia/Calcutta': 'IN',
  'Asia/Kolkata': 'IN',
  'America/Detroit': 'US',
  'America/Indiana/Indianapolis': 'US',
  'America/Phoenix': 'US',
  'Europe/Belfast': 'GB',
  'Asia/Saigon': 'VN',
  'Europe/Kiev': 'UA',
};

export function getCountryByCode(code: string): CountryMeta | undefined {
  return COUNTRIES.find((c) => c.code === code.toUpperCase());
}

export function countryCodeToFlag(code: string): string {
  const upper = code.toUpperCase();
  if (upper.length !== 2) return '🌍';
  return String.fromCodePoint(
    ...[...upper].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65)
  );
}

export function detectInitialCountryCode(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) {
      if (TZ_ALIASES[tz]) return TZ_ALIASES[tz];
      const match = COUNTRIES.find((c) => c.timezones.includes(tz));
      if (match) return match.code;
    }
    const locale = navigator.language;
    if (locale && locale.includes('-')) {
      const region = locale.split('-')[1]?.toUpperCase();
      if (region && getCountryByCode(region)) return region;
    }
  } catch {
    // ignore
  }
  return 'US';
}

export function formatTimezoneLabel(tz: string): string {
  const city = tz.split('/').pop()?.replace(/_/g, ' ') ?? tz;
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'short',
    }).formatToParts(new Date());
    const abbr = parts.find((p) => p.type === 'timeZoneName')?.value;
    return abbr ? `${city} (${abbr})` : city;
  } catch {
    return city;
  }
}
