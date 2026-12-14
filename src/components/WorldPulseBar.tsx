import { motion } from 'framer-motion';
import { Moon, Pin, Radio, Sun, Sunrise, Sunset } from 'lucide-react';
import { memo, useEffect, useMemo, useState } from 'react';
import { DEFAULT_WORLD_PULSE_CODES } from '../data/countries';
import type { CountryMeta, TimeOfDay } from '../types/calendar';
import { getCountryNow, pad2 } from '../utils/dateUtils';
import { CountryFlag } from './CountryFlag';

interface WorldPulseBarProps {
  countries: CountryMeta[];
  selectedCountry: CountryMeta;
  onSelectCountry: (country: CountryMeta) => void;
}

const PINNED_STORAGE_KEY = 'daypulse-pinned-v1';

const TOD_ICONS: Record<TimeOfDay, typeof Sun> = {
  dawn: Sunrise,
  day: Sun,
  sunset: Sunset,
  night: Moon,
};

export const WorldPulseBar = memo(function WorldPulseBar({
  countries,
  selectedCountry,
  onSelectCountry,
}: WorldPulseBarProps) {
  const [pinnedCodes, setPinnedCodes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PINNED_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_WORLD_PULSE_CODES;
  });

  // Lightweight 15s tick for compact HH:MM hub times (never triggers full app re-renders)
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedCodes));
    } catch {
      // ignore
    }
  }, [pinnedCodes]);

  const hubs = useMemo(() => {
    void tick;
    const now = new Date();
    return pinnedCodes
      .map((code) => countries.find((c) => c.code === code))
      .filter((c): c is CountryMeta => Boolean(c))
      .map((c) => {
        const tz = c.timezones[0] ?? 'UTC';
        const info = getCountryNow(tz, now);
        return {
          country: c,
          timeLabel: `${pad2(info.hours24)}:${pad2(info.minutes)}`,
          timeOfDay: info.timeOfDay,
        };
      });
  }, [countries, pinnedCodes, tick]);

  const isSelectedPinned = pinnedCodes.includes(selectedCountry.code);

  const togglePinSelected = () => {
    setPinnedCodes((prev) => {
      if (prev.includes(selectedCountry.code)) {
        return prev.length > 1
          ? prev.filter((c) => c !== selectedCountry.code)
          : prev;
      }
      return [selectedCountry.code, ...prev].slice(0, 8);
    });
  };

  return (
    <div className="glass-card flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3 py-2.5 shadow-sm">
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <span className="inline-flex items-center gap-1.5 px-2 text-[11px] font-bold tracking-wider text-cyan-700 uppercase dark:text-cyan-300">
          <Radio className="h-3.5 w-3.5 text-cyan-500" />
          <span>World Pulse</span>
        </span>

        {hubs.map(({ country, timeLabel, timeOfDay }) => {
          const active = country.code === selectedCountry.code;
          const TodIcon = TOD_ICONS[timeOfDay];
          return (
            <button
              key={country.code}
              type="button"
              onClick={() => onSelectCountry(country)}
              className={`relative inline-flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'text-cyan-800 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="world-pulse-active"
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-xl border border-cyan-500/45 bg-cyan-500/15 shadow-[0_0_12px_rgba(34,211,238,0.18)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <CountryFlag code={country.code} size="xs" />
                <span>{country.code}</span>
                <span className="font-mono-clock text-[11px] opacity-80">
                  {timeLabel}
                </span>
                <TodIcon className="h-3 w-3 opacity-70" />
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={togglePinSelected}
        title={
          isSelectedPinned
            ? `Unpin ${selectedCountry.name} from World Pulse`
            : `Pin ${selectedCountry.name} to World Pulse`
        }
        className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition ${
          isSelectedPinned
            ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-700 hover:bg-cyan-500/20 dark:text-cyan-300'
            : 'border-slate-900/12 bg-white/70 text-slate-600 hover:border-cyan-500/40 dark:border-white/15 dark:bg-white/5 dark:text-slate-300'
        }`}
      >
        <Pin className="h-3 w-3" />
        <span>{isSelectedPinned ? 'Pinned' : `Pin ${selectedCountry.code}`}</span>
      </button>
    </div>
  );
});
