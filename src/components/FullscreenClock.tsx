import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Globe2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatCoords } from '../data/countries';
import { useLiveClock } from '../hooks/useLiveClock';
import type { ThemeMode } from '../hooks/useTheme';
import type { CalendarEvent, CountryMeta, TimeOfDay } from '../types/calendar';
import {
  AmbientSoundEngine,
  playFocusCompleteChime,
  type SoundscapeMode,
} from '../utils/ambientAudio';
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

export type DeskClockStyle = 'neon' | 'flip' | 'zen';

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

const FOCUS_PRESETS = [
  { label: '25m Focus', seconds: 25 * 60 },
  { label: '5m Break', seconds: 5 * 60 },
  { label: '15m Long', seconds: 15 * 60 },
];

function FlipCard({ value }: { value: string }) {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-slate-900/15 bg-white/95 shadow-2xl sm:h-36 sm:w-36 lg:h-44 lg:w-44 dark:border-white/15 dark:bg-slate-900/95">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[2px] -translate-y-1/2 bg-slate-900/15 dark:bg-black/60"
      />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono-clock text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl lg:text-8xl dark:text-white"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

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
  const [clockStyle, setClockStyle] = useState<DeskClockStyle>('neon');

  // Focus / Pomodoro timer state
  const [showTimer, setShowTimer] = useState(false);
  const [timerPresetSec, setTimerPresetSec] = useState(25 * 60);
  const [timerRemainingSec, setTimerRemainingSec] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Ambient Web Audio soundscape state
  const [soundMode, setSoundMode] = useState<SoundscapeMode>('off');
  const soundEngineRef = useRef<AmbientSoundEngine | null>(null);

  const dayProgress = getDayProgressPercent(now.hours24, now.minutes, now.seconds);
  const countdown = nextEvent ? getCountdownToIsoDate(timezone, nextEvent.date) : null;
  const tod = TOD_ICON_MAP[now.timeOfDay];
  const TodIcon = tod.Icon;

  // Ambient audio lifecycle
  useEffect(() => {
    if (!isOpen) {
      soundEngineRef.current?.dispose();
      soundEngineRef.current = null;
      setSoundMode('off');
      return;
    }
    if (!soundEngineRef.current) {
      soundEngineRef.current = new AmbientSoundEngine();
    }
    soundEngineRef.current.setMode(soundMode);
  }, [isOpen, soundMode]);

  useEffect(() => {
    return () => {
      soundEngineRef.current?.dispose();
      soundEngineRef.current = null;
    };
  }, []);

  // Focus timer countdown
  useEffect(() => {
    if (!isOpen || !timerRunning) return;
    const id = window.setInterval(() => {
      setTimerRemainingSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playFocusCompleteChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOpen, timerRunning]);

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

  const displayHours = use24Hour ? now.hours24 : now.hours12;
  const focusMin = pad2(Math.floor(timerRemainingSec / 60));
  const focusSec = pad2(timerRemainingSec % 60);
  const focusPercent =
    timerPresetSec > 0 ? ((timerPresetSec - timerRemainingSec) / timerPresetSec) * 100 : 0;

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
              {/* Clock Style Switcher */}
              <div className="flex items-center rounded-xl border border-slate-900/12 bg-white/80 p-0.5 dark:border-white/15 dark:bg-white/5">
                {(
                  [
                    { id: 'neon', label: 'Neon' },
                    { id: 'flip', label: 'Flip' },
                    { id: 'zen', label: 'Zen' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setClockStyle(s.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      clockStyle === s.id
                        ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-200'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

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
                onClick={() => setShowTimer((v) => !v)}
                data-testid="fullscreen-timer-toggle"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  showTimer || timerRunning
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-900/12 bg-white/80 text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                <span>{timerRunning ? `${focusMin}:${focusSec}` : 'Timer'}</span>
              </button>

              {/* Ambient Soundscape Picker */}
              <div className="flex items-center gap-1 rounded-xl border border-slate-900/12 bg-white/80 p-0.5 dark:border-white/15 dark:bg-white/5">
                {soundMode === 'off' ? (
                  <VolumeX className="ml-1.5 h-3.5 w-3.5 text-slate-400" />
                ) : (
                  <Volume2 className="ml-1.5 h-3.5 w-3.5 text-cyan-400" />
                )}
                {(
                  [
                    { id: 'off', label: 'Off' },
                    { id: 'rain', label: 'Rain' },
                    { id: 'brown', label: 'Brown' },
                    { id: 'space', label: 'Space' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSoundMode(mode.id)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                      soundMode === mode.id
                        ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-200'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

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
          <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-6 py-6 text-center">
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

            {/* Clock Rendering by Style */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full bg-cyan-500/12 blur-3xl dark:bg-cyan-400/15"
              />
              {clockStyle === 'neon' && (
                <RollingClock
                  hours={displayHours}
                  minutes={now.minutes}
                  seconds={now.seconds}
                  meridiem={now.meridiem}
                  use24Hour={use24Hour}
                  size="fullscreen"
                  showSeconds={showSeconds}
                />
              )}

              {clockStyle === 'flip' && (
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <FlipCard value={pad2(displayHours)} />
                  <span className="font-mono-clock text-4xl font-bold text-cyan-500 sm:text-6xl">
                    :
                  </span>
                  <FlipCard value={pad2(now.minutes)} />
                  {showSeconds && (
                    <>
                      <span className="font-mono-clock text-4xl font-bold text-cyan-500 sm:text-6xl">
                        :
                      </span>
                      <FlipCard value={pad2(now.seconds)} />
                    </>
                  )}
                  {!use24Hour && (
                    <span className="inline-flex h-10 items-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 px-3 text-base font-bold text-cyan-700 sm:h-12 sm:text-xl dark:text-cyan-300">
                      {now.meridiem}
                    </span>
                  )}
                </div>
              )}

              {clockStyle === 'zen' && (
                <div className="flex flex-wrap items-baseline justify-center gap-4">
                  <span className="font-display text-7xl font-light tracking-tighter text-slate-900 sm:text-9xl lg:text-[10.5rem] dark:text-white">
                    {pad2(displayHours)}:{pad2(now.minutes)}
                    {showSeconds ? `:${pad2(now.seconds)}` : ''}
                  </span>
                  {!use24Hour && (
                    <span className="font-display text-2xl font-medium tracking-widest text-cyan-600 sm:text-3xl dark:text-cyan-300">
                      {now.meridiem}
                    </span>
                  )}
                </div>
              )}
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

            {/* Optional Focus / Pomodoro Timer Bar */}
            {showTimer && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md rounded-2xl border border-emerald-500/30 bg-white/80 p-3.5 shadow-lg dark:bg-slate-900/80"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {FOCUS_PRESETS.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => {
                          setTimerRunning(false);
                          setTimerPresetSec(p.seconds);
                          setTimerRemainingSec(p.seconds);
                        }}
                        className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                          timerPresetSec === p.seconds
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono-clock text-lg font-bold text-slate-900 dark:text-emerald-300">
                      {focusMin}:{focusSec}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTimerRunning((r) => !r)}
                      aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-white hover:bg-emerald-400"
                    >
                      {timerRunning ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setTimerRemainingSec(timerPresetSec);
                      }}
                      aria-label="Reset timer"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-900/12 text-slate-600 hover:bg-slate-900/5 dark:border-white/15 dark:text-slate-300"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-[width] duration-500"
                    style={{ width: `${focusPercent}%` }}
                  />
                </div>
              </motion.div>
            )}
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
