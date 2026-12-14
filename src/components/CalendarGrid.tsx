import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { memo } from 'react';
import type { CalendarEvent } from '../types/calendar';
import { getMonthGrid, getWeekdayHeaders } from '../utils/dateUtils';
import { CATEGORY_META } from '../utils/eventUtils';

interface CalendarGridProps {
  year: number;
  month: number;
  direction: number;
  weekStart: 0 | 1;
  todayIso: string;
  selectedDate: string;
  eventsByDate: Map<string, CalendarEvent[]>;
  isLoading: boolean;
  onSelectDate: (isoDate: string) => void;
}

export const CalendarGrid = memo(function CalendarGrid({
  year,
  month,
  direction,
  weekStart,
  todayIso,
  selectedDate,
  eventsByDate,
  isLoading,
  onSelectDate,
}: CalendarGridProps) {
  const reduced = useReducedMotion();
  const weekdays = getWeekdayHeaders(weekStart);
  const cells = getMonthGrid(year, month, weekStart);
  const monthKey = `${year}-${month}`;

  return (
    <div className="mt-4">
      {/* Weekday Header Row */}
      <div className="mb-2 grid grid-cols-7 gap-1.5 text-center sm:gap-2">
        {weekdays.map((day) => (
          <div
            key={day}
            className="py-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Animated Month Matrix */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={monthKey}
            custom={direction}
            variants={
              reduced
                ? undefined
                : {
                    enter: (dir: number) => ({
                      x: dir >= 0 ? 30 : -30,
                      opacity: 0,
                    }),
                    center: {
                      x: 0,
                      opacity: 1,
                    },
                    exit: (dir: number) => ({
                      x: dir >= 0 ? -30 : 30,
                      opacity: 0,
                    }),
                  }
            }
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-7 gap-1.5 sm:gap-2"
          >
            {cells.map((cell) => {
              const dayEvents = eventsByDate.get(cell.isoDate) ?? [];
              const isToday = cell.isoDate === todayIso;
              const isSelected = cell.isoDate === selectedDate;
              const hasPublic = dayEvents.some((e) => e.category === 'public');

              return (
                <button
                  key={cell.isoDate}
                  type="button"
                  onClick={() => onSelectDate(cell.isoDate)}
                  data-date={cell.isoDate}
                  className={`group relative flex min-h-[72px] flex-col justify-between rounded-2xl border p-1.5 text-left transition-colors transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] sm:min-h-[90px] sm:p-2 ${
                    cell.isCurrentMonth
                      ? hasPublic
                        ? 'border-emerald-500/25 bg-emerald-500/[0.06] hover:border-emerald-500/45 dark:bg-emerald-500/[0.08]'
                        : 'border-slate-900/10 bg-white/80 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-cyan-400/40'
                      : 'border-transparent bg-slate-900/[0.025] opacity-45 hover:opacity-75 dark:bg-white/[0.015]'
                  }`}
                >
                  {/* Shared-element animated halo + HUD corner reticles on selected date */}
                  {isSelected && (
                    <motion.span
                      layoutId="selected-day-halo"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-cyan-500 bg-cyan-500/10 shadow-[0_0_18px_rgba(34,211,238,0.24)] dark:border-cyan-400"
                    >
                      <span className="absolute -top-0.5 -left-0.5 h-2 w-2 rounded-tl-sm border-t-2 border-l-2 border-fuchsia-400" />
                      <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-br-sm border-r-2 border-b-2 border-fuchsia-400" />
                    </motion.span>
                  )}

                  {/* Day number + Today pulse */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className={`font-display inline-flex h-6 items-center text-xs font-bold sm:h-7 sm:text-sm ${
                        isToday
                          ? 'w-6 justify-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 text-white shadow-md shadow-cyan-500/35 sm:w-7'
                          : cell.isCurrentMonth
                          ? 'px-1 text-slate-800 dark:text-slate-100'
                          : 'px-1 text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {cell.day}
                    </span>

                    {isToday && (
                      <span className="relative flex h-2 w-2" title="Today in selected country">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-80" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                      </span>
                    )}
                  </div>

                  {/* Events indicators */}
                  <div className="relative z-10 mt-1 space-y-1">
                    {isLoading && dayEvents.length === 0 ? null : (
                      <>
                        {/* Desktop pills */}
                        <div className="hidden space-y-0.5 sm:block">
                          {dayEvents.slice(0, 2).map((ev) => (
                            <div
                              key={ev.id}
                              className={`truncate rounded-md border px-1.5 py-0.5 text-[10px] font-semibold leading-tight ${
                                CATEGORY_META[ev.category].pillClass
                              }`}
                              title={ev.name}
                            >
                              {ev.name}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="px-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>

                        {/* Mobile luminous dots */}
                        {dayEvents.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1 sm:hidden">
                            {dayEvents.slice(0, 4).map((ev) => (
                              <span
                                key={ev.id}
                                className={`h-1.5 w-1.5 rounded-full ${
                                  CATEGORY_META[ev.category].dotClass
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Category Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-900/10 pt-3 text-[11px] font-medium text-slate-500 dark:border-white/10 dark:text-slate-400">
        {(['public', 'observance', 'global', 'astronomical', 'personal'] as const).map(
          (cat) => (
            <div key={cat} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${CATEGORY_META[cat].dotClass}`} />
              <span>{CATEGORY_META[cat].label}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
});
