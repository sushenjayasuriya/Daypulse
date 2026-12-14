import { useCallback, useEffect, useState } from 'react';
import type { PersonalEvent } from '../types/calendar';

const STORAGE_KEY = 'daypulse-personal-events-v1';

export function usePersonalEvents() {
  const [personalEvents, setPersonalEvents] = useState<PersonalEvent[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(personalEvents));
    } catch {
      // ignore
    }
  }, [personalEvents]);

  const addPersonalEvent = useCallback(
    (input: Omit<PersonalEvent, 'id'>) => {
      const created: PersonalEvent = {
        ...input,
        id: `personal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      };
      setPersonalEvents((prev) => [...prev, created]);
      return created;
    },
    []
  );

  const deletePersonalEvent = useCallback((id: string) => {
    setPersonalEvents((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    personalEvents,
    addPersonalEvent,
    deletePersonalEvent,
  };
}
