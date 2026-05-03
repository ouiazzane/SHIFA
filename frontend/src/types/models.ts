/**
 * models.ts
 * Types TypeScript basés exactement sur le diagramme de classe technique
 */

// ── Disponibilite (diagramme de classe) ──
export type StatutDisponibilite = 'libre' | 'réservé' | 'bloqué';

export interface Disponibilite {
  idDisponibilite: number;
  date:            string;   // YYYY-MM-DD  (Date dans le DC)
  heureDebut:      string;   // HH:mm       (Time dans le DC)
  heureFin:        string;   // HH:mm       (Time dans le DC)
  statut:          StatutDisponibilite;
}

// ── Personne (abstract) ──
export interface Personne {
  id:        number;
  nom:       string;
  prenom:    string;
  telephone: string;
  email:     string;
  password?: string;
  role:      'patient' | 'praticien' | 'administrateur';
}

// ── Patient extends Personne ──
export interface Patient extends Personne {
  adresse: string;
}

// ── Praticien extends Personne ──
export interface Praticien extends Personne {
  specialite:   string;
  numeroOrdre?: string;
  bio?:         string;
  photo?:       string;
}

// ── RendezVous ──
export type StatutRendezVous = 'confirmé' | 'annulé' | 'en_attente';

export interface RendezVous {
  idRendezVous: number;
  date:         string;   // YYYY-MM-DD
  heure:        string;   // HH:mm
  motif:        string;
  statut:       StatutRendezVous;
}
