import type { CalendarEvent, CountryMeta } from '../types/calendar';
import { diffCalendarDays, formatIsoDateLong } from '../utils/dateUtils';
import { CATEGORY_META } from '../utils/eventUtils';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

export function downloadCountdownCardPng(
  event: CalendarEvent,
  country: CountryMeta,
  todayIso: string
): void {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep cosmic background
  ctx.fillStyle = '#050814';
  ctx.fillRect(0, 0, width, height);

  // Ambient aurora gradients
  const g1 = ctx.createRadialGradient(220, 140, 20, 220, 140, 520);
  g1.addColorStop(0, 'rgba(34, 211, 238, 0.34)');
  g1.addColorStop(1, 'rgba(5, 8, 20, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, width, height);

  const g2 = ctx.createRadialGradient(980, 510, 20, 980, 510, 520);
  g2.addColorStop(0, 'rgba(217, 70, 239, 0.28)');
  g2.addColorStop(1, 'rgba(5, 8, 20, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative orbital arcs
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(980, 315, 280, 95, -0.28, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(232, 121, 249, 0.14)';
  ctx.beginPath();
  ctx.ellipse(980, 315, 240, 82, 0.35, 0, Math.PI * 2);
  ctx.stroke();

  // Glass card frame
  drawRoundedRect(ctx, 48, 48, width - 96, height - 96, 32);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Brand + Country header
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#22d3ee';
  ctx.fillText('DAYPULSE · WORLD CHRONO-ATLAS', 96, 114);

  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(`${country.name} (${country.code})`, 96, 166);

  // Countdown badge
  const diff = diffCalendarDays(todayIso, event.date);
  const countdownLabel =
    diff === 0
      ? 'HAPPENING TODAY'
      : diff === 1
      ? 'TOMORROW'
      : diff > 1
      ? `IN ${diff} DAYS`
      : `${Math.abs(diff)} DAYS AGO`;

  const catMeta = CATEGORY_META[event.category];

  drawRoundedRect(ctx, 96, 198, 250, 44, 14);
  ctx.fillStyle = 'rgba(34, 211, 238, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = '800 18px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#67e8f9';
  ctx.fillText(countdownLabel, 118, 226);

  drawRoundedRect(ctx, 362, 198, 190, 44, 14);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.fill();
  ctx.font = '700 16px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText(catMeta.label.toUpperCase(), 384, 226);

  // Event Name (with wrapping if long)
  ctx.font = '800 58px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#ffffff';
  const maxWidth = width - 192;
  const words = event.name.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  let y = 326;
  for (const l of lines.slice(0, 2)) {
    ctx.fillText(l, 96, y);
    y += 68;
  }

  if (event.localName) {
    ctx.font = '500 28px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(event.localName, 96, y - 10);
  }

  // Date & URL footer
  ctx.font = '600 28px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(formatIsoDateLong(event.date), 96, 518);

  ctx.font = '500 20px monospace';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.fillText('daypulse-eight.vercel.app', width - 96, 518);
  ctx.textAlign = 'left';

  const slug = event.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 36);

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daypulse-${slug || 'event'}-${event.date}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 'image/png');
}
