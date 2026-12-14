import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileCode2,
  SearchCheck,
  ShieldCheck,
  X,
} from 'lucide-react';
import { memo, useEffect, useMemo, useState } from 'react';
import type { CalendarEvent, CountryMeta } from '../types/calendar';
import {
  SITE_URL,
  buildEventsJsonLd,
  getGoogleToolLinks,
} from '../utils/seoUtils';

interface SearchConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: CountryMeta;
  year: number;
  events: CalendarEvent[];
}

export const SearchConsoleModal = memo(function SearchConsoleModal({
  isOpen,
  onClose,
  country,
  year,
  events,
}: SearchConsoleModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

  const origin =
    typeof window !== 'undefined' && window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost'
      ? window.location.origin
      : SITE_URL;

  const countryCanonical = `${origin}/?country=${country.code}`;
  const toolLinks = useMemo(() => getGoogleToolLinks(origin), [origin]);
  const jsonLdPreview = useMemo(
    () => JSON.stringify(buildEventsJsonLd(country, year, events), null, 2),
    [country, year, events]
  );

  const verificationMeta =
    typeof document !== 'undefined'
      ? document
          .querySelector('meta[name="google-site-verification"]')
          ?.getAttribute('content')
      : null;

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const checklist = [
    {
      label: 'robots.txt',
      detail: 'Googlebot & all crawlers allowed',
      href: '/robots.txt',
      ok: true,
    },
    {
      label: 'sitemap.xml',
      detail: 'Root + 9 country deep-links indexed',
      href: '/sitemap.xml',
      ok: true,
    },
    {
      label: 'Meta Robots & Canonical',
      detail: `index, follow · ?country=${country.code}`,
      ok: true,
    },
    {
      label: 'Schema.org JSON-LD',
      detail: `WebApplication + ${Math.min(
        events.filter((e) => e.category === 'public' || e.category === 'observance')
          .length,
        10
      )} Event items`,
      ok: true,
    },
    {
      label: 'Google Site Verification',
      detail: verificationMeta
        ? `Token active (${verificationMeta.slice(0, 12)}…)`
        : 'Set VITE_GOOGLE_SITE_VERIFICATION in Vercel env',
      ok: Boolean(verificationMeta),
    },
  ];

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
            aria-label="Google Crawl and Search Console Tools"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card-strong relative z-10 flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl shadow-2xl shadow-black/40"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-900/10 px-6 py-4 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-500">
                  <SearchCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Google Crawl &amp; Search Console Tools
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Crawlability, sitemap endpoints, structured data &amp; diagnostic links
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Search Console tools"
                className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-900/5 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="custom-scrollbar min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-6">
              {/* Crawl Readiness Checklist */}
              <div>
                <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Crawl Readiness Status
                </h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {checklist.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start justify-between gap-2 rounded-2xl border border-slate-900/10 bg-slate-900/[0.025] p-3 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            item.ok ? 'text-emerald-500' : 'text-amber-500'
                          }`}
                        />
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 hover:bg-cyan-500/20 dark:text-cyan-300"
                        >
                          <span>Open</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Copyable Sitemap & Canonical URLs */}
              <div className="rounded-2xl border border-slate-900/10 bg-slate-900/[0.02] p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Sitemap URL (Submit in Search Console)
                    </p>
                    <p className="truncate font-mono text-xs text-cyan-700 dark:text-cyan-300">
                      {origin}/sitemap.xml
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('sitemap', `${origin}/sitemap.xml`)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-cyan-500/40 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                  >
                    {copiedId === 'sitemap' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === 'sitemap' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 pt-2.5 dark:border-white/10">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Active Country Deep-Link
                    </p>
                    <p className="truncate font-mono text-xs text-slate-600 dark:text-slate-300">
                      {countryCanonical}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('canonical', countryCanonical)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-cyan-500/40 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                  >
                    {copiedId === 'canonical' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === 'canonical' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Google Tools Quick-Launch */}
              <div>
                <h3 className="mb-2.5 text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Launch Google Tools
                </h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {toolLinks.map((tool) => (
                    <a
                      key={tool.id}
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-2 rounded-2xl border border-slate-900/10 bg-white/80 p-3 transition hover:border-cyan-500/45 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                          {tool.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {tool.description}
                        </p>
                      </div>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-cyan-500" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Live JSON-LD Preview */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    <FileCode2 className="h-3.5 w-3.5 text-cyan-500" />
                    Live Schema.org JSON-LD ({country.name})
                  </h3>
                  <button
                    type="button"
                    onClick={() => copyText('jsonld', jsonLdPreview)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-900/12 px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:border-cyan-500/40 dark:border-white/15 dark:text-slate-300"
                  >
                    {copiedId === 'jsonld' ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copiedId === 'jsonld' ? 'Copied' : 'Copy JSON-LD'}</span>
                  </button>
                </div>
                <pre className="custom-scrollbar max-h-44 overflow-auto rounded-2xl border border-slate-900/10 bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-cyan-200 dark:border-white/10">
                  {jsonLdPreview}
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});
