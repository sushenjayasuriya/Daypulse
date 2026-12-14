import { AnimatePresence, motion } from 'framer-motion';
import { Check, Globe, Search, X } from 'lucide-react';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { POPULAR_COUNTRY_CODES } from '../data/countries';
import type { CountryMeta, WorldRegion } from '../types/calendar';
import { CountryFlag } from './CountryFlag';

interface CountryPickerProps {
  isOpen: boolean;
  onClose: () => void;
  countries: CountryMeta[];
  selectedCode: string;
  onSelect: (country: CountryMeta) => void;
}

const REGIONS: ('All' | WorldRegion)[] = [
  'All',
  'Asia',
  'Americas',
  'Europe',
  'Oceania',
  'Middle East',
  'Africa',
];

export const CountryPicker = memo(function CountryPicker({
  isOpen,
  onClose,
  countries,
  selectedCode,
  onSelect,
}: CountryPickerProps) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<'All' | WorldRegion>('All');
  const [highlightIdx, setHighlightIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setHighlightIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const popularCountries = useMemo(
    () =>
      POPULAR_COUNTRY_CODES.map((code) =>
        countries.find((c) => c.code === code)
      ).filter((c): c is CountryMeta => Boolean(c)),
    [countries]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries
      .filter((c) => {
        if (region !== 'All' && c.region !== region) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [countries, query, region]);

  useEffect(() => {
    setHighlightIdx(0);
  }, [query, region]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filtered[highlightIdx]) {
        e.preventDefault();
        onSelect(filtered[highlightIdx]);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, highlightIdx, onSelect, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-12 sm:pt-20">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Select country"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card-strong relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl shadow-2xl shadow-black/40"
          >
            {/* Search bar */}
            <div className="flex shrink-0 items-center gap-3 border-b border-slate-900/10 px-5 py-4 dark:border-white/10">
              <Search className="h-5 w-5 shrink-0 text-cyan-500" />
              <input
                ref={inputRef}
                id="country-search"
                name="countrySearch"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any country or ISO code (e.g. India, Japan, US, DE)..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none sm:text-base dark:text-white"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close country picker"
                className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-900/5 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick picks */}
            {!query && (
              <div className="shrink-0 border-b border-slate-900/10 px-5 py-3 dark:border-white/10">
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Quick Picks
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {popularCountries.map((c) => {
                    const active = c.code === selectedCode;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          onSelect(c);
                          onClose();
                        }}
                        className={`inline-flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-700 dark:text-cyan-200'
                            : 'border-slate-900/10 bg-slate-900/[0.03] text-slate-700 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                        }`}
                      >
                        <CountryFlag code={c.code} size="xs" />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Region Filter Tabs (wrapped cleanly, no scrollbar) */}
            <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-slate-900/10 px-5 py-2.5 dark:border-white/10">
              {REGIONS.map((r) => {
                const active = region === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                      active
                        ? 'text-cyan-700 dark:text-cyan-200'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="country-region-pill"
                        className="absolute inset-0 rounded-xl border border-cyan-500/40 bg-cyan-500/15"
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <span className="relative z-10">{r}</span>
                  </button>
                );
              })}
            </div>

            {/* Country List */}
            <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Globe className="mb-2 h-8 w-8 text-slate-400" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    No matching countries found
                  </p>
                  <p className="text-xs text-slate-400">
                    Try another search term or switch region to All.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {filtered.map((c, idx) => {
                    const isSelected = c.code === selectedCode;
                    const isHighlighted = idx === highlightIdx;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onMouseEnter={() => setHighlightIdx(idx)}
                        onClick={() => {
                          onSelect(c);
                          onClose();
                        }}
                        className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'border-cyan-500/50 bg-cyan-500/15'
                            : isHighlighted
                            ? 'border-slate-900/10 bg-slate-900/5 dark:border-white/15 dark:bg-white/10'
                            : 'border-transparent hover:bg-slate-900/5 dark:hover:bg-white/5'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <CountryFlag code={c.code} size="md" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                              {c.name}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {c.code} · {c.region}
                            </p>
                          </div>
                        </div>
                        {isSelected && (
                          <Check className="h-4 w-4 shrink-0 text-cyan-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});
