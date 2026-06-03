/**
 * adminService.ts
 * Tous les appels API pour l'Epic Admin
 */

import type { Personne, RendezVous, AdminStats,StatsPraticien } from '../types'
import API from '../api/axios'

const getToken = (): string => localStorage.getItem('token') ?? ''
const authHeader = () => ({ Authorization: `Bearer ${getToken()}` })

// ── Récupérer token admin de test ──────────────────────
export async function getAdminToken(): Promise<string> {
  let token = localStorage.getItem('token')
  if (!token) {
    try {
      const res = await API.get('/test-patient-token')
      token = res.data.token as string
      localStorage.setItem('token', token)
    } catch (error) {
      console.error('Erreur lors de la récupération du token:', error)
      token = ''
    }
  }
  return token
}

// ── STATS ───────────────────────────────────────────────

// ── STATS GLOBALES (Vue d'ensemble) ─────────────────────

/**
 * GET /api/admin/stats
 * Statistiques globales du cabinet
 * @param periode - Nombre de jours (défaut: 30)
 */
export async function fetchGlobalStats(periode: number = 30): Promise<AdminStats> {
  await getAdminToken()
  const res = await API.get(`/admin/stats?periode=${periode}`, { headers: authHeader() })
  const data = res.data
  
  // Transformer le format de l'API vers le format attendu par AdminStats
  return {
    totalRdv: data.totalRDV,
    confirmes: data.confirmes,
    annules: data.annules,
    enAttente: 0, // À calculer si besoin
    totalPatients: 0, // À ajouter si une API existe
    totalPraticiens: 0, // À remplacer par un appel spécifique
    tauxOccupation: data.tauxOccupation,
    rdvParMois: data.rdvParMois.map((item: { _id: string; total: number }) => ({
      mois: item._id,
      count: item.total
    }))
  }
}

/**
 * GET /api/admin/stats/praticiens
 * Statistiques par praticien
 */
export async function fetchStatsPraticiens(periode: number = 30): Promise<StatsPraticien[]> {
  await getAdminToken()
  const res = await API.get(`/admin/stats/praticiens?periode=${periode}`, { headers: authHeader() })
  return res.data as StatsPraticien[]
}

// ── UTILISATEURS ────────────────────────────────────────

export async function fetchUsers(role: 'patient' | 'praticien'): Promise<Personne[]> {
  await getAdminToken()
  try {
    const res = await API.get(`/admin/users?role=${role}`, { headers: authHeader() })
    return res.data as Personne[]
  } catch {
    if (role === 'praticien') {
      const res = await API.get('/practitioners')
      return res.data as Personne[]
    }
    return []
  }
}

export async function createPraticien(data: Partial<Personne> & { password: string }): Promise<Personne> {
  await getAdminToken()
  const res = await API.post('/admin/users', { ...data, role: 'praticien' }, { headers: authHeader() })
  return res.data as Personne
}

export async function createPatient(data: Partial<Personne> & { password: string }): Promise<Personne> {
  await getAdminToken()
  const res = await API.post('/admin/users', { ...data, role: 'patient' }, { headers: authHeader() })
  return res.data as Personne
}

export async function updateUser(id: string, data: Partial<Personne>): Promise<Personne> {
  await getAdminToken()
  const res = await API.put(`/admin/users/${id}`, data, { headers: authHeader() })
  return res.data as Personne
}

export async function deleteUser(id: string): Promise<{ success: boolean; message: string }> {
  await getAdminToken()
  try {
    const res = await API.delete(`/admin/users/${id}`, { headers: authHeader() })
    return { success: true, message: res.data?.message || 'Utilisateur supprimé avec succès' }
  } catch (error: unknown) {
    let message = 'Erreur lors de la suppression'
    if (error && typeof error === 'object') {
      const err = error as any
      if (err.response?.data?.message) {
        message = err.response.data.message
      } else if (err.message) {
        message = err.message
      }
    }
    // ✅ Au lieu de throw new Error, retourner un objet avec success: false
    return { success: false, message }
  }
}

// ── RENDEZ-VOUS (lecture seule) ─────────────────────────

export async function fetchAllRendezVous(): Promise<RendezVous[]> {
  await getAdminToken()
  const res = await API.get('rendezvous/:id', { headers: authHeader() })
  return res.data as RendezVous[]
}