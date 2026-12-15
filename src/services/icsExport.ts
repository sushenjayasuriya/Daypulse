import type { CalendarEvent } from '../types/calendar';
import { pad2, parseIsoDate } from '../utils/dateUtils';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function addOneDayCompact(dateStr: string): string {
  const { year, month, day } = parseIsoDate(dateStr);
  const d = new Date(Date.UTC(year, month - 1, day + 1));
  return `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}`;
}

function toCompactDate(dateStr: string): string {
  return dateStr.replace(/-/g, '');
}

function buildVEventLines(
  event: CalendarEvent,
  countryName: string,
  nowUtc: string
): string[] {
  const dtStart = toCompactDate(event.date);
  const dtEnd = addOneDayCompact(event.date);
  const uid = `${event.id}@daypulse.app`;

  const descriptionParts = [
    event.localName ? `Local name: ${event.localName}` : '',
    event.description ?? '',
    `Country: ${countryName}`,
    `Category: ${event.category}`,
  ].filter(Boolean);

  return [
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(uid)}`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${escapeIcsText(event.name)}`,
    `DESCRIPTION:${escapeIcsText(descriptionParts.join(' | '))}`,
    'END:VEVENT',
  ];
}

function triggerIcsDownload(lines: string[], filename: string): void {
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadEventIcs(event: CalendarEvent, countryName: string): void {
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Daypulse//World Calendar & Special Events//EN',
    'CALSCALE:GREGORIAN',
    ...buildVEventLines(event, countryName, nowUtc),
    'END:VCALENDAR',
  ];

  const slug = event.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);

  triggerIcsDownload(lines, `${slug || 'event'}-${event.date}.ics`);
}

export function downloadYearCalendarIcs(
  events: CalendarEvent[],
  countryName: string,
  year: number
): void {
  if (events.length === 0) return;
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Daypulse//World Calendar & Special Events//EN',
    `X-WR-CALNAME:${escapeIcsText(`${countryName} ${year} — Daypulse`)}`,
    'CALSCALE:GREGORIAN',
    ...events.flatMap((ev) => buildVEventLines(ev, countryName, nowUtc)),
    'END:VCALENDAR',
  ];

  const slug = countryName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  triggerIcsDownload(lines, `daypulse-${slug || 'calendar'}-${year}.ics`);
}
