/**
 * adminService.ts
 * Appels API pour la page admin Rendez-vous
 *
 * ⚠️ Note backend :
 * consulterMesRendezVous() fait RendezVous.find() SANS filtre
 * → retourne TOUS les RDV → parfait pour l'admin
 *
 * Routes disponibles :
 * GET    /api/rendezvous/my   → tous les RDV (admin utilise celle-ci)
 * GET    /api/rendezvous/:id  → détail un RDV
 * PUT    /api/rendezvous/:id  → modifier motif / créneau
 * DELETE /api/rendezvous/:id  → annuler RDV (libère le slot)
 */

import type { RendezVous } from '../types/admin'
import API from './../api/axios'

const getToken = (): string => localStorage.getItem('token') ?? ''
const authHeader = () => ({ Authorization: `Bearer ${getToken()}` })

// GET /api/rendezvous/my — tous les RDV pour l'admin
export async function fetchAllRendezVous(): Promise<RendezVous[]> {
  const res = await API.get('/rendezvous/my', {
    headers: authHeader(),
  })
  return res.data as RendezVous[]
}

// GET /api/rendezvous/:id — détail d'un RDV
export async function fetchRendezVousById(id: string): Promise<RendezVous> {
  const res = await API.get(`/api/rendezvous/${id}`, {
    headers: authHeader(),
  })
  return res.data as RendezVous
}

// DELETE /api/rendezvous/:id — annuler RDV (libère slot automatiquement)
export async function annulerRendezVous(id: string): Promise<void> {
  await API.delete(`/api/rendezvous/${id}`, {
    headers: authHeader(),
  })
}
