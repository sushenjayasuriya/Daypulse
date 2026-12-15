import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  ImageDown,
  Maximize2,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLiveClock } from '../hooks/useLiveClock';
import type { ThemeMode } from '../hooks/useTheme';
import { downloadCountdownCardPng } from '../services/countdownCardExport';
import {
  fetchCountryWeather,
  type CountryWeather,
  type WeatherKind,
} from '../services/weatherApi';
import type { CalendarEvent, CountryMeta, TimeOfDay } from '../types/calendar';
import {
  diffCalendarDays,
  formatIsoDateShort,
  getCountdownToIsoDate,
  getDayProgressPercent,
  pad2,
} from '../utils/dateUtils';
import { CATEGORY_META } from '../utils/eventUtils';
import { getMoonPhase } from '../utils/moonUtils';
import { CountryFlag } from './CountryFlag';
import { CelebrateButton } from './fx/CelebrateButton';
import { OrbitalGlobe3D, type GlobeHubMarker } from './fx/OrbitalGlobe3D';
import { RollingClock } from './fx/RollingClock';
import { ScrambleText } from './fx/ScrambleText';
import { SplitRevealText } from './fx/SplitRevealText';
import { SpotlightCard } from './fx/SpotlightCard';

interface LiveClockBarProps {
  country: CountryMeta;
  timezone: string;
  theme: ThemeMode;
  nextEvent: CalendarEvent | null;
  pinnedHubs: GlobeHubMarker[];
  onJumpToEvent: (event: CalendarEvent) => void;
  onOpenFullscreen: () => void;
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

const WEATHER_ICON_MAP: Record<WeatherKind, typeof Sun> = {
  clear: Sun,
  partly: CloudSun,
  cloudy: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

export function LiveClockBar({
  country,
  timezone,
  theme,
  nextEvent,
  pinnedHubs,
  onJumpToEvent,
  onOpenFullscreen,
}: LiveClockBarProps) {
  const now = useLiveClock(timezone);
  const [use24Hour, setUse24Hour] = useState(false);
  const [useFahrenheit, setUseFahrenheit] = useState(false);
  const [weather, setWeather] = useState<CountryWeather | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchCountryWeather(country.code, country.coords, timezone).then((res) => {
      if (!cancelled) setWeather(res);
    });
    return () => {
      cancelled = true;
    };
  }, [country.code, country.coords, timezone]);

  const moon = useMemo(() => getMoonPhase(), [now.isoDate]);
  const todMeta = TIME_OF_DAY_META[now.timeOfDay];
  const TodIcon = todMeta.Icon;

  const dayProgress = getDayProgressPercent(now.hours24, now.minutes, now.seconds);
  const daysUntilNext = nextEvent ? diffCalendarDays(now.isoDate, nextEvent.date) : null;
  const countdown = nextEvent ? getCountdownToIsoDate(timezone, nextEvent.date) : null;

  const countdownHeader =
    daysUntilNext === null
      ? ''
      : daysUntilNext === 0
      ? 'HAPPENING TODAY'
      : daysUntilNext === 1
      ? 'TOMORROW'
      : `IN ${daysUntilNext} DAYS`;

  const WeatherIcon = weather ? WEATHER_ICON_MAP[weather.kind] : Sun;
  const tempDisplay = weather
    ? useFahrenheit
      ? `${Math.round((weather.tempC * 9) / 5 + 32)}°F`
      : `${weather.tempC}°C`
    : null;

  return (
    <SpotlightCard enableTilt holographic className="p-5 sm:p-7">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left: Country Hero, Live Rolling Clock, Weather/Moon & Solar Progress */}
        <div className="space-y-4 lg:col-span-5">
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

          <div className="flex flex-wrap items-center gap-3">
            <RollingClock
              hours={use24Hour ? now.hours24 : now.hours12}
              minutes={now.minutes}
              seconds={now.seconds}
              meridiem={now.meridiem}
              use24Hour={use24Hour}
              onToggle24Hour={() => setUse24Hour((v) => !v)}
            />
            <button
              type="button"
              onClick={onOpenFullscreen}
              data-testid="fullscreen-clock-trigger"
              title="Launch Full-Screen Clock (Shortcut: F)"
              className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 active:scale-95 dark:text-cyan-300"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Full Screen</span>
            </button>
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

          {/* Live Weather + Moon Phase Telemetry Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {weather && tempDisplay && (
              <button
                type="button"
                onClick={() => setUseFahrenheit((v) => !v)}
                data-testid="weather-unit-toggle"
                title={`${weather.label} · Wind ${weather.windKmh} km/h — Click to toggle °C/°F`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-800 transition hover:border-sky-500/45 dark:text-sky-200"
              >
                <WeatherIcon className="h-3.5 w-3.5 text-sky-500" />
                <span>{tempDisplay}</span>
                <span className="opacity-75">· {weather.label}</span>
              </button>
            )}

            <span
              data-testid="moon-phase-badge"
              title={`Lunar age ${moon.ageDays.toFixed(1)} days`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-800 dark:text-violet-200"
            >
              <span aria-hidden="true">{moon.icon}</span>
              <span>{moon.name}</span>
              <span className="opacity-75">· {moon.illumination}%</span>
            </span>
          </div>

          {/* Solar Cycle Progress + Real Sunrise/Sunset */}
          <div className="pt-0.5">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
              <span className="tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {weather
                  ? `Sunrise ${weather.sunriseLabel} · Sunset ${weather.sunsetLabel}`
                  : `Solar Cycle Progress · ${dayProgress.percent.toFixed(1)}%`}
              </span>
              <span className="font-mono text-cyan-700 dark:text-cyan-300">
                {weather?.daylightDurationLabel || dayProgress.remainingLabel}
              </span>
            </div>
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
              <div
                className="relative h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 transition-[width] duration-700 ease-out"
                style={{ width: `${dayProgress.percent}%` }}
              >
                <span className="absolute top-1/2 right-0 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_#22d3ee]" />
              </div>
            </div>
          </div>
        </div>

        {/* Center: Interactive Multi-Beacon 3D WebGL Earth Globe */}
        <div className="flex justify-center lg:col-span-3">
          <OrbitalGlobe3D
            coords={country.coords}
            countryName={country.name}
            countryCode={country.code}
            theme={theme}
            timeOfDay={now.timeOfDay}
            pinnedHubs={pinnedHubs}
          />
        </div>

        {/* Right: Holographic Next Special Event Mission Card */}
        <div className="lg:col-span-4">
          {nextEvent ? (
            <motion.div
              key={nextEvent.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/12 via-indigo-500/10 to-fuchsia-500/12 p-4 sm:p-5"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-cyan-700 uppercase dark:text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Next Special Event
                </span>
                <span className="animate-text-shimmer bg-gradient-to-r from-emerald-600 via-cyan-600 to-fuchsia-600 text-xs font-extrabold tracking-wider uppercase dark:from-emerald-300 dark:via-cyan-300 dark:to-fuchsia-300">
                  {countdownHeader}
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

              {/* Live DD:HH:MM:SS Countdown Tiles */}
              {countdown && !countdown.isToday && !countdown.isPast && (
                <div className="mt-3 grid grid-cols-4 gap-1.5">
                  {[
                    { label: 'DAYS', value: pad2(countdown.days) },
                    { label: 'HRS', value: pad2(countdown.hours) },
                    { label: 'MIN', value: pad2(countdown.minutes) },
                    { label: 'SEC', value: pad2(countdown.seconds) },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center rounded-xl border border-slate-900/10 bg-white/75 py-1.5 dark:border-white/10 dark:bg-slate-950/55"
                    >
                      <span className="font-mono-clock text-sm font-bold text-slate-900 sm:text-base dark:text-cyan-200">
                        {unit.value}
                      </span>
                      <span className="text-[9px] font-bold tracking-wider text-slate-400">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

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
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      downloadCountdownCardPng(nextEvent, country, now.isoDate)
                    }
                    data-testid="hero-share-card-btn"
                    title="Download shareable PNG countdown card"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-900/12 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/45 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-cyan-300"
                  >
                    <ImageDown className="h-3.5 w-3.5" />
                    <span>Card</span>
                  </button>
                  {daysUntilNext === 0 && (
                    <CelebrateButton
                      category={nextEvent.category}
                      label="Celebrate!"
                      compact
                    />
                  )}
                </div>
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
