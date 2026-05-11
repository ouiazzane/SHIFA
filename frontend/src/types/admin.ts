/**
 * types/admin.ts
 * Basé sur les modèles back :
 * RendezVous : patientId, praticienId, slotId, date, heure, motif, statut
 * Disponibilite : date, heureDebut, heureFin, praticien, statut
 */

export type StatutRdv = 'confirmé' | 'annulé' | 'en attente'

export interface Personne {
  _id:       string
  nom:       string
  prenom:    string
  specialite?: string  // pour praticien
}

export interface Slot {
  _id:        string
  date:       string
  heureDebut: string
  heureFin:   string
  statut:     'libre' | 'réservé' | 'bloqué'
}

export interface RendezVous {
  _id:         string
  date:        string        // ISO string de MongoDB
  heure:       string        // HH:mm
  motif:       string
  statut:      StatutRdv
  patientId:   string | Personne
  praticienId: string | Personne
  slotId:      string | Slot
}
