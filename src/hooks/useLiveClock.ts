import { useEffect, useState } from 'react';
import type { CountryNow, TimeOfDay } from '../types/calendar';
import { getCountryNow } from '../utils/dateUtils';

export function useLiveClock(timeZone: string): CountryNow {
  const [now, setNow] = useState<CountryNow>(() => getCountryNow(timeZone));

  useEffect(() => {
    setNow(getCountryNow(timeZone));

    let intervalId: number | undefined;
    const msUntilNextSecond = 1000 - (Date.now() % 1000) + 10;

    const timeoutId = window.setTimeout(() => {
      setNow(getCountryNow(timeZone));
      intervalId = window.setInterval(() => {
        setNow(getCountryNow(timeZone));
      }, 1000);
    }, msUntilNextSecond);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [timeZone]);

  return now;
}

export interface CountryDateContext {
  isoDate: string;
  year: number;
  month: number;
  timeOfDay: TimeOfDay;
}

function readDateContext(timeZone: string): CountryDateContext {
  const n = getCountryNow(timeZone);
  return {
    isoDate: n.isoDate,
    year: n.year,
    month: n.month,
    timeOfDay: n.timeOfDay,
  };
}

/**
 * Lightweight date context for App-level state: only updates when the
 * country's local calendar date or time-of-day period actually changes.
 */
export function useCountryDateContext(timeZone: string): CountryDateContext {
  const [ctx, setCtx] = useState<CountryDateContext>(() => readDateContext(timeZone));

  useEffect(() => {
    const updateIfChanged = () => {
      const next = readDateContext(timeZone);
      setCtx((prev) =>
        prev.isoDate === next.isoDate && prev.timeOfDay === next.timeOfDay
          ? prev
          : next
      );
    };

    updateIfChanged();
    const intervalId = window.setInterval(updateIfChanged, 30000);
    return () => window.clearInterval(intervalId);
  }, [timeZone]);

  return ctx;
}
