import type { CountryNow, TimeOfDay } from '../types/calendar';

export interface CalendarCell {
  isoDate: string;
  year: number;
  month: number;
  day: number;
  isCurrentMonth: boolean;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

export function parseIsoDate(dateStr: string): { year: number; month: number; day: number } {
  const [y, m, d] = dateStr.split('-').map(Number);
  return {
    year: y || 2026,
    month: m || 1,
    day: d || 1,
  };
}

export function getIsoWeekNumber(year: number, month: number, day: number): number {
  const date = new Date(Date.UTC(year, month - 1, day));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function getTimeOfDay(hours24: number): TimeOfDay {
  if (hours24 >= 5 && hours24 < 9) return 'dawn';
  if (hours24 >= 9 && hours24 < 17) return 'day';
  if (hours24 >= 17 && hours24 < 20) return 'sunset';
  return 'night';
}

export function getCountryNow(timeZone: string, now: Date = new Date()): CountryNow {
  let safeTz = timeZone;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: safeTz }).format(now);
  } catch {
    safeTz = 'UTC';
  }

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: safeTz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    weekday: 'long',
    timeZoneName: 'shortOffset',
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';

  const year = Number(get('year'));
  const month = Number(get('month'));
  const day = Number(get('day'));
  let hours24 = Number(get('hour'));
  if (hours24 === 24) hours24 = 0;
  const minutes = Number(get('minute'));
  const seconds = Number(get('second'));
  const weekdayLong = get('weekday');
  const utcOffsetLabel = get('timeZoneName') || 'UTC';

  const meridiem: 'AM' | 'PM' = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  const fullDateLabel = new Intl.DateTimeFormat('en-US', {
    timeZone: safeTz,
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(now);

  const monthYearLabel = new Intl.DateTimeFormat('en-US', {
    timeZone: safeTz,
    month: 'long',
    year: 'numeric',
  }).format(now);

  const weekdayShort = new Intl.DateTimeFormat('en-US', {
    timeZone: safeTz,
    weekday: 'short',
  }).format(now);

  return {
    isoDate: toIsoDate(year, month, day),
    year,
    month,
    day,
    hours24,
    hours12,
    minutes,
    seconds,
    meridiem,
    weekdayLong,
    weekdayShort,
    fullDateLabel,
    monthYearLabel,
    isoWeek: getIsoWeekNumber(year, month, day),
    timeOfDay: getTimeOfDay(hours24),
    utcOffsetLabel,
  };
}

export function getMonthName(year: number, month: number): string {
  const d = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' }).format(d);
}

export function getWeekdayHeaders(weekStart: 0 | 1): string[] {
  const base = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  if (weekStart === 1) {
    return [...base.slice(1), base[0]];
  }
  return base;
}

export function getMonthGrid(year: number, month: number, weekStart: 0 | 1): CalendarCell[] {
  const firstDayOfWeek = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const leadingDays = (firstDayOfWeek - weekStart + 7) % 7;

  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear = month === 1 ? year - 1 : year;
  const daysInPrevMonth = new Date(Date.UTC(prevYear, prevMonth, 0)).getUTCDate();

  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;

  const cells: CalendarCell[] = [];

  for (let i = leadingDays - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    cells.push({
      isoDate: toIsoDate(prevYear, prevMonth, day),
      year: prevYear,
      month: prevMonth,
      day,
      isCurrentMonth: false,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      isoDate: toIsoDate(year, month, day),
      year,
      month,
      day,
      isCurrentMonth: true,
    });
  }

  let nextDay = 1;
  while (cells.length < 42) {
    cells.push({
      isoDate: toIsoDate(nextYear, nextMonth, nextDay),
      year: nextYear,
      month: nextMonth,
      day: nextDay,
      isCurrentMonth: false,
    });
    nextDay++;
  }

  return cells;
}

export function diffCalendarDays(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  const msA = Date.UTC(a.year, a.month - 1, a.day);
  const msB = Date.UTC(b.year, b.month - 1, b.day);
  return Math.round((msB - msA) / 86400000);
}

export function formatIsoDateLong(isoDate: string): string {
  const { year, month, day } = parseIsoDate(isoDate);
  const d = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

export function formatIsoDateShort(isoDate: string): string {
  const { year, month, day } = parseIsoDate(isoDate);
  const d = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

export function formatRelativeDays(diffDays: number): string {
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays > 1) return `In ${diffDays} days`;
  return `${Math.abs(diffDays)} days ago`;
}

export interface EventCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  isPast: boolean;
}

export function getCountdownToIsoDate(
  timeZone: string,
  targetIsoDate: string,
  now: Date = new Date()
): EventCountdown {
  const countryNow = getCountryNow(timeZone, now);
  const diffDays = diffCalendarDays(countryNow.isoDate, targetIsoDate);

  if (diffDays < 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: false, isPast: true };
  }
  if (diffDays === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true, isPast: false };
  }

  const secondsElapsedToday =
    countryNow.hours24 * 3600 + countryNow.minutes * 60 + countryNow.seconds;
  const totalSecondsRemaining = Math.max(
    0,
    diffDays * 86400 - secondsElapsedToday
  );

  const days = Math.floor(totalSecondsRemaining / 86400);
  const remAfterDays = totalSecondsRemaining % 86400;
  const hours = Math.floor(remAfterDays / 3600);
  const remAfterHours = remAfterDays % 3600;
  const minutes = Math.floor(remAfterHours / 60);
  const seconds = remAfterHours % 60;

  return { days, hours, minutes, seconds, isToday: false, isPast: false };
}

export function getDayProgressPercent(
  hours24: number,
  minutes: number,
  seconds: number
): { percent: number; remainingLabel: string } {
  const totalSeconds = hours24 * 3600 + minutes * 60 + seconds;
  const percent = Math.min(100, Math.max(0, (totalSeconds / 86400) * 100));
  const remainingSec = Math.max(0, 86400 - totalSeconds);
  const remHours = Math.floor(remainingSec / 3600);
  const remMinutes = Math.floor((remainingSec % 3600) / 60);
  return {
    percent,
    remainingLabel: `${remHours}h ${remMinutes}m left today`,
  };
}
