export type EventCategory =
  | 'public'
  | 'observance'
  | 'global'
  | 'astronomical'
  | 'personal';

export type TimeOfDay = 'dawn' | 'day' | 'sunset' | 'night';

export type WorldRegion =
  | 'Americas'
  | 'Europe'
  | 'Asia'
  | 'Oceania'
  | 'Africa'
  | 'Middle East';

export interface CountryMeta {
  code: string;
  name: string;
  flag: string;
  region: WorldRegion;
  timezones: string[];
  weekStart: 0 | 1; // 0 = Sunday, 1 = Monday
  coords: [number, number]; // [latitude, longitude]
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD in country-local calendar date
  name: string;
  localName?: string;
  category: EventCategory;
  isNationwide: boolean;
  counties?: string[];
  description?: string;
  source: 'nager' | 'curated' | 'global' | 'personal';
}

export interface PersonalEvent {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  description?: string;
  countryCode?: string;
}

export interface CountryNow {
  isoDate: string;
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hours24: number;
  hours12: number;
  minutes: number;
  seconds: number;
  meridiem: 'AM' | 'PM';
  weekdayLong: string;
  weekdayShort: string;
  fullDateLabel: string;
  monthYearLabel: string;
  isoWeek: number;
  timeOfDay: TimeOfDay;
  utcOffsetLabel: string;
}

export type HolidayDataStatus = 'live' | 'cache' | 'curated' | 'offline';
