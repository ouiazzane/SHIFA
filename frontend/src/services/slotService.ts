/**
 * slotService.ts
 * Service API — Disponibilités
 */

import type { Disponibilite } from '../types/models';

const BASE_URL: string =
  (import.meta.env as Record<string, string>)['VITE_API_URL']
  ?? 'http://localhost:5000/api';

const getToken = (): string => localStorage.getItem('token') ?? '';

export async function fetchSlots(
  practitionerId: string,
  date: string
): Promise<Disponibilite[]> {
  const params = new URLSearchParams({ practitionerId, date });
  const res = await fetch(`${BASE_URL}/slots?${params}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error(`Erreur ${res.status}`);
  return res.json() as Promise<Disponibilite[]>;
}

export async function fetchAvailableDays(
  practitionerId: string,
  month: string
): Promise<string[]> {
  const params = new URLSearchParams({ practitionerId, month, statut: 'libre' });
  const res = await fetch(`${BASE_URL}/slots/days?${params}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(`Erreur ${res.status}`);
  return res.json() as Promise<string[]>;
}