import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';
import type { CalendarEvent } from '../types/calendar';
import { getMonthName, pad2, toIsoDate } from '../utils/dateUtils';
import { CATEGORY_META } from '../utils/eventUtils';

interface YearMatrixViewProps {
  year: number;
  weekStart: 0 | 1;
  todayIso: string;
  eventsByDate: Map<string, CalendarEvent[]>;
  onSelectMonthDay: (year: number, month: number, isoDate: string) => void;
}

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const YearMatrixView = memo(function YearMatrixView({
  year,
  weekStart,
  todayIso,
  eventsByDate,
  onSelectMonthDay,
}: YearMatrixViewProps) {
  const miniHeaders = useMemo(
    () =>
      weekStart === 1
        ? ['M', 'T', 'W', 'T', 'F', 'S', 'S']
        : ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    [weekStart]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3"
    >
      {MONTHS.map((month) => {
        const firstDayOfWeek = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
        const leading = (firstDayOfWeek - weekStart + 7) % 7;
        const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
        const prefix = `${year}-${pad2(month)}-`;

        let monthEventCount = 0;
        for (let d = 1; d <= daysInMonth; d++) {
          const evs = eventsByDate.get(`${prefix}${pad2(d)}`);
          if (evs && evs.length > 0) monthEventCount += evs.length;
        }

        const firstIso = toIsoDate(year, month, 1);

        return (
          <div
            key={month}
            className="rounded-2xl border border-slate-900/10 bg-white/70 p-3.5 transition-colors hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/35"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectMonthDay(year, month, firstIso)}
                className="font-display text-sm font-bold text-slate-900 transition hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
              >
                {getMonthName(year, month)}
              </button>
              {monthEventCount > 0 && (
                <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                  {monthEventCount} {monthEventCount === 1 ? 'event' : 'events'}
                </span>
              )}
            </div>

            <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[9px] font-bold text-slate-400">
              {miniHeaders.map((h, i) => (
                <span key={`${h}-${i}`}>{h}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: leading }).map((_, i) => (
                <span key={`empty-${i}`} className="h-6" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const day = idx + 1;
                const iso = toIsoDate(year, month, day);
                const dayEvents = eventsByDate.get(iso) ?? [];
                const topEvent = dayEvents[0];
                const isToday = iso === todayIso;

                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => onSelectMonthDay(year, month, iso)}
                    title={
                      dayEvents.length > 0
                        ? `${iso}: ${dayEvents.map((e) => e.name).join(', ')}`
                        : iso
                    }
                    className={`relative flex h-6 items-center justify-center rounded-lg text-[11px] font-semibold transition ${
                      isToday
                        ? 'bg-gradient-to-br from-cyan-500 to-indigo-500 font-bold text-white shadow-sm shadow-cyan-500/40'
                        : topEvent
                        ? 'bg-slate-900/5 font-bold text-slate-900 hover:bg-cyan-500/20 dark:bg-white/10 dark:text-white dark:hover:bg-cyan-400/20'
                        : 'text-slate-600 hover:bg-slate-900/5 dark:text-slate-400 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{day}</span>
                    {topEvent && !isToday && (
                      <span
                        className={`absolute bottom-0.5 h-1 w-1 rounded-full ${
                          CATEGORY_META[topEvent.category].dotClass
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
});
