import { ExternalLink, Info } from 'lucide-react';
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { CalendarControls, type CalendarViewMode } from './components/CalendarControls';
import { CalendarGrid } from './components/CalendarGrid';
import { CountryPicker } from './components/CountryPicker';
import { DayDetailPanel } from './components/DayDetailPanel';
import { EventsFeed } from './components/EventsFeed';
import { AuroraBackground } from './components/fx/AuroraBackground';
import type { GlobeHubMarker } from './components/fx/OrbitalGlobe3D';
import { SpotlightCard } from './components/fx/SpotlightCard';
import { Header } from './components/Header';
import { LiveClockBar } from './components/LiveClockBar';
import { PersonalEventModal } from './components/PersonalEventModal';
import { WorldPulseBar } from './components/WorldPulseBar';
import {
  COUNTRIES,
  detectInitialCountryCode,
  getCountryByCode,
} from './data/countries';
import { useCountryEvents } from './hooks/useCountryEvents';
import { useCountryDateContext } from './hooks/useLiveClock';
import { usePersonalEvents } from './hooks/usePersonalEvents';
import { usePinnedCountries } from './hooks/usePinnedCountries';
import { usePwaInstall } from './hooks/usePwaInstall';
import { useTheme } from './hooks/useTheme';
import { fetchAvailableCountries } from './services/holidayApi';
import type { CalendarEvent, CountryMeta } from './types/calendar';
import { pad2, parseIsoDate } from './utils/dateUtils';
import { syncDocumentSeo } from './utils/seoUtils';

const FullscreenClock = lazy(() =>
  import('./components/FullscreenClock').then((m) => ({
    default: m.FullscreenClock,
  }))
);
const MeetingPlannerModal = lazy(() =>
  import('./components/MeetingPlannerModal').then((m) => ({
    default: m.MeetingPlannerModal,
  }))
);
const YearMatrixView = lazy(() =>
  import('./components/YearMatrixView').then((m) => ({
    default: m.YearMatrixView,
  }))
);

const COUNTRY_STORAGE_KEY = 'daypulse-country-v1';
const TZ_STORAGE_KEY = 'daypulse-timezone-v1';

function readInitialCountryCode(): string {
  try {
    const param = new URLSearchParams(window.location.search).get('country');
    if (param && /^[a-zA-Z]{2}$/.test(param)) {
      return param.toUpperCase();
    }
    const saved = localStorage.getItem(COUNTRY_STORAGE_KEY);
    if (saved) return saved.toUpperCase();
  } catch {
    // ignore
  }
  return detectInitialCountryCode();
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [countries, setCountries] = useState<CountryMeta[]>(COUNTRIES);
  const [selectedCode, setSelectedCode] = useState<string>(readInitialCountryCode);
  const { pinnedCodes, togglePin } = usePinnedCountries();
  const { canInstall, promptInstall } = usePwaInstall();

  const selectedCountry = useMemo(
    () =>
      countries.find((c) => c.code === selectedCode) ??
      getCountryByCode(selectedCode) ??
      COUNTRIES[0],
    [countries, selectedCode]
  );

  const [selectedTimezone, setSelectedTimezone] = useState<string>(() => {
    try {
      const savedTz = localStorage.getItem(TZ_STORAGE_KEY);
      if (savedTz && selectedCountry.timezones.includes(savedTz)) {
        return savedTz;
      }
    } catch {
      // ignore
    }
    return selectedCountry.timezones[0];
  });

  useEffect(() => {
    if (!selectedCountry.timezones.includes(selectedTimezone)) {
      setSelectedTimezone(selectedCountry.timezones[0]);
    }
  }, [selectedCountry, selectedTimezone]);

  useEffect(() => {
    try {
      localStorage.setItem(COUNTRY_STORAGE_KEY, selectedCountry.code);
      localStorage.setItem(TZ_STORAGE_KEY, selectedTimezone);
    } catch {
      // ignore
    }
  }, [selectedCountry.code, selectedTimezone]);

  useEffect(() => {
    fetchAvailableCountries().then(setCountries);
  }, []);

  const dateContext = useCountryDateContext(selectedTimezone);

  const [displayYear, setDisplayYear] = useState<number>(dateContext.year);
  const [displayMonth, setDisplayMonth] = useState<number>(dateContext.month);
  const [monthDirection, setMonthDirection] = useState<number>(1);
  const [selectedDate, setSelectedDate] = useState<string>(dateContext.isoDate);
  const [viewMode, setViewMode] = useState<CalendarViewMode>('month');

  const [isCountryPickerOpen, setIsCountryPickerOpen] = useState(false);
  const [isPersonalModalOpen, setIsPersonalModalOpen] = useState(false);
  const [isFullscreenClockOpen, setIsFullscreenClockOpen] = useState(false);
  const [isMeetingPlannerOpen, setIsMeetingPlannerOpen] = useState(false);

  const { personalEvents, addPersonalEvent, deletePersonalEvent } = usePersonalEvents();

  const {
    events,
    eventsByDate,
    nextUpcomingEvent,
    isLoading,
    status,
    warning,
  } = useCountryEvents({
    countryCode: selectedCountry.code,
    displayYear,
    todayIso: dateContext.isoDate,
    currentYear: dateContext.year,
    personalEvents,
  });

  useEffect(() => {
    syncDocumentSeo(selectedCountry, displayYear, events);
  }, [selectedCountry, displayYear, events]);

  const pinnedHubs = useMemo<GlobeHubMarker[]>(
    () =>
      pinnedCodes
        .map((code) => countries.find((c) => c.code === code))
        .filter((c): c is CountryMeta => Boolean(c))
        .map((c) => ({ code: c.code, name: c.name, coords: c.coords })),
    [pinnedCodes, countries]
  );

  const monthEventSummary = useMemo(() => {
    const prefix = `${displayYear}-${pad2(displayMonth)}-`;
    const inMonth = events.filter((e) => e.date.startsWith(prefix));
    return {
      publicCount: inMonth.filter((e) => e.category === 'public').length,
      totalCount: inMonth.length,
    };
  }, [events, displayYear, displayMonth]);

  const handleSelectCountry = useCallback((country: CountryMeta) => {
    setSelectedCode(country.code);
    setSelectedTimezone(country.timezones[0]);
  }, []);

  const handleOpenCountryPicker = useCallback(() => {
    setIsCountryPickerOpen(true);
  }, []);

  const handleCloseCountryPicker = useCallback(() => {
    setIsCountryPickerOpen(false);
  }, []);

  const handleOpenFullscreen = useCallback(() => {
    setIsFullscreenClockOpen(true);
  }, []);

  const handleCloseFullscreen = useCallback(() => {
    setIsFullscreenClockOpen(false);
  }, []);

  const handleOpenMeetingPlanner = useCallback(() => {
    setIsMeetingPlannerOpen(true);
  }, []);

  const handleCloseMeetingPlanner = useCallback(() => {
    setIsMeetingPlannerOpen(false);
  }, []);

  const handlePrevMonth = useCallback(() => {
    setMonthDirection(-1);
    setDisplayMonth((m) => {
      if (m === 1) {
        setDisplayYear((y) => y - 1);
        return 12;
      }
      return m - 1;
    });
  }, []);

  const handleNextMonth = useCallback(() => {
    setMonthDirection(1);
    setDisplayMonth((m) => {
      if (m === 12) {
        setDisplayYear((y) => y + 1);
        return 1;
      }
      return m + 1;
    });
  }, []);

  const handleJumpToday = useCallback(() => {
    const targetIso = dateContext.isoDate;
    if (
      dateContext.year > displayYear ||
      (dateContext.year === displayYear && dateContext.month > displayMonth)
    ) {
      setMonthDirection(1);
    } else {
      setMonthDirection(-1);
    }
    setDisplayYear(dateContext.year);
    setDisplayMonth(dateContext.month);
    setSelectedDate(targetIso);
    setViewMode('month');
  }, [dateContext.isoDate, dateContext.year, dateContext.month, displayYear, displayMonth]);

  const handleJumpToEvent = useCallback(
    (event: CalendarEvent) => {
      const { year, month } = parseIsoDate(event.date);
      if (year > displayYear || (year === displayYear && month > displayMonth)) {
        setMonthDirection(1);
      } else {
        setMonthDirection(-1);
      }
      setDisplayYear(year);
      setDisplayMonth(month);
      setSelectedDate(event.date);
      setViewMode('month');
    },
    [displayYear, displayMonth]
  );

  const handleSelectDate = useCallback(
    (iso: string) => {
      const { year, month } = parseIsoDate(iso);
      if (year !== displayYear || month !== displayMonth) {
        setMonthDirection(
          year > displayYear || (year === displayYear && month > displayMonth)
            ? 1
            : -1
        );
        setDisplayYear(year);
        setDisplayMonth(month);
      }
      setSelectedDate(iso);
    },
    [displayYear, displayMonth]
  );

  const handleSelectFromMatrix = useCallback(
    (year: number, month: number, isoDate: string) => {
      setMonthDirection(month >= displayMonth ? 1 : -1);
      setDisplayYear(year);
      setDisplayMonth(month);
      setSelectedDate(isoDate);
      setViewMode('month');
    },
    [displayMonth]
  );

  const handleAddReminderForDate = useCallback((date: string) => {
    setSelectedDate(date);
    setIsPersonalModalOpen(true);
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl+K, ArrowLeft/Right, T, F, M)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCountryPickerOpen((open) => !open);
        return;
      }

      if (
        isInput ||
        isCountryPickerOpen ||
        isPersonalModalOpen ||
        isFullscreenClockOpen ||
        isMeetingPlannerOpen
      ) {
        return;
      }

      if (e.key === 'ArrowLeft' && viewMode === 'month') {
        e.preventDefault();
        handlePrevMonth();
      } else if (e.key === 'ArrowRight' && viewMode === 'month') {
        e.preventDefault();
        handleNextMonth();
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        handleJumpToday();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setIsFullscreenClockOpen(true);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setIsMeetingPlannerOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isCountryPickerOpen,
    isPersonalModalOpen,
    isFullscreenClockOpen,
    isMeetingPlannerOpen,
    viewMode,
    handlePrevMonth,
    handleNextMonth,
    handleJumpToday,
  ]);

  const selectedDayEvents = useMemo(
    () => eventsByDate.get(selectedDate) ?? [],
    [eventsByDate, selectedDate]
  );

  return (
    <div className="relative min-h-screen pb-12">
      <AuroraBackground timeOfDay={dateContext.timeOfDay} />

      <Header
        selectedCountry={selectedCountry}
        selectedTimezone={selectedTimezone}
        onSelectTimezone={setSelectedTimezone}
        onOpenCountryPicker={handleOpenCountryPicker}
        onOpenFullscreen={handleOpenFullscreen}
        canInstallPwa={canInstall}
        onInstallPwa={promptInstall}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 pt-6 sm:px-6 lg:px-8">
        {/* Hero 3D Globe, Live Clock, Weather/Moon & Countdown HUD */}
        <LiveClockBar
          country={selectedCountry}
          timezone={selectedTimezone}
          theme={theme}
          nextEvent={nextUpcomingEvent}
          pinnedHubs={pinnedHubs}
          onJumpToEvent={handleJumpToEvent}
          onOpenFullscreen={handleOpenFullscreen}
        />

        {/* World Pulse Quick-Dock & Overlap Radar */}
        <WorldPulseBar
          countries={countries}
          selectedCountry={selectedCountry}
          pinnedCodes={pinnedCodes}
          onTogglePin={togglePin}
          onSelectCountry={handleSelectCountry}
          onOpenMeetingPlanner={handleOpenMeetingPlanner}
        />

        {/* Non-blocking status / offline pill */}
        {warning && (
          <div className="flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-800 dark:text-amber-200">
            <Info className="h-4 w-4 shrink-0" />
            <span>{warning}</span>
          </div>
        )}

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Calendar Column */}
          <div className="lg:col-span-8">
            <SpotlightCard className="p-4 sm:p-6">
              <CalendarControls
                year={displayYear}
                month={displayMonth}
                viewMode={viewMode}
                monthEventSummary={monthEventSummary}
                onChangeViewMode={setViewMode}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                onSelectYear={(y) => {
                  setMonthDirection(y >= displayYear ? 1 : -1);
                  setDisplayYear(y);
                }}
                onJumpToday={handleJumpToday}
                onOpenAddEvent={() => setIsPersonalModalOpen(true)}
              />

              {viewMode === 'month' ? (
                <CalendarGrid
                  year={displayYear}
                  month={displayMonth}
                  direction={monthDirection}
                  weekStart={selectedCountry.weekStart}
                  todayIso={dateContext.isoDate}
                  selectedDate={selectedDate}
                  eventsByDate={eventsByDate}
                  isLoading={isLoading}
                  onSelectDate={handleSelectDate}
                />
              ) : (
                <Suspense
                  fallback={
                    <div className="mt-4 h-72 animate-pulse rounded-2xl bg-slate-900/5 dark:bg-white/5" />
                  }
                >
                  <YearMatrixView
                    year={displayYear}
                    weekStart={selectedCountry.weekStart}
                    todayIso={dateContext.isoDate}
                    eventsByDate={eventsByDate}
                    onSelectMonthDay={handleSelectFromMatrix}
                  />
                </Suspense>
              )}
            </SpotlightCard>
          </div>

          {/* Side Column: Day Detail & Events Feed */}
          <div className="space-y-6 lg:col-span-4">
            <DayDetailPanel
              selectedDate={selectedDate}
              todayIso={dateContext.isoDate}
              country={selectedCountry}
              events={selectedDayEvents}
              onAddReminder={handleAddReminderForDate}
              onDeletePersonalEvent={deletePersonalEvent}
            />

            <EventsFeed
              events={events}
              todayIso={dateContext.isoDate}
              selectedDate={selectedDate}
              displayYear={displayYear}
              countryName={selectedCountry.name}
              isLoading={isLoading}
              onSelectEvent={handleJumpToEvent}
            />
          </div>
        </div>

        {/* Footer metadata & Author credit */}
        <footer className="flex flex-col gap-2 border-t border-slate-900/10 pt-4 text-[11px] text-slate-500 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-400">
          <span>
            Daypulse · Week starts on{' '}
            {selectedCountry.weekStart === 0 ? 'Sunday' : 'Monday'} for{' '}
            {selectedCountry.name} · Feed:{' '}
            {status === 'live'
              ? 'Nager.Date Live'
              : status === 'cache'
              ? 'Cached'
              : status === 'curated'
              ? 'Curated Country Calendar'
              : 'Offline Cache'}
          </span>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="hidden md:inline">
              Shortcuts: ←/→ month · T today · F fullscreen · M overlap · ⌘K country
            </span>
            <span className="inline-flex items-center gap-1">
              <span>Built by</span>
              <a
                href="https://sushenjayasuriya.org.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-cyan-700 transition hover:text-cyan-500 hover:underline dark:text-cyan-300 dark:hover:text-cyan-200"
              >
                <span>Sushen Jayasuriya</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </span>
          </div>
        </footer>
      </main>

      <CountryPicker
        isOpen={isCountryPickerOpen}
        onClose={handleCloseCountryPicker}
        countries={countries}
        selectedCode={selectedCountry.code}
        onSelect={handleSelectCountry}
      />

      <PersonalEventModal
        isOpen={isPersonalModalOpen}
        initialDate={selectedDate}
        countryName={selectedCountry.name}
        onClose={() => setIsPersonalModalOpen(false)}
        onSave={({ date, name, description }) => {
          addPersonalEvent({
            date,
            name,
            description,
            countryCode: selectedCountry.code,
          });
          const { year, month } = parseIsoDate(date);
          setDisplayYear(year);
          setDisplayMonth(month);
          setSelectedDate(date);
        }}
      />

      {isFullscreenClockOpen && (
        <Suspense fallback={null}>
          <FullscreenClock
            isOpen={isFullscreenClockOpen}
            onClose={handleCloseFullscreen}
            country={selectedCountry}
            timezone={selectedTimezone}
            theme={theme}
            onToggleTheme={toggleTheme}
            nextEvent={nextUpcomingEvent}
          />
        </Suspense>
      )}

      {isMeetingPlannerOpen && (
        <Suspense fallback={null}>
          <MeetingPlannerModal
            isOpen={isMeetingPlannerOpen}
            onClose={handleCloseMeetingPlanner}
            countries={countries}
            pinnedCodes={pinnedCodes}
            activeCountry={selectedCountry}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
