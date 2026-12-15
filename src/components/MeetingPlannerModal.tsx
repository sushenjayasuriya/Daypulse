import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Clock,
  Copy,
  Plus,
  Radar,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { memo, useEffect, useMemo, useState } from 'react';
import { formatTimezoneLabel } from '../data/countries';
import type { CountryMeta } from '../types/calendar';
import { getCountryNow, pad2 } from '../utils/dateUtils';
import { CountryFlag } from './CountryFlag';

interface MeetingPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  countries: CountryMeta[];
  pinnedCodes: string[];
  activeCountry: CountryMeta;
}

function getSlotStatus(hour: number): 'working' | 'shoulder' | 'night' {
  if (hour >= 9 && hour < 18) return 'working';
  if ((hour >= 7 && hour < 9) || (hour >= 18 && hour < 21)) return 'shoulder';
  return 'night';
}

function formatTimeFromHm(hour24: number, minute: number, use24Hour: boolean): string {
  if (use24Hour) {
    return `${pad2(hour24)}:${pad2(minute)}`;
  }
  const meridiem = hour24 >= 12 ? 'PM' : 'AM';
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${h12}:${pad2(minute)} ${meridiem}`;
}

export const MeetingPlannerModal = memo(function MeetingPlannerModal({
  isOpen,
  onClose,
  countries,
  pinnedCodes,
  activeCountry,
}: MeetingPlannerModalProps) {
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);
  const [offsetMinutes, setOffsetMinutes] = useState(0); // -720 .. +720 in 15m steps
  const [use24Hour, setUse24Hour] = useState(false);
  const [copied, setCopied] = useState(false);
  const [baseTimeMs, setBaseTimeMs] = useState(() => Date.now());

  // Initialize hubs when opened
  useEffect(() => {
    if (!isOpen) return;
    setBaseTimeMs(Date.now());
    setOffsetMinutes(0);
    setSelectedCodes((prev) => {
      if (prev.length >= 2) return prev;
      const initial = Array.from(
        new Set([activeCountry.code, ...pinnedCodes])
      ).slice(0, 4);
      return initial;
    });
  }, [isOpen, activeCountry.code, pinnedCodes]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const hubs = useMemo(
    () =>
      selectedCodes
        .map((code) => countries.find((c) => c.code === code))
        .filter((c): c is CountryMeta => Boolean(c)),
    [selectedCodes, countries]
  );

  const scrubbedDate = useMemo(
    () => new Date(baseTimeMs + offsetMinutes * 60000),
    [baseTimeMs, offsetMinutes]
  );

  const activeRefDate = useMemo(
    () => getCountryNow(activeCountry.timezones[0] ?? 'UTC', scrubbedDate).isoDate,
    [activeCountry.timezones, scrubbedDate]
  );

  const hubRows = useMemo(() => {
    return hubs.map((country) => {
      const tz = country.timezones[0] ?? 'UTC';
      const nowInfo = getCountryNow(tz, scrubbedDate);
      const status = getSlotStatus(nowInfo.hours24);
      const dayDiff =
        nowInfo.isoDate > activeRefDate
          ? '+1d'
          : nowInfo.isoDate < activeRefDate
          ? '-1d'
          : 'Same day';

      // Build 24-hour strip starting from 00:00..23:00 in this country relative to current scrubbed instant
      const hourCells = Array.from({ length: 24 }, (_, idx) => {
        const deltaHours = idx - 12;
        const slotDate = new Date(scrubbedDate.getTime() + deltaHours * 3600000);
        const slotInfo = getCountryNow(tz, slotDate);
        return {
          idx,
          hour: slotInfo.hours24,
          status: getSlotStatus(slotInfo.hours24),
          isCurrentScrub: idx === 12,
        };
      });

      return {
        country,
        tz,
        nowInfo,
        status,
        dayDiff,
        hourCells,
      };
    });
  }, [hubs, scrubbedDate, activeRefDate]);

  // Scan next 24h in 30m steps for the best overlap slot
  const bestOverlap = useMemo(() => {
    if (hubs.length === 0) return null;

    let strictSlots = 0;
    let firstStrictOffset: number | null = null;
    let firstRelaxedOffset: number | null = null;

    for (let step = 0; step < 48; step++) {
      const candidateOffset = step * 30;
      const candidateDate = new Date(baseTimeMs + candidateOffset * 60000);
      const statuses = hubs.map((h) => {
        const info = getCountryNow(h.timezones[0] ?? 'UTC', candidateDate);
        return getSlotStatus(info.hours24);
      });

      if (statuses.every((s) => s === 'working')) {
        strictSlots++;
        if (firstStrictOffset === null) firstStrictOffset = candidateOffset;
      } else if (
        firstRelaxedOffset === null &&
        statuses.every((s) => s === 'working' || s === 'shoulder')
      ) {
        firstRelaxedOffset = candidateOffset;
      }
    }

    return {
      strictHours: (strictSlots * 30) / 60,
      bestOffset: firstStrictOffset ?? firstRelaxedOffset,
      isStrict: firstStrictOffset !== null,
    };
  }, [hubs, baseTimeMs]);

  const availableToAdd = useMemo(
    () =>
      countries
        .filter((c) => !selectedCodes.includes(c.code))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [countries, selectedCodes]
  );

  const handleCopyTimes = async () => {
    const lines = hubRows.map(
      (r) =>
        `${r.country.name} (${r.country.code}): ${formatTimeFromHm(
          r.nowInfo.hours24,
          r.nowInfo.minutes,
          use24Hour
        )} — ${r.nowInfo.weekdayShort}, ${r.nowInfo.isoDate}`
    );
    try {
      await navigator.clipboard.writeText(
        `Proposed Time (via Daypulse Overlap Radar):\n${lines.join('\n')}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Global Meeting Overlap Radar"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card-strong relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl shadow-2xl shadow-black/40"
          >
            {/* Header */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 px-6 py-4 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-500">
                  <Radar className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Global Overlap Radar
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Scrub across 24 hours to align working hours across countries
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUse24Hour((v) => !v)}
                  className="rounded-xl border border-slate-900/12 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-cyan-500/40 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                >
                  {use24Hour ? '24H' : '12H'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Overlap Radar"
                  className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-900/5 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="custom-scrollbar min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-6">
              {/* Interactive 24h Scrubber */}
              <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white">
                    <Clock className="h-4 w-4 text-cyan-500" />
                    <span>
                      Time Offset:{' '}
                      {offsetMinutes === 0
                        ? 'Live Now'
                        : `${offsetMinutes > 0 ? '+' : ''}${(offsetMinutes / 60).toFixed(
                            offsetMinutes % 60 === 0 ? 0 : 2
                          )}h`}
                    </span>
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {bestOverlap && bestOverlap.bestOffset !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          const normalized =
                            bestOverlap.bestOffset! > 720
                              ? bestOverlap.bestOffset! - 1440
                              : bestOverlap.bestOffset!;
                          setOffsetMinutes(normalized);
                        }}
                        data-testid="jump-best-overlap"
                        className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-700 transition hover:bg-emerald-500/25 dark:text-emerald-300"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>
                          {bestOverlap.isStrict
                            ? `Best Overlap (${bestOverlap.strictHours}h window)`
                            : 'Best Shoulder Slot'}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setBaseTimeMs(Date.now());
                        setOffsetMinutes(0);
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-900/12 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-cyan-500/40 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Now</span>
                    </button>
                  </div>
                </div>

                <input
                  id="overlap-scrubber"
                  name="overlapScrubber"
                  aria-label="Scrub meeting time offset"
                  type="range"
                  min={-720}
                  max={720}
                  step={15}
                  value={offsetMinutes}
                  onChange={(e) => setOffsetMinutes(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-cyan-500"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  <span>-12h</span>
                  <span>-6h</span>
                  <span>Now (0h)</span>
                  <span>+6h</span>
                  <span>+12h</span>
                </div>
              </div>

              {/* Hub Rows */}
              <div className="space-y-3">
                {hubRows.map(({ country, tz, nowInfo, status, dayDiff, hourCells }) => (
                  <div
                    key={country.code}
                    className="rounded-2xl border border-slate-900/10 bg-white/80 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <CountryFlag code={country.code} size="md" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                              {country.name}
                            </span>
                            <span
                              className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                                status === 'working'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : status === 'shoulder'
                                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                  : 'bg-slate-500/15 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {status === 'working'
                                ? 'Working (9–18)'
                                : status === 'shoulder'
                                ? 'Extended'
                                : 'Night'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {formatTimezoneLabel(tz)} · {nowInfo.weekdayShort},{' '}
                            {nowInfo.isoDate} ({dayDiff})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-clock text-lg font-bold text-slate-900 sm:text-xl dark:text-cyan-200">
                          {formatTimeFromHm(
                            nowInfo.hours24,
                            nowInfo.minutes,
                            use24Hour
                          )}
                        </span>
                        {hubRows.length > 2 && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedCodes((prev) =>
                                prev.filter((c) => c !== country.code)
                              )
                            }
                            aria-label={`Remove ${country.name}`}
                            className="rounded-lg p-1 text-slate-400 hover:bg-rose-500/15 hover:text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* 24-hour strip centered around scrubbed slot */}
                    <div className="mt-2.5 grid grid-cols-24 gap-0.5">
                      {hourCells.map((cell) => (
                        <button
                          key={cell.idx}
                          type="button"
                          onClick={() =>
                            setOffsetMinutes((o) =>
                              Math.max(-720, Math.min(720, o + (cell.idx - 12) * 60))
                            )
                          }
                          title={`${pad2(cell.hour)}:00`}
                          className={`h-3.5 rounded-[3px] transition ${
                            cell.isCurrentScrub
                              ? 'ring-2 ring-cyan-400 ring-offset-1 ring-offset-slate-950/20 '
                              : ''
                          }${
                            cell.status === 'working'
                              ? 'bg-emerald-500/65 hover:bg-emerald-400'
                              : cell.status === 'shoulder'
                              ? 'bg-amber-500/45 hover:bg-amber-400'
                              : 'bg-slate-400/20 hover:bg-slate-400/40 dark:bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Controls: Add Hub + Copy Invite Times */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-3 dark:border-white/10">
                {selectedCodes.length < 6 ? (
                  <div className="flex items-center gap-2">
                    <Plus className="h-4 w-4 text-cyan-500" />
                    <select
                      id="overlap-add-country"
                      name="overlapAddCountry"
                      aria-label="Add country to overlap radar"
                      value=""
                      onChange={(e) => {
                        const code = e.target.value;
                        if (code) {
                          setSelectedCodes((prev) => [...prev, code]);
                        }
                      }}
                      className="rounded-xl border border-slate-900/12 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <option value="">+ Add country hub...</option>
                      {availableToAdd.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name} ({c.code})
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">
                    Maximum 6 hubs shown
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleCopyTimes}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-cyan-500/25 hover:from-cyan-400 hover:to-indigo-400"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? 'Copied Invite Times' : 'Copy Invite Times'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});
