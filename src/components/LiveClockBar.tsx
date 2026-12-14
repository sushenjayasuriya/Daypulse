import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { useState } from 'react';
import { useLiveClock } from '../hooks/useLiveClock';
import type { CalendarEvent, CountryMeta, TimeOfDay } from '../types/calendar';
import { diffCalendarDays, formatIsoDateShort } from '../utils/dateUtils';
import { CATEGORY_META } from '../utils/eventUtils';
import { CountryFlag } from './CountryFlag';
import { CelebrateButton } from './fx/CelebrateButton';
import { RollingClock } from './fx/RollingClock';
import { ScrambleText } from './fx/ScrambleText';
import { SplitRevealText } from './fx/SplitRevealText';
import { SpotlightCard } from './fx/SpotlightCard';

interface LiveClockBarProps {
  country: CountryMeta;
  timezone: string;
  nextEvent: CalendarEvent | null;
  onJumpToEvent: (event: CalendarEvent) => void;
}

const TIME_OF_DAY_META: Record<
  TimeOfDay,
  { label: string; badgeClass: string; Icon: typeof Sun }
> = {
  dawn: {
    label: 'Dawn',
    badgeClass: 'border-amber-400/35 bg-amber-500/15 text-amber-700 dark:text-amber-300',
    Icon: Sunrise,
  },
  day: {
    label: 'Daylight',
    badgeClass: 'border-sky-400/35 bg-sky-500/15 text-sky-700 dark:text-sky-300',
    Icon: Sun,
  },
  sunset: {
    label: 'Golden Hour',
    badgeClass: 'border-orange-400/35 bg-orange-500/15 text-orange-700 dark:text-orange-300',
    Icon: Sunset,
  },
  night: {
    label: 'Night',
    badgeClass: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
    Icon: Moon,
  },
};

export function LiveClockBar({
  country,
  timezone,
  nextEvent,
  onJumpToEvent,
}: LiveClockBarProps) {
  const now = useLiveClock(timezone);
  const [use24Hour, setUse24Hour] = useState(false);
  const todMeta = TIME_OF_DAY_META[now.timeOfDay];
  const TodIcon = todMeta.Icon;

  const daysUntilNext = nextEvent ? diffCalendarDays(now.isoDate, nextEvent.date) : null;
  const countdownText =
    daysUntilNext === null
      ? ''
      : daysUntilNext === 0
      ? 'HAPPENING TODAY'
      : daysUntilNext === 1
      ? 'TOMORROW'
      : `IN ${daysUntilNext} DAYS`;

  return (
    <SpotlightCard className="p-5 sm:p-7">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left: Country Hero & Live Rolling Clock */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <motion.div
              key={country.code}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center"
            >
              <CountryFlag code={country.code} name={country.name} size="lg" />
            </motion.div>
            <h1 className="font-display text-2xl leading-none font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              <ScrambleText text={country.name} durationMs={460} />
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold leading-none ${todMeta.badgeClass}`}
            >
              <TodIcon className="h-3.5 w-3.5" />
              {todMeta.label}
            </span>
          </div>

          <div className="flex items-center">
            <RollingClock
              hours={use24Hour ? now.hours24 : now.hours12}
              minutes={now.minutes}
              seconds={now.seconds}
              meridiem={now.meridiem}
              use24Hour={use24Hour}
              onToggle24Hour={() => setUse24Hour((v) => !v)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
              <Calendar className="h-4 w-4 text-cyan-500" />
              <SplitRevealText text={`${now.weekdayLong}, ${now.fullDateLabel}`} />
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="rounded-lg bg-slate-900/6 px-2 py-0.5 font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
              Week {now.isoWeek}
            </span>
            <span className="rounded-lg bg-slate-900/6 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:bg-white/10 dark:text-slate-400">
              {timezone} ({now.utcOffsetLabel})
            </span>
          </div>
        </div>

        {/* Right: Next Special Event Countdown */}
        <div className="lg:col-span-5">
          {nextEvent ? (
            <motion.div
              key={nextEvent.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10 p-4 sm:p-5"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-cyan-700 uppercase dark:text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Next Special Event
                </span>
                <span className="animate-text-shimmer bg-gradient-to-r from-emerald-600 via-cyan-600 to-fuchsia-600 text-xs font-extrabold tracking-wider uppercase dark:from-emerald-300 dark:via-cyan-300 dark:to-fuchsia-300">
                  {countdownText}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onJumpToEvent(nextEvent)}
                className="group/btn w-full text-left"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900 transition group-hover/btn:text-cyan-600 sm:text-xl dark:text-white dark:group-hover/btn:text-cyan-300">
                      <ScrambleText text={nextEvent.name} durationMs={400} />
                    </h2>
                    {nextEvent.localName && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {nextEvent.localName}
                      </p>
                    )}
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-cyan-500" />
                </div>
              </button>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${
                      CATEGORY_META[nextEvent.category].badgeClass
                    }`}
                  >
                    {CATEGORY_META[nextEvent.category].label}
                  </span>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {formatIsoDateShort(nextEvent.date)}
                  </span>
                </div>
                {daysUntilNext === 0 && (
                  <CelebrateButton
                    category={nextEvent.category}
                    label="Celebrate!"
                    compact
                  />
                )}
              </div>
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-slate-900/10 bg-white/60 p-5 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              No upcoming events found for this horizon.
            </div>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}
