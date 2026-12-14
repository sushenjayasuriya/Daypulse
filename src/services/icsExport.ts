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

export function downloadEventIcs(event: CalendarEvent, countryName: string): void {
  const dtStart = toCompactDate(event.date);
  const dtEnd = addOneDayCompact(event.date);
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const uid = `${event.id}@daypulse.app`;

  const descriptionParts = [
    event.localName ? `Local name: ${event.localName}` : '',
    event.description ?? '',
    `Country: ${countryName}`,
    `Category: ${event.category}`,
  ].filter(Boolean);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Daypulse//World Calendar & Special Events//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(uid)}`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${escapeIcsText(event.name)}`,
    `DESCRIPTION:${escapeIcsText(descriptionParts.join(' | '))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const slug = event.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${slug || 'event'}-${event.date}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
