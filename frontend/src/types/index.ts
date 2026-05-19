// frontend/src/types/index.ts
// Tous les types centralisés

// ========== Types de base ==========
export type StatutRdv = 'confirmé' | 'annulé' | 'en attente';
export type StatutDisponibilite = 'libre' | 'réservé' | 'bloqué';
export type UserRole = 'patient' | 'praticien' | 'administrateur';

// ========== Interfaces principales ==========
export interface Personne {
  _id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  password?: string;
  role: UserRole;
}

export interface Patient extends Personne {
  adresse?: string;
  dateNaissance?: string;
}

export interface Praticien extends Personne {
  specialite: string;
  numeroOrdre?: string;
  bio?: string;
  photo?: string;
  anneesExperience?: number;
}

export interface Disponibilite {
  _id: string;
  date: string;
  heureDebut: string;
  heureFin: string;
  praticien: string | Praticien;
  statut: StatutDisponibilite;
}

export interface RendezVous {
  _id: string;
  date: string;
  heure: string;
  motif: string;
  statut: StatutRdv;
  patientId: string | Patient;
  praticienId: string | Praticien;
  slotId: string | Disponibilite;
}

// ========== Types pour les statistiques admin ==========
export interface AdminStats {
  totalRdv: number;
  confirmes: number;
  annules: number;
  enAttente: number;
  totalPatients: number;
  totalPraticiens: number;
  tauxOccupation: number;
  rdvParMois: { mois: string; count: number }[];
}

// ========== Types pour les formulaires ==========
export interface UserFormData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  telephone: string;
  adresse?: string;
  specialite?: string;
  numeroOrdre?: string;
  bio?: string;
  anneesExperience?: number;
}
// Statistiques par praticien
export interface StatsPraticien {
  praticienId: string;
  nom: string;
  prenom: string;
  specialite: string;
  totalRDV: number;
  confirmes: number;
  annules: number;
  tauxOccupation: number;
}