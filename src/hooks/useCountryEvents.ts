import { useEffect, useMemo, useState } from 'react';
import { getGlobalAndAstronomicalEvents } from '../data/globalEvents';
import { fetchCountryHolidays } from '../services/holidayApi';
import type { CalendarEvent, HolidayDataStatus, PersonalEvent } from '../types/calendar';
import {
  findNextUpcomingEvent,
  groupEventsByDate,
  mergeAndSortEvents,
  personalToCalendarEvents,
} from '../utils/eventUtils';

interface UseCountryEventsParams {
  countryCode: string;
  displayYear: number;
  todayIso: string;
  currentYear: number;
  personalEvents: PersonalEvent[];
}

export function useCountryEvents({
  countryCode,
  displayYear,
  todayIso,
  currentYear,
  personalEvents,
}: UseCountryEventsParams) {
  const [countryHolidays, setCountryHolidays] = useState<CalendarEvent[]>([]);
  const [nextYearHolidays, setNextYearHolidays] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [status, setStatus] = useState<HolidayDataStatus>('live');
  const [warning, setWarning] = useState<string | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    const load = async () => {
      const mainRes = await fetchCountryHolidays(countryCode, displayYear);
      if (cancelled) return;
      setCountryHolidays(mainRes.events);
      setStatus(mainRes.status);
      setWarning(mainRes.warning);
      setIsLoading(false);

      // Also prefetch currentYear & currentYear+1 for accurate Next Up countdown across Dec->Jan
      const yearsNeeded = new Set<number>([currentYear, currentYear + 1]);
      yearsNeeded.delete(displayYear);

      const extraResults = await Promise.all(
        Array.from(yearsNeeded).map((y) => fetchCountryHolidays(countryCode, y))
      );
      if (cancelled) return;
      setNextYearHolidays(extraResults.flatMap((r) => r.events));
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [countryCode, displayYear, currentYear]);

  const personalCalEvents = useMemo(
    () =>
      personalToCalendarEvents(
        personalEvents.filter(
          (pe) => !pe.countryCode || pe.countryCode === countryCode
        )
      ),
    [personalEvents, countryCode]
  );

  const displayEvents = useMemo(() => {
    const globalForYear = getGlobalAndAstronomicalEvents(displayYear);
    const personalForYear = personalCalEvents.filter((e) =>
      e.date.startsWith(`${displayYear}-`)
    );
    return mergeAndSortEvents(countryHolidays, globalForYear, personalForYear);
  }, [countryHolidays, displayYear, personalCalEvents]);

  const eventsByDate = useMemo(
    () => groupEventsByDate(displayEvents),
    [displayEvents]
  );

  const nextUpcomingEvent = useMemo(() => {
    const horizonEvents = mergeAndSortEvents(
      [...countryHolidays, ...nextYearHolidays],
      [
        ...getGlobalAndAstronomicalEvents(currentYear),
        ...getGlobalAndAstronomicalEvents(currentYear + 1),
      ],
      personalCalEvents
    );
    return findNextUpcomingEvent(horizonEvents, todayIso);
  }, [countryHolidays, nextYearHolidays, currentYear, personalCalEvents, todayIso]);

  return {
    events: displayEvents,
    eventsByDate,
    nextUpcomingEvent,
    isLoading,
    status,
    warning,
  };
}
