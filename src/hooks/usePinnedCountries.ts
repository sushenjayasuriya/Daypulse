import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_WORLD_PULSE_CODES } from '../data/countries';

const PINNED_STORAGE_KEY = 'daypulse-pinned-v1';

export function usePinnedCountries() {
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

  useEffect(() => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedCodes));
    } catch {
      // ignore
    }
  }, [pinnedCodes]);

  const togglePin = useCallback((code: string) => {
    const upper = code.toUpperCase();
    setPinnedCodes((prev) => {
      if (prev.includes(upper)) {
        return prev.length > 1 ? prev.filter((c) => c !== upper) : prev;
      }
      return [upper, ...prev].slice(0, 8);
    });
  }, []);

  return { pinnedCodes, togglePin };
}
