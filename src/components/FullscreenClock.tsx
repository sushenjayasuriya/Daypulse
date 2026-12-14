import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Globe2,
  Minimize2,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatCoords } from '../data/countries';
import { useLiveClock } from '../hooks/useLiveClock';
import type { ThemeMode } from '../hooks/useTheme';
import type { CalendarEvent, CountryMeta, TimeOfDay } from '../types/calendar';
import {
  formatIsoDateShort,
  getCountdownToIsoDate,
  getDayProgressPercent,
  pad2,
} from '../utils/dateUtils';
import { CountryFlag } from './CountryFlag';
import { AuroraBackground } from './fx/AuroraBackground';
import { OrbitalGlobe3D } from './fx/OrbitalGlobe3D';
import { RollingClock } from './fx/RollingClock';
import { ScrambleText } from './fx/ScrambleText';

interface FullscreenClockProps {
  isOpen: boolean;
  onClose: () => void;
  country: CountryMeta;
  timezone: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  nextEvent: CalendarEvent | null;
}

const TOD_ICON_MAP: Record<TimeOfDay, { label: string; Icon: typeof Sun }> = {
  dawn: { label: 'Dawn', Icon: Sunrise },
  day: { label: 'Daylight', Icon: Sun },
  sunset: { label: 'Golden Hour', Icon: Sunset },
  night: { label: 'Night', Icon: Moon },
};

export function FullscreenClock({
  isOpen,
  onClose,
  country,
  timezone,
  theme,
  onToggleTheme,
  nextEvent,
}: FullscreenClockProps) {
  const now = useLiveClock(timezone);
  const [use24Hour, setUse24Hour] = useState(false);
  const [showSeconds, setShowSeconds] = useState(true);
  const [showGlobe, setShowGlobe] = useState(true);

  const dayProgress = getDayProgressPercent(now.hours24, now.minutes, now.seconds);
  const countdown = nextEvent ? getCountdownToIsoDate(timezone, nextEvent.date) : null;
  const tod = TOD_ICON_MAP[now.timeOfDay];
  const TodIcon = tod.Icon;

  // Enter browser Fullscreen API when opened, clean up cleanly when closed
  useEffect(() => {
    if (!isOpen) return;

    const enterFullscreen = async () => {
      try {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } catch {
        // Fallback gracefully to full-viewport overlay if blocked
      }
    };
    enterFullscreen();

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('keydown', handleKeyDown);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, [isOpen, onClose]);

  const handleExitClick = async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen live clock"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-canvas)] p-5 sm:p-8"
        >
          <AuroraBackground timeOfDay={now.timeOfDay} />

          {/* Top HUD Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <CountryFlag code={country.code} name={country.name} size="md" />
              <span className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                <ScrambleText text={country.name} />
              </span>
              <span className="rounded-lg border border-slate-900/10 bg-white/70 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                {timezone} ({now.utcOffsetLabel})
              </span>
              <span className="hidden rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-700 md:inline-flex dark:text-cyan-300">
                {formatCoords(country.coords)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setUse24Hour((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/45 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              >
                <Clock className="h-3.5 w-3.5 text-cyan-500" />
                <span>{use24Hour ? '24H' : '12H'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSeconds((v) => !v)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  showSeconds
                    ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                    : 'border-slate-900/12 bg-white/80 text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                Seconds
              </button>

              <button
                type="button"
                onClick={() => setShowGlobe((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  showGlobe
                    ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                    : 'border-slate-900/12 bg-white/80 text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                <Globe2 className="h-3.5 w-3.5" />
                <span>3D Globe</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle theme"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-900/12 bg-white/80 text-slate-700 transition hover:border-cyan-500/45 dark:border-white/15 dark:bg-white/5 dark:text-amber-300"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={handleExitClick}
                data-testid="fullscreen-clock-exit"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-500/25 dark:text-rose-200"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Exit</span>
              </button>
            </div>
          </div>

          {/* Center Cinema Clock Stage */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-6 py-8 text-center">
            {showGlobe && (
              <div className="scale-90 sm:scale-100">
                <OrbitalGlobe3D
                  coords={country.coords}
                  countryName={country.name}
                  countryCode={country.code}
                  theme={theme}
                  timeOfDay={now.timeOfDay}
                />
              </div>
            )}

            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full bg-cyan-500/12 blur-3xl dark:bg-cyan-400/15"
              />
              <RollingClock
                hours={use24Hour ? now.hours24 : now.hours12}
                minutes={now.minutes}
                seconds={now.seconds}
                meridiem={now.meridiem}
                use24Hour={use24Hour}
                size="fullscreen"
                showSeconds={showSeconds}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm sm:text-lg">
              <span className="inline-flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
                <Calendar className="h-4 w-4 text-cyan-500 sm:h-5 sm:w-5" />
                {now.weekdayLong}, {now.fullDateLabel}
              </span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="rounded-lg border border-slate-900/10 bg-white/70 px-2.5 py-0.5 text-xs font-semibold text-slate-600 sm:text-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Week {now.isoWeek}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-700 sm:text-sm dark:text-cyan-300">
                <TodIcon className="h-3.5 w-3.5" />
                {tod.label}
              </span>
            </div>
          </div>

          {/* Bottom Telemetry Deck */}
          <div className="relative z-10 mx-auto w-full max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Solar Cycle · {dayProgress.percent.toFixed(1)}% · {dayProgress.remainingLabel}
              </span>
              {nextEvent && (
                <span className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Next: {nextEvent.name} ({formatIsoDateShort(nextEvent.date)})
                  {countdown && !countdown.isToday && !countdown.isPast
                    ? ` · ${countdown.days}d ${pad2(countdown.hours)}h ${pad2(countdown.minutes)}m ${pad2(countdown.seconds)}s`
                    : countdown?.isToday
                    ? ' · TODAY!'
                    : ''}
                </span>
              )}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 transition-[width] duration-700"
                style={{ width: `${dayProgress.percent}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
