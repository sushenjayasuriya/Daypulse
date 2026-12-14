import { motion } from 'framer-motion';
import { CalendarCheck, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { getMonthName } from '../utils/dateUtils';
import { SplitRevealText } from './fx/SplitRevealText';

interface CalendarControlsProps {
  year: number;
  month: number;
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
  onPrevMonth,
  onNextMonth,
  onSelectYear,
  onJumpToday,
  onOpenAddEvent,
}: CalendarControlsProps) {
  const monthName = getMonthName(year, month);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-4 dark:border-white/10">
      <div className="flex items-center gap-3">
        <h2 className="font-display min-w-[140px] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          <SplitRevealText text={monthName} />
        </h2>
        <select
          id="calendar-year-select"
          name="calendarYear"
          aria-label="Select year"
          value={year}
          onChange={(e) => onSelectYear(Number(e.target.value))}
          className="font-display rounded-xl border border-slate-900/10 bg-white/70 px-2.5 py-1.5 text-sm font-bold text-slate-700 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-200"
        >
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onJumpToday}
          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          <span>Today</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenAddEvent}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/20 dark:text-rose-300"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Reminder</span>
        </motion.button>

        <div className="flex items-center rounded-xl border border-slate-900/10 bg-white/60 p-0.5 dark:border-white/15 dark:bg-slate-900/60">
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
      </div>
    </div>
  );
}
