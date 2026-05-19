/**
 * slotService.ts
 * Service API — Sprint 2
 * Utilise axios (API) au lieu de fetch()
 */
import type { Disponibilite } from '../types/models'
import API from '../api/axios'  // ← importe ton fichier axios

const getToken = (): string => localStorage.getItem('token') ?? ''

// ════════════════════════════════════════
// F2 — CRÉNEAUX
// ════════════════════════════════════════

// GET /api/slots?practitionerId=&date=
export async function fetchSlots(
  practitionerId: string,
  date: string
): Promise<Disponibilite[]> {
  if (!practitionerId || !date) {
    console.warn("❌ Missing params slots");
    return [];
  }

  const res = await API.get('/slots', {
    params: { practitionerId, date },
    headers: { Authorization: `Bearer ${getToken()}` },
  })
  return res.data as Disponibilite[]
}

// Jours disponibles du mois
export async function fetchAvailableDays(
  practitionerId: string,
  month: string
): Promise<string[]> {
  const [year, mon] = month.split('-').map(Number)
  const daysInMonth = new Date(year, mon, 0).getDate()
  const available: string[] = []

  for (let d = 1; d <= daysInMonth; d++) {
    const date = `${month}-${String(d).padStart(2, '0')}`
    try {
      const res = await API.get('/slots', {
        params: { practitionerId, date },
        headers: { Authorization: `Bearer ${getToken()}` },
      })
      const slots: Disponibilite[] = res.data
      if (slots.some(s => s.statut === 'libre')) available.push(date)
    } catch {
      continue
    }
  }
  return available
}

