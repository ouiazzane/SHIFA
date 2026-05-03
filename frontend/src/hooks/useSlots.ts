import { useState, useEffect, useMemo } from 'react';
import type { Disponibilite } from '../types/models';
import { fetchSlots, fetchAvailableDays } from '../services/slotService';

interface UseSlotsReturn {
  slots:   Disponibilite[];
  loading: boolean;
  error:   string | null;
}

interface UseAvailableDaysReturn {
  availableDays: string[];
  loading:       boolean;
  error:         string | null;
}

export function useSlots(
  practitionerId: string,
  date: string | null
): UseSlotsReturn {
  const [rawSlots, setRawSlots] = useState<Disponibilite[]>([]);
  const [loading,  setLoading ] = useState<boolean>(false);
  const [error,    setError   ] = useState<string | null>(null);

  useEffect(() => {
    // ✅ Early return SANS setState — pas de reset synchrone
    if (!practitionerId || !date) return;

    let cancelled = false;

    const load = async (): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchSlots(practitionerId, date);
        if (!cancelled) setRawSlots(data);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => { cancelled = true; };

  }, [practitionerId, date]);

  // ✅ Reset slots sans setState synchrone :
  // si date est null/vide → retourner [] directement via useMemo
  const slots = useMemo<Disponibilite[]>(
    () => (date ? rawSlots : []),
    [date, rawSlots]
  );

  return { slots, loading, error };
}

export function useAvailableDays(
  practitionerId: string,
  month: string
): UseAvailableDaysReturn {
  const [availableDays, setAvailableDays] = useState<string[]>([]);
  const [loading,       setLoading      ] = useState<boolean>(false);
  const [error,         setError        ] = useState<string | null>(null);

  useEffect(() => {
    if (!practitionerId || !month) return;

    let cancelled = false;

    const load = async (): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAvailableDays(practitionerId, month);
        if (!cancelled) setAvailableDays(data);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => { cancelled = true; };

  }, [practitionerId, month]);

  return { availableDays, loading, error };
}