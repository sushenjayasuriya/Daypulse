import { motion } from 'framer-motion';
import {
  ChevronDown,
  Clock,
  Download,
  Globe2,
  Maximize2,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { memo } from 'react';
import { formatTimezoneLabel } from '../data/countries';
import type { ThemeMode } from '../hooks/useTheme';
import type { CountryMeta } from '../types/calendar';
import { CountryFlag } from './CountryFlag';

interface HeaderProps {
  selectedCountry: CountryMeta;
  selectedTimezone: string;
  onSelectTimezone: (tz: string) => void;
  onOpenCountryPicker: () => void;
  onOpenFullscreen: () => void;
  canInstallPwa?: boolean;
  onInstallPwa?: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Header = memo(function Header({
  selectedCountry,
  selectedTimezone,
  onSelectTimezone,
  onOpenCountryPicker,
  onOpenFullscreen,
  canInstallPwa = false,
  onInstallPwa,
  theme,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/10 bg-white/85 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Futuristic Orbital Brand */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-11 w-11 items-center justify-center">
            <span
              aria-hidden="true"
              className="orbit-spin absolute inset-0 rounded-full border border-dashed border-cyan-400/55"
            >
              <span className="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            </span>
            <span
              aria-hidden="true"
              className="orbit-spin-reverse absolute inset-1 rounded-full border border-fuchsia-400/35"
            />
            <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-fuchsia-500 p-[1px] shadow-md shadow-cyan-500/25">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-slate-950/90">
                <Globe2 className="h-4 w-4 text-cyan-300" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display animate-text-shimmer bg-gradient-to-r from-cyan-600 via-indigo-600 to-fuchsia-600 text-xl font-bold tracking-tight dark:from-cyan-300 dark:via-sky-300 dark:to-fuchsia-400">
                Daypulse
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-700 uppercase sm:inline-flex dark:text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Orbital Live
              </span>
            </div>
            <p className="hidden text-xs text-slate-500 sm:block dark:text-slate-400">
              3D World Chrono-Atlas &amp; Special Events
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Country Picker Trigger */}
          <button
            type="button"
            onClick={onOpenCountryPicker}
            data-testid="country-picker-trigger"
            className="group flex items-center gap-2.5 rounded-2xl border border-slate-900/12 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 shadow-sm transition hover:border-cyan-500/45 active:scale-[0.98] dark:border-white/15 dark:bg-slate-900/90 dark:text-white"
          >
            <CountryFlag code={selectedCountry.code} size="sm" />
            <span className="max-w-[140px] truncate font-semibold sm:max-w-[190px]">
              {selectedCountry.name}
            </span>
            <span className="hidden items-center gap-1 rounded-md border border-slate-900/10 px-1.5 py-0.5 text-[10px] text-slate-400 lg:inline-flex dark:border-white/10">
              ⌘K
            </span>
            <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-y-0.5" />
          </button>

          {/* Timezone Selector */}
          {selectedCountry.timezones.length > 1 ? (
            <div className="relative flex items-center">
              <Clock className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-cyan-500" />
              <select
                id="timezone-select"
                name="timezone"
                aria-label="Select timezone"
                value={selectedTimezone}
                onChange={(e) => onSelectTimezone(e.target.value)}
                className="appearance-none rounded-2xl border border-slate-900/12 bg-white py-2 pr-8 pl-8 text-xs font-medium text-slate-700 shadow-sm transition hover:border-cyan-500/45 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-slate-900/90 dark:text-slate-200"
              >
                {selectedCountry.timezones.map((tz) => (
                  <option key={tz} value={tz}>
                    {formatTimezoneLabel(tz)}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-400" />
            </div>
          ) : (
            <div className="hidden items-center gap-1.5 rounded-2xl border border-slate-900/10 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600 md:flex dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300">
              <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
              <span>{formatTimezoneLabel(selectedTimezone)}</span>
            </div>
          )}

          {/* Install PWA Button (shown when browser supports install prompt) */}
          {canInstallPwa && onInstallPwa && (
            <button
              type="button"
              onClick={onInstallPwa}
              title="Install Daypulse App"
              className="inline-flex h-9 items-center gap-1.5 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 px-3 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 active:scale-95 dark:text-emerald-300"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Install</span>
            </button>
          )}

          {/* Fullscreen Clock Button */}
          <button
            type="button"
            onClick={onOpenFullscreen}
            title="Full-Screen Live Clock (F)"
            aria-label="Open full-screen live clock"
            className="flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-900/12 bg-white text-slate-700 shadow-sm transition hover:border-cyan-500/45 hover:text-cyan-600 active:scale-95 dark:border-white/15 dark:bg-slate-900/90 dark:text-cyan-300 dark:hover:text-cyan-200"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-900/12 bg-white text-slate-700 shadow-sm transition hover:border-cyan-500/45 hover:text-cyan-600 active:scale-95 dark:border-white/15 dark:bg-slate-900/90 dark:text-amber-300 dark:hover:text-amber-200"
          >
            <motion.div
              key={theme}
              initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </motion.div>
          </button>
        </div>
      </div>
    </header>
  );
});
