import { motion } from 'framer-motion';
import { CalendarSearch, Download, Search } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { downloadYearCalendarIcs } from '../services/icsExport';
import type { CalendarEvent, EventCategory } from '../types/calendar';
import { diffCalendarDays, formatIsoDateShort, formatRelativeDays } from '../utils/dateUtils';
import { CATEGORY_META } from '../utils/eventUtils';
import { SpotlightCard } from './fx/SpotlightCard';

interface EventsFeedProps {
  events: CalendarEvent[];
  todayIso: string;
  selectedDate: string;
  displayYear: number;
  countryName: string;
  isLoading: boolean;
  onSelectEvent: (event: CalendarEvent) => void;
}

const FILTER_OPTIONS: { id: 'all' | EventCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'public', label: 'Public' },
  { id: 'observance', label: 'Observance' },
  { id: 'global', label: 'Global' },
  { id: 'astronomical', label: 'Astro' },
  { id: 'personal', label: 'Personal' },
];

export const EventsFeed = memo(function EventsFeed({
  events,
  todayIso,
  selectedDate,
  displayYear,
  countryName,
  isLoading,
  onSelectEvent,
}: EventsFeedProps) {
  const [category, setCategory] = useState<'all' | EventCategory>('all');
  const [query, setQuery] = useState('');
  const [onlyUpcoming, setOnlyUpcoming] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (category !== 'all' && ev.category !== category) return false;
      if (onlyUpcoming && ev.date < todayIso) return false;
      if (!q) return true;
      return (
        ev.name.toLowerCase().includes(q) ||
        (ev.localName?.toLowerCase().includes(q) ?? false) ||
        (ev.description?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [events, category, onlyUpcoming, query, todayIso]);

  return (
    <SpotlightCard className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Special Events · {displayYear}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {filtered.length} {filtered.length === 1 ? 'event' : 'events'} shown
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={() => downloadYearCalendarIcs(filtered, countryName, displayYear)}
            data-testid="export-year-ics"
            title={`Download ${displayYear} events as .ics calendar`}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-900/12 bg-slate-900/[0.03] px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-cyan-500/40 hover:text-cyan-600 disabled:opacity-40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-300"
          >
            <Download className="h-3.5 w-3.5" />
            <span>.ics</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyUpcoming((v) => !v)}
            className={`rounded-xl border px-2.5 py-1 text-xs font-semibold transition ${
              onlyUpcoming
                ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                : 'border-slate-900/12 bg-slate-900/[0.03] text-slate-600 hover:border-cyan-500/35 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {onlyUpcoming ? 'Upcoming Only' : 'Full Year'}
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          id="events-filter-search"
          name="eventsFilterSearch"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter events by name..."
          className="w-full rounded-xl border border-slate-900/12 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="mt-3 flex flex-wrap gap-1">
        {FILTER_OPTIONS.map((opt) => {
          const active = category === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCategory(opt.id)}
              className={`relative rounded-xl px-2.5 py-1 text-[11px] font-semibold transition ${
                active
                  ? 'text-cyan-700 dark:text-cyan-200'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="events-filter-pill"
                  className="absolute inset-0 rounded-xl border border-cyan-500/40 bg-cyan-500/15"
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="custom-scrollbar mt-3 max-h-[340px] space-y-2 overflow-y-auto overscroll-contain pr-1">
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-14 animate-pulse rounded-2xl bg-slate-900/5 dark:bg-white/5"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CalendarSearch className="mb-2 h-7 w-7 text-slate-400" />
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              No events match your current filters.
            </p>
          </div>
        ) : (
          filtered.map((ev) => {
            const meta = CATEGORY_META[ev.category];
            const diff = diffCalendarDays(todayIso, ev.date);
            const isSelected = ev.date === selectedDate;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => onSelectEvent(ev)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors transition-transform duration-150 hover:translate-x-0.5 ${
                  isSelected
                    ? 'border-cyan-500/50 bg-cyan-500/10'
                    : 'border-slate-900/10 bg-white/80 hover:border-cyan-500/35 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/35'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${meta.dotClass}`} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                      {ev.name}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {formatIsoDateShort(ev.date)} · {meta.shortLabel}
                      {ev.localName ? ` · ${ev.localName}` : ''}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-lg px-2 py-0.5 text-[10px] font-bold ${
                    diff === 0
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : diff > 0
                      ? 'bg-slate-900/6 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                      : 'text-slate-400'
                  }`}
                >
                  {formatRelativeDays(diff)}
                </span>
              </button>
            );
          })
        )}
      </div>
    </SpotlightCard>
  );
});
