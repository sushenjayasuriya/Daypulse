import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarPlus,
  Download,
  Globe2,
  ImageDown,
  MapPin,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { memo } from 'react';
import { downloadCountdownCardPng } from '../services/countdownCardExport';
import { downloadEventIcs } from '../services/icsExport';
import type { CalendarEvent, CountryMeta } from '../types/calendar';
import {
  diffCalendarDays,
  formatIsoDateLong,
  formatRelativeDays,
} from '../utils/dateUtils';
import { CATEGORY_META } from '../utils/eventUtils';
import { CelebrateButton } from './fx/CelebrateButton';
import { SpotlightCard } from './fx/SpotlightCard';

interface DayDetailPanelProps {
  selectedDate: string;
  todayIso: string;
  country: CountryMeta;
  events: CalendarEvent[];
  onAddReminder: (date: string) => void;
  onDeletePersonalEvent: (id: string) => void;
}

export const DayDetailPanel = memo(function DayDetailPanel({
  selectedDate,
  todayIso,
  country,
  events,
  onAddReminder,
  onDeletePersonalEvent,
}: DayDetailPanelProps) {
  const diff = diffCalendarDays(todayIso, selectedDate);
  const relLabel = formatRelativeDays(diff);

  return (
    <SpotlightCard className="p-5">
      <div className="flex items-start justify-between gap-3 border-b border-slate-900/10 pb-3.5 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-bold tracking-wide text-cyan-700 uppercase dark:text-cyan-300">
              {relLabel}
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {selectedDate}
            </span>
          </div>
          <h3 className="font-display mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
            {formatIsoDateLong(selectedDate)}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onAddReminder(selectedDate)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/20 active:scale-95 dark:text-rose-300"
        >
          <CalendarPlus className="h-3.5 w-3.5" />
          <span>Add</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDate}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-4 space-y-3"
        >
          {events.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-900/15 bg-slate-900/[0.02] px-4 py-6 text-center dark:border-white/15 dark:bg-white/[0.02]">
              <Sparkles className="mx-auto mb-2 h-5 w-5 text-slate-400" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                No holidays or special events scheduled
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Tap Add to save a personal reminder for this day.
              </p>
            </div>
          ) : (
            events.map((ev) => {
              const meta = CATEGORY_META[ev.category];
              return (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-slate-900/10 bg-slate-900/[0.025] p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        {ev.isNationwide ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            <Globe2 className="h-3 w-3" />
                            Nationwide
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-300">
                            <MapPin className="h-3 w-3" />
                            {ev.counties && ev.counties.length > 0
                              ? `${ev.counties.slice(0, 3).join(', ')}${
                                  ev.counties.length > 3 ? ` +${ev.counties.length - 3}` : ''
                                }`
                              : 'Regional'}
                          </span>
                        )}
                      </div>

                      <h4 className="font-display mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                        {ev.name}
                      </h4>
                      {ev.localName && (
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {ev.localName}
                        </p>
                      )}
                      {ev.description && (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {ev.description}
                        </p>
                      )}
                    </div>

                    {ev.source === 'personal' && (
                      <button
                        type="button"
                        onClick={() => onDeletePersonalEvent(ev.id)}
                        aria-label={`Delete ${ev.name}`}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(ev, country.name)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-600 active:scale-95 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-cyan-300"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>.ics</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => downloadCountdownCardPng(ev, country, todayIso)}
                      data-testid="detail-share-card-btn"
                      title="Download shareable PNG countdown card"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-600 active:scale-95 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-cyan-300"
                    >
                      <ImageDown className="h-3.5 w-3.5" />
                      <span>Card</span>
                    </button>

                    <CelebrateButton category={ev.category} label="Celebrate" compact />
                  </div>
                </div>
              );
            })
          )}
        </motion.div>
      </AnimatePresence>
    </SpotlightCard>
  );
});
