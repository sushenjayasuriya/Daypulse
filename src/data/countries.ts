import type { CountryMeta, WorldRegion } from '../types/calendar';

export const COUNTRIES: CountryMeta[] = [
  { code: 'IN', name: 'India', flag: '🇮🇳', region: 'Asia', timezones: ['Asia/Kolkata'], weekStart: 0, coords: [20.59, 78.96] },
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
    coords: [39.83, -98.58],
  },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', region: 'Europe', timezones: ['Europe/London'], weekStart: 1, coords: [54.0, -2.0] },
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
    coords: [56.13, -106.35],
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
    coords: [-25.27, 133.77],
  },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', region: 'Asia', timezones: ['Asia/Tokyo'], weekStart: 0, coords: [36.2, 138.25] },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', region: 'Europe', timezones: ['Europe/Berlin'], weekStart: 1, coords: [51.17, 10.45] },
  { code: 'FR', name: 'France', flag: '🇫🇷', region: 'Europe', timezones: ['Europe/Paris'], weekStart: 1, coords: [46.23, 2.21] },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', region: 'Asia', timezones: ['Asia/Singapore'], weekStart: 0, coords: [1.35, 103.82] },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', region: 'Middle East', timezones: ['Asia/Dubai'], weekStart: 1, coords: [23.42, 53.85] },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', region: 'Asia', timezones: ['Asia/Seoul'], weekStart: 0, coords: [35.91, 127.77] },
  {
    code: 'BR',
    name: 'Brazil',
    flag: '🇧🇷',
    region: 'Americas',
    timezones: ['America/Sao_Paulo', 'America/Manaus', 'America/Recife'],
    weekStart: 0,
    coords: [-14.24, -51.93],
  },
  {
    code: 'MX',
    name: 'Mexico',
    flag: '🇲🇽',
    region: 'Americas',
    timezones: ['America/Mexico_City', 'America/Cancun', 'America/Tijuana'],
    weekStart: 0,
    coords: [23.63, -102.55],
  },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', region: 'Europe', timezones: ['Europe/Rome'], weekStart: 1, coords: [41.87, 12.57] },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', region: 'Europe', timezones: ['Europe/Madrid', 'Atlantic/Canary'], weekStart: 1, coords: [40.46, -3.75] },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', region: 'Europe', timezones: ['Europe/Amsterdam'], weekStart: 1, coords: [52.13, 5.29] },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪', region: 'Europe', timezones: ['Europe/Stockholm'], weekStart: 1, coords: [60.13, 18.64] },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭', region: 'Europe', timezones: ['Europe/Zurich'], weekStart: 1, coords: [46.82, 8.23] },
  { code: 'IE', name: 'Ireland', flag: '🇮🇪', region: 'Europe', timezones: ['Europe/Dublin'], weekStart: 1, coords: [53.14, -7.69] },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', region: 'Europe', timezones: ['Europe/Lisbon', 'Atlantic/Azores'], weekStart: 1, coords: [39.4, -8.22] },
  { code: 'PL', name: 'Poland', flag: '🇵🇱', region: 'Europe', timezones: ['Europe/Warsaw'], weekStart: 1, coords: [51.92, 19.15] },
  { code: 'NO', name: 'Norway', flag: '🇳🇴', region: 'Europe', timezones: ['Europe/Oslo'], weekStart: 1, coords: [60.47, 8.47] },
  { code: 'FI', name: 'Finland', flag: '🇫🇮', region: 'Europe', timezones: ['Europe/Helsinki'], weekStart: 1, coords: [61.92, 25.75] },
  { code: 'DK', name: 'Denmark', flag: '🇩🇰', region: 'Europe', timezones: ['Europe/Copenhagen'], weekStart: 1, coords: [56.26, 9.5] },
  { code: 'BE', name: 'Belgium', flag: '🇧🇪', region: 'Europe', timezones: ['Europe/Brussels'], weekStart: 1, coords: [50.5, 4.47] },
  { code: 'AT', name: 'Austria', flag: '🇦🇹', region: 'Europe', timezones: ['Europe/Vienna'], weekStart: 1, coords: [47.52, 14.55] },
  { code: 'CZ', name: 'Czechia', flag: '🇨🇿', region: 'Europe', timezones: ['Europe/Prague'], weekStart: 1, coords: [49.82, 15.47] },
  { code: 'GR', name: 'Greece', flag: '🇬🇷', region: 'Europe', timezones: ['Europe/Athens'], weekStart: 1, coords: [39.07, 21.82] },
  { code: 'UA', name: 'Ukraine', flag: '🇺🇦', region: 'Europe', timezones: ['Europe/Kyiv'], weekStart: 1, coords: [48.38, 31.17] },
  { code: 'RO', name: 'Romania', flag: '🇷🇴', region: 'Europe', timezones: ['Europe/Bucharest'], weekStart: 1, coords: [45.94, 24.97] },
  { code: 'HU', name: 'Hungary', flag: '🇭🇺', region: 'Europe', timezones: ['Europe/Budapest'], weekStart: 1, coords: [47.16, 19.5] },
  { code: 'HR', name: 'Croatia', flag: '🇭🇷', region: 'Europe', timezones: ['Europe/Zagreb'], weekStart: 1, coords: [45.1, 15.2] },
  { code: 'IS', name: 'Iceland', flag: '🇮🇸', region: 'Europe', timezones: ['Atlantic/Reykjavik'], weekStart: 1, coords: [64.96, -19.02] },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', region: 'Oceania', timezones: ['Pacific/Auckland'], weekStart: 1, coords: [-40.9, 174.89] },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', region: 'Africa', timezones: ['Africa/Johannesburg'], weekStart: 0, coords: [-30.56, 22.94] },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', region: 'Africa', timezones: ['Africa/Lagos'], weekStart: 1, coords: [9.08, 8.68] },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', region: 'Africa', timezones: ['Africa/Cairo'], weekStart: 0, coords: [26.82, 30.8] },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', region: 'Africa', timezones: ['Africa/Nairobi'], weekStart: 0, coords: [-0.02, 37.91] },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦', region: 'Africa', timezones: ['Africa/Casablanca'], weekStart: 1, coords: [31.79, -7.09] },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', region: 'Middle East', timezones: ['Europe/Istanbul'], weekStart: 1, coords: [38.96, 35.24] },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East', timezones: ['Asia/Riyadh'], weekStart: 0, coords: [23.89, 45.08] },
  { code: 'IL', name: 'Israel', flag: '🇮🇱', region: 'Middle East', timezones: ['Asia/Jerusalem'], weekStart: 0, coords: [31.05, 34.85] },
  { code: 'CN', name: 'China', flag: '🇨🇳', region: 'Asia', timezones: ['Asia/Shanghai'], weekStart: 1, coords: [35.86, 104.2] },
  { code: 'HK', name: 'Hong Kong', flag: '🇭🇰', region: 'Asia', timezones: ['Asia/Hong_Kong'], weekStart: 0, coords: [22.32, 114.17] },
  { code: 'TW', name: 'Taiwan', flag: '🇹🇼', region: 'Asia', timezones: ['Asia/Taipei'], weekStart: 0, coords: [23.7, 120.96] },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', region: 'Asia', timezones: ['Asia/Kuala_Lumpur'], weekStart: 1, coords: [4.21, 101.98] },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', region: 'Asia', timezones: ['Asia/Bangkok'], weekStart: 0, coords: [15.87, 100.99] },
  {
    code: 'ID',
    name: 'Indonesia',
    flag: '🇮🇩',
    region: 'Asia',
    timezones: ['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura'],
    weekStart: 0,
    coords: [-0.79, 113.92],
  },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', region: 'Asia', timezones: ['Asia/Manila'], weekStart: 0, coords: [12.88, 121.77] },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', region: 'Asia', timezones: ['Asia/Ho_Chi_Minh'], weekStart: 1, coords: [14.06, 108.28] },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', region: 'Asia', timezones: ['Asia/Karachi'], weekStart: 1, coords: [30.38, 69.35] },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', region: 'Asia', timezones: ['Asia/Colombo'], weekStart: 1, coords: [7.87, 80.77] },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', region: 'Asia', timezones: ['Asia/Dhaka'], weekStart: 0, coords: [23.68, 90.36] },
  { code: 'NP', name: 'Nepal', flag: '🇳🇵', region: 'Asia', timezones: ['Asia/Kathmandu'], weekStart: 0, coords: [28.39, 84.12] },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', region: 'Americas', timezones: ['America/Argentina/Buenos_Aires'], weekStart: 0, coords: [-38.42, -63.62] },
  { code: 'CL', name: 'Chile', flag: '🇨🇱', region: 'Americas', timezones: ['America/Santiago'], weekStart: 1, coords: [-35.68, -71.54] },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴', region: 'Americas', timezones: ['America/Bogota'], weekStart: 0, coords: [4.57, -74.3] },
  { code: 'PE', name: 'Peru', flag: '🇵🇪', region: 'Americas', timezones: ['America/Lima'], weekStart: 0, coords: [-9.19, -75.02] },
  { code: 'CR', name: 'Costa Rica', flag: '🇨🇷', region: 'Americas', timezones: ['America/Costa_Rica'], weekStart: 1, coords: [9.75, -83.75] },
  { code: 'PA', name: 'Panama', flag: '🇵🇦', region: 'Americas', timezones: ['America/Panama'], weekStart: 0, coords: [8.54, -80.78] },
  { code: 'JM', name: 'Jamaica', flag: '🇯🇲', region: 'Americas', timezones: ['America/Jamaica'], weekStart: 0, coords: [18.11, -77.3] },
  { code: 'BG', name: 'Bulgaria', flag: '🇧🇬', region: 'Europe', timezones: ['Europe/Sofia'], weekStart: 1, coords: [42.73, 25.49] },
  { code: 'SK', name: 'Slovakia', flag: '🇸🇰', region: 'Europe', timezones: ['Europe/Bratislava'], weekStart: 1, coords: [48.67, 19.7] },
  { code: 'SI', name: 'Slovenia', flag: '🇸🇮', region: 'Europe', timezones: ['Europe/Ljubljana'], weekStart: 1, coords: [46.15, 14.99] },
  { code: 'EE', name: 'Estonia', flag: '🇪🇪', region: 'Europe', timezones: ['Europe/Tallinn'], weekStart: 1, coords: [58.6, 25.01] },
  { code: 'LV', name: 'Latvia', flag: '🇱🇻', region: 'Europe', timezones: ['Europe/Riga'], weekStart: 1, coords: [56.88, 24.6] },
  { code: 'LT', name: 'Lithuania', flag: '🇱🇹', region: 'Europe', timezones: ['Europe/Vilnius'], weekStart: 1, coords: [55.17, 23.88] },
];

export const POPULAR_COUNTRY_CODES = ['IN', 'US', 'GB', 'JP', 'DE', 'AU', 'CA', 'SG'];
export const DEFAULT_WORLD_PULSE_CODES = ['IN', 'US', 'GB', 'JP', 'DE', 'AU'];

export const EXTRA_COUNTRY_META: Record<
  string,
  { region: WorldRegion; timezones: string[]; weekStart: 0 | 1; coords: [number, number] }
> = {
  AD: { region: 'Europe', timezones: ['Europe/Andorra'], weekStart: 1, coords: [42.55, 1.6] },
  AL: { region: 'Europe', timezones: ['Europe/Tirane'], weekStart: 1, coords: [41.15, 20.17] },
  AM: { region: 'Asia', timezones: ['Asia/Yerevan'], weekStart: 1, coords: [40.07, 45.04] },
  AO: { region: 'Africa', timezones: ['Africa/Luanda'], weekStart: 1, coords: [-11.2, 17.87] },
  AI: { region: 'Americas', timezones: ['America/Anguilla'], weekStart: 0, coords: [18.22, -63.07] },
  AG: { region: 'Americas', timezones: ['America/Antigua'], weekStart: 0, coords: [17.06, -61.8] },
  AW: { region: 'Americas', timezones: ['America/Aruba'], weekStart: 0, coords: [12.52, -69.97] },
  AX: { region: 'Europe', timezones: ['Europe/Mariehamn'], weekStart: 1, coords: [60.18, 19.92] },
  AZ: { region: 'Asia', timezones: ['Asia/Baku'], weekStart: 1, coords: [40.14, 47.58] },
  BA: { region: 'Europe', timezones: ['Europe/Sarajevo'], weekStart: 1, coords: [43.92, 17.68] },
  BB: { region: 'Americas', timezones: ['America/Barbados'], weekStart: 0, coords: [13.19, -59.54] },
  BH: { region: 'Middle East', timezones: ['Asia/Bahrain'], weekStart: 0, coords: [26.07, 50.56] },
  BJ: { region: 'Africa', timezones: ['Africa/Porto-Novo'], weekStart: 1, coords: [9.31, 2.32] },
  BN: { region: 'Asia', timezones: ['Asia/Brunei'], weekStart: 1, coords: [4.54, 114.73] },
  BO: { region: 'Americas', timezones: ['America/La_Paz'], weekStart: 0, coords: [-16.29, -63.59] },
  BS: { region: 'Americas', timezones: ['America/Nassau'], weekStart: 0, coords: [25.03, -77.4] },
  BW: { region: 'Africa', timezones: ['Africa/Gaborone'], weekStart: 0, coords: [-22.33, 24.68] },
  BY: { region: 'Europe', timezones: ['Europe/Minsk'], weekStart: 1, coords: [53.71, 27.95] },
  BZ: { region: 'Americas', timezones: ['America/Belize'], weekStart: 0, coords: [17.19, -88.5] },
  CI: { region: 'Africa', timezones: ['Africa/Abidjan'], weekStart: 1, coords: [7.54, -5.55] },
  CM: { region: 'Africa', timezones: ['Africa/Douala'], weekStart: 1, coords: [7.37, 12.35] },
  CU: { region: 'Americas', timezones: ['America/Havana'], weekStart: 1, coords: [21.52, -77.78] },
  CY: { region: 'Europe', timezones: ['Asia/Nicosia'], weekStart: 1, coords: [35.13, 33.43] },
  DO: { region: 'Americas', timezones: ['America/Santo_Domingo'], weekStart: 0, coords: [18.74, -70.16] },
  DZ: { region: 'Africa', timezones: ['Africa/Algiers'], weekStart: 0, coords: [28.03, 1.66] },
  EC: { region: 'Americas', timezones: ['America/Guayaquil'], weekStart: 1, coords: [-1.83, -78.18] },
  ET: { region: 'Africa', timezones: ['Africa/Addis_Ababa'], weekStart: 0, coords: [9.15, 40.49] },
  FJ: { region: 'Oceania', timezones: ['Pacific/Fiji'], weekStart: 0, coords: [-17.71, 178.07] },
  FO: { region: 'Europe', timezones: ['Atlantic/Faroe'], weekStart: 1, coords: [61.89, -6.91] },
  GA: { region: 'Africa', timezones: ['Africa/Libreville'], weekStart: 1, coords: [-0.8, 11.61] },
  GD: { region: 'Americas', timezones: ['America/Grenada'], weekStart: 0, coords: [12.12, -61.68] },
  GE: { region: 'Asia', timezones: ['Asia/Tbilisi'], weekStart: 1, coords: [42.32, 43.36] },
  GG: { region: 'Europe', timezones: ['Europe/Guernsey'], weekStart: 1, coords: [49.47, -2.59] },
  GH: { region: 'Africa', timezones: ['Africa/Accra'], weekStart: 1, coords: [7.95, -1.02] },
  GI: { region: 'Europe', timezones: ['Europe/Gibraltar'], weekStart: 1, coords: [36.14, -5.35] },
  GL: { region: 'Americas', timezones: ['America/Nuuk'], weekStart: 1, coords: [71.71, -42.6] },
  GM: { region: 'Africa', timezones: ['Africa/Banjul'], weekStart: 1, coords: [13.44, -15.31] },
  GT: { region: 'Americas', timezones: ['America/Guatemala'], weekStart: 0, coords: [15.78, -90.23] },
  GY: { region: 'Americas', timezones: ['America/Guyana'], weekStart: 0, coords: [4.86, -58.93] },
  HN: { region: 'Americas', timezones: ['America/Tegucigalpa'], weekStart: 0, coords: [15.2, -86.24] },
  HT: { region: 'Americas', timezones: ['America/Port-au-Prince'], weekStart: 1, coords: [18.97, -72.29] },
  IM: { region: 'Europe', timezones: ['Europe/Isle_of_Man'], weekStart: 1, coords: [54.24, -4.55] },
  IQ: { region: 'Middle East', timezones: ['Asia/Baghdad'], weekStart: 0, coords: [33.22, 43.68] },
  JE: { region: 'Europe', timezones: ['Europe/Jersey'], weekStart: 1, coords: [49.21, -2.13] },
  JO: { region: 'Middle East', timezones: ['Asia/Amman'], weekStart: 0, coords: [30.59, 36.24] },
  KG: { region: 'Asia', timezones: ['Asia/Bishkek'], weekStart: 1, coords: [41.2, 74.77] },
  KH: { region: 'Asia', timezones: ['Asia/Phnom_Penh'], weekStart: 0, coords: [12.57, 104.99] },
  KW: { region: 'Middle East', timezones: ['Asia/Kuwait'], weekStart: 0, coords: [29.31, 47.48] },
  KZ: { region: 'Asia', timezones: ['Asia/Almaty'], weekStart: 1, coords: [48.02, 66.92] },
  LA: { region: 'Asia', timezones: ['Asia/Vientiane'], weekStart: 0, coords: [19.86, 102.5] },
  LB: { region: 'Middle East', timezones: ['Asia/Beirut'], weekStart: 1, coords: [33.85, 35.86] },
  LI: { region: 'Europe', timezones: ['Europe/Vaduz'], weekStart: 1, coords: [47.17, 9.56] },
  LS: { region: 'Africa', timezones: ['Africa/Maseru'], weekStart: 1, coords: [-29.61, 28.23] },
  LU: { region: 'Europe', timezones: ['Europe/Luxembourg'], weekStart: 1, coords: [49.82, 6.13] },
  MC: { region: 'Europe', timezones: ['Europe/Monaco'], weekStart: 1, coords: [43.74, 7.42] },
  MD: { region: 'Europe', timezones: ['Europe/Chisinau'], weekStart: 1, coords: [47.41, 28.37] },
  ME: { region: 'Europe', timezones: ['Europe/Podgorica'], weekStart: 1, coords: [42.71, 19.37] },
  MG: { region: 'Africa', timezones: ['Indian/Antananarivo'], weekStart: 1, coords: [-18.77, 46.87] },
  MK: { region: 'Europe', timezones: ['Europe/Skopje'], weekStart: 1, coords: [41.61, 21.75] },
  MM: { region: 'Asia', timezones: ['Asia/Yangon'], weekStart: 0, coords: [21.91, 95.96] },
  MN: { region: 'Asia', timezones: ['Asia/Ulaanbaatar'], weekStart: 1, coords: [46.86, 103.85] },
  MR: { region: 'Africa', timezones: ['Africa/Nouakchott'], weekStart: 1, coords: [21.01, -10.94] },
  MS: { region: 'Americas', timezones: ['America/Montserrat'], weekStart: 0, coords: [16.74, -62.19] },
  MT: { region: 'Europe', timezones: ['Europe/Malta'], weekStart: 0, coords: [35.94, 14.38] },
  MZ: { region: 'Africa', timezones: ['Africa/Maputo'], weekStart: 0, coords: [-18.67, 35.53] },
  NA: { region: 'Africa', timezones: ['Africa/Windhoek'], weekStart: 1, coords: [-22.96, 18.49] },
  NE: { region: 'Africa', timezones: ['Africa/Niamey'], weekStart: 1, coords: [17.61, 8.08] },
  NI: { region: 'Americas', timezones: ['America/Managua'], weekStart: 0, coords: [12.87, -85.21] },
  OM: { region: 'Middle East', timezones: ['Asia/Muscat'], weekStart: 0, coords: [21.51, 55.92] },
  PG: { region: 'Oceania', timezones: ['Pacific/Port_Moresby'], weekStart: 1, coords: [-6.31, 143.96] },
  PR: { region: 'Americas', timezones: ['America/Puerto_Rico'], weekStart: 0, coords: [18.22, -66.59] },
  PY: { region: 'Americas', timezones: ['America/Asuncion'], weekStart: 0, coords: [-23.44, -58.44] },
  QA: { region: 'Middle East', timezones: ['Asia/Qatar'], weekStart: 0, coords: [25.35, 51.18] },
  RS: { region: 'Europe', timezones: ['Europe/Belgrade'], weekStart: 1, coords: [44.02, 21.01] },
  RU: { region: 'Europe', timezones: ['Europe/Moscow'], weekStart: 1, coords: [61.52, 105.32] },
  RW: { region: 'Africa', timezones: ['Africa/Kigali'], weekStart: 1, coords: [-1.94, 29.87] },
  SJ: { region: 'Europe', timezones: ['Arctic/Longyearbyen'], weekStart: 1, coords: [77.87, 20.97] },
  SM: { region: 'Europe', timezones: ['Europe/San_Marino'], weekStart: 1, coords: [43.94, 12.46] },
  SN: { region: 'Africa', timezones: ['Africa/Dakar'], weekStart: 1, coords: [14.5, -14.45] },
  SR: { region: 'Americas', timezones: ['America/Paramaribo'], weekStart: 1, coords: [3.92, -56.03] },
  SV: { region: 'Americas', timezones: ['America/El_Salvador'], weekStart: 0, coords: [13.79, -88.9] },
  TJ: { region: 'Asia', timezones: ['Asia/Dushanbe'], weekStart: 1, coords: [38.86, 71.28] },
  TM: { region: 'Asia', timezones: ['Asia/Ashgabat'], weekStart: 1, coords: [38.97, 59.56] },
  TN: { region: 'Africa', timezones: ['Africa/Tunis'], weekStart: 1, coords: [33.89, 9.54] },
  TZ: { region: 'Africa', timezones: ['Africa/Dar_es_Salaam'], weekStart: 1, coords: [-6.37, 34.89] },
  UG: { region: 'Africa', timezones: ['Africa/Kampala'], weekStart: 1, coords: [1.37, 32.29] },
  UY: { region: 'Americas', timezones: ['America/Montevideo'], weekStart: 1, coords: [-32.52, -55.77] },
  UZ: { region: 'Asia', timezones: ['Asia/Tashkent'], weekStart: 1, coords: [41.38, 64.59] },
  VA: { region: 'Europe', timezones: ['Europe/Vatican'], weekStart: 1, coords: [41.9, 12.45] },
  VE: { region: 'Americas', timezones: ['America/Caracas'], weekStart: 0, coords: [6.42, -66.59] },
  VG: { region: 'Americas', timezones: ['America/Tortola'], weekStart: 0, coords: [18.42, -64.64] },
  WS: { region: 'Oceania', timezones: ['Pacific/Apia'], weekStart: 0, coords: [-13.76, -172.1] },
  ZM: { region: 'Africa', timezones: ['Africa/Lusaka'], weekStart: 1, coords: [-13.13, 27.85] },
  ZW: { region: 'Africa', timezones: ['Africa/Harare'], weekStart: 0, coords: [-19.02, 29.15] },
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

export function formatCoords(coords: [number, number]): string {
  const [lat, lng] = coords;
  const latLabel = `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}`;
  const lngLabel = `${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? 'E' : 'W'}`;
  return `${latLabel} · ${lngLabel}`;
}
