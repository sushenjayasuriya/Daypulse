import { motion } from 'framer-motion';
import {
  CalendarCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Plus,
} from 'lucide-react';
import { getMonthName } from '../utils/dateUtils';
import { SplitRevealText } from './fx/SplitRevealText';

export type CalendarViewMode = 'month' | 'year';

interface CalendarControlsProps {
  year: number;
  month: number;
  viewMode: CalendarViewMode;
  monthEventSummary: { publicCount: number; totalCount: number };
  onChangeViewMode: (mode: CalendarViewMode) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectYear: (year: number) => void;
  onJumpToday: () => void;
  onOpenAddEvent: () => void;
}

const YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

export function CalendarControls({
  year,
  month,
  viewMode,
  monthEventSummary,
  onChangeViewMode,
  onPrevMonth,
  onNextMonth,
  onSelectYear,
  onJumpToday,
  onOpenAddEvent,
}: CalendarControlsProps) {
  const monthName = getMonthName(year, month);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-4 dark:border-white/10">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display min-w-[140px] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          <SplitRevealText text={viewMode === 'year' ? `${year} Matrix` : monthName} />
        </h2>
        <select
          id="calendar-year-select"
          name="calendarYear"
          aria-label="Select year"
          value={year}
          onChange={(e) => onSelectYear(Number(e.target.value))}
          className="font-display rounded-xl border border-slate-900/12 bg-white px-2.5 py-1.5 text-sm font-bold text-slate-700 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-200"
        >
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        {viewMode === 'month' && monthEventSummary.totalCount > 0 && (
          <span className="hidden rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-700 sm:inline-flex dark:text-cyan-300">
            {monthEventSummary.publicCount} Public · {monthEventSummary.totalCount} Total
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Month / Year Matrix Switcher */}
        <div className="flex items-center rounded-xl border border-slate-900/12 bg-slate-900/[0.03] p-0.5 dark:border-white/15 dark:bg-white/[0.04]">
          {(
            [
              { id: 'month', label: 'Month', Icon: CalendarDays },
              { id: 'year', label: 'Year Matrix', Icon: LayoutGrid },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = viewMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeViewMode(id)}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'text-cyan-700 dark:text-cyan-200'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="calendar-view-pill"
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-lg border border-cyan-500/35 bg-cyan-500/15"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onJumpToday}
          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 active:scale-95 dark:text-cyan-300"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          <span>Today</span>
        </button>

        <button
          type="button"
          onClick={onOpenAddEvent}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/20 active:scale-95 dark:text-rose-300"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Reminder</span>
        </button>

        {viewMode === 'month' && (
          <div className="flex items-center rounded-xl border border-slate-900/12 bg-white/80 p-0.5 dark:border-white/15 dark:bg-slate-900/60">
            <button
              type="button"
              onClick={onPrevMonth}
              aria-label="Previous month"
              className="rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNextMonth}
              aria-label="Next month"
              className="rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
