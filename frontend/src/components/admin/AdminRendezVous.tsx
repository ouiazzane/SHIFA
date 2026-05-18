/**
 * AdminRendezVous.tsx
 * Page Admin — Consultation des Rendez-vous (lecture seule)
 * L'admin peut uniquement consulter les rendez-vous, ni modifier ni supprimer
 */

import React, { useState, useEffect, useMemo } from 'react';
import type { RendezVous, StatutRdv, Personne, Praticien, Disponibilite } from '../../types';
import { fetchAllRendezVous } from '../../services/adminService';

// Helpers
function getPersonne(p: string | Personne | undefined): Personne | null {
  if (typeof p === 'object' && p !== null && '_id' in p) {
    return p as Personne;
  }
  return null;
}

function getPraticien(p: string | Personne | Praticien | undefined): Praticien | null {
  if (typeof p === 'object' && p !== null && '_id' in p) {
    return p as Praticien;
  }
  return null;
}

function getDisponibilite(s: string | Disponibilite | undefined): Disponibilite | null {
  if (typeof s === 'object' && s !== null && 'heureDebut' in s) {
    return s as Disponibilite;
  }
  return null;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

// Config statuts
const STATUT_CONFIG: Record<StatutRdv, { label: string; badge: string; dot: string }> = {
  'confirmé': {
    label: 'Confirmé',
    badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    dot: 'bg-emerald-400'
  },
  'en attente': {
    label: 'En attente',
    badge: 'bg-amber-50 text-amber-700 border border-amber-200',
    dot: 'bg-amber-400'
  },
  'annulé': {
    label: 'Annulé',
    badge: 'bg-red-50 text-red-600 border border-red-200',
    dot: 'bg-red-400'
  },
};

// Skeleton
const Skeleton: React.FC = () => (
  <div className="flex flex-col gap-2">
    {[1, 2, 3, 4, 5].map(i => (
      <div key={i} className="bg-white rounded-xl border border-slate-100 p-4 flex gap-4 animate-pulse">
        <div className="w-8 h-4 bg-slate-100 rounded" />
        <div className="w-32 h-4 bg-slate-100 rounded" />
        <div className="w-24 h-4 bg-slate-100 rounded" />
        <div className="w-24 h-4 bg-slate-100 rounded" />
        <div className="ml-auto w-16 h-5 bg-slate-100 rounded-full" />
      </div>
    ))}
  </div>
);

// Modal détails (lecture seule, pas de bouton annuler)
interface ModalProps {
  rdv: RendezVous;
  onClose: () => void;
}

const DetailModal: React.FC<ModalProps> = ({ rdv, onClose }) => {
  const praticien = getPraticien(rdv.praticienId);
  const patient = getPersonne(rdv.patientId);
  const disponibilite = getDisponibilite(rdv.slotId);
  const cfg = STATUT_CONFIG[rdv.statut];

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-800">Détail du rendez-vous</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 text-lg leading-none">
            ✕
          </button>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">Statut</span>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5 ${cfg?.badge || 'bg-gray-100 text-gray-600'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${cfg?.dot || 'bg-gray-400'}`} />
              {cfg?.label || rdv.statut}
            </span>
          </div>

          <div className="h-px bg-slate-100" />

          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Date</span>
            <span className="font-medium text-slate-700">{formatDate(rdv.date)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Heure</span>
            <span className="font-medium text-slate-700">
              {disponibilite ? `${disponibilite.heureDebut} – ${disponibilite.heureFin}` : rdv.heure || '—'}
            </span>
          </div>

          <div className="h-px bg-slate-100" />

          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Praticien</span>
            <span className="font-medium text-slate-700">
              {praticien ? `Dr. ${praticien.prenom} ${praticien.nom}` : '—'}
            </span>
          </div>
          {praticien?.specialite && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Spécialité</span>
              <span className="text-slate-600">{praticien.specialite}</span>
            </div>
          )}

          <div className="h-px bg-slate-100" />

          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Patient</span>
            <span className="font-medium text-slate-700">
              {patient ? `${patient.prenom} ${patient.nom}` : '—'}
            </span>
          </div>

          <div className="h-px bg-slate-100" />

          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">Motif</span>
            <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
              {rdv.motif || 'Non spécifié'}
            </p>
          </div>
        </div>

        <div className="flex gap-3 p-5 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 text-sm font-medium text-slate-600 bg-slate-100 py-2.5 rounded-xl hover:bg-slate-200 transition-all"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

// Composant principal
type FilterStatut = 'tous' | StatutRdv;

const AdminRendezVous: React.FC = () => {
  const [rdvs, setRdvs] = useState<RendezVous[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<RendezVous | null>(null);
  const [search, setSearch] = useState<string>('');
  const [filterStatut, setFilterStatut] = useState<FilterStatut>('tous');

  useEffect(() => {
    const load = async (): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAllRendezVous();
        setRdvs(Array.isArray(data) ? data : []);
      } catch (err) {
        setError((err as Error).message);
        setRdvs([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!Array.isArray(rdvs)) return [];
    
    return rdvs.filter(rdv => {
      const matchStatut = filterStatut === 'tous' || rdv.statut === filterStatut;
      const praticien = getPraticien(rdv.praticienId);
      const patient = getPersonne(rdv.patientId);
      const searchLower = search.toLowerCase();
      const matchSearch = !search ||
        (rdv.motif && rdv.motif.toLowerCase().includes(searchLower)) ||
        (praticien?.nom && praticien.nom.toLowerCase().includes(searchLower)) ||
        (praticien?.prenom && praticien.prenom.toLowerCase().includes(searchLower)) ||
        (patient?.nom && patient.nom.toLowerCase().includes(searchLower)) ||
        (patient?.prenom && patient.prenom.toLowerCase().includes(searchLower));
      return matchStatut && matchSearch;
    });
  }, [rdvs, filterStatut, search]);

  const counts = useMemo(() => {
    const rdvArray = Array.isArray(rdvs) ? rdvs : [];
    return {
      tous: rdvArray.length,
      confirmé: rdvArray.filter(r => r.statut === 'confirmé').length,
      'en attente': rdvArray.filter(r => r.statut === 'en attente').length,
      annulé: rdvArray.filter(r => r.statut === 'annulé').length,
    };
  }, [rdvs]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Consultation des rendez-vous</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {counts.tous} rendez-vous au total
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {[
            { key: 'tous', label: 'Tous', color: 'bg-slate-100 text-slate-600' },
            { key: 'confirmé', label: 'Confirmés', color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
            { key: 'en attente', label: 'En attente', color: 'bg-amber-50 text-amber-700 border border-amber-200' },
            { key: 'annulé', label: 'Annulés', color: 'bg-red-50 text-red-600 border border-red-200' },
          ].map(({ key, label, color }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilterStatut(key as FilterStatut)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-all ${color} ${filterStatut === key ? 'ring-2 ring-offset-1 ring-blue-300' : ''}`}
            >
              {label} ({counts[key as keyof typeof counts] ?? 0})
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-sm text-red-600">
          ⚠️ {error}
        </div>
      )}

      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher par praticien, patient ou motif..."
          className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-50 text-slate-700 placeholder-slate-300"
        />
      </div>

      {loading ? (
        <Skeleton />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <div className="text-5xl mb-3">📋</div>
          <p className="text-sm text-slate-400">Aucun rendez-vous trouvé</p>
          {search && (
            <button onClick={() => setSearch('')} className="mt-3 text-xs text-blue-500 hover:text-blue-600">
              Effacer la recherche
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
          <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
            <div className="col-span-2">Date</div>
            <div className="col-span-1">Heure</div>
            <div className="col-span-3">Praticien</div>
            <div className="col-span-3">Patient</div>
            <div className="col-span-2">Motif</div>
            <div className="col-span-1 text-right">Statut</div>
          </div>

          <div className="divide-y divide-slate-50">
            {filtered.map(rdv => {
              const praticien = getPraticien(rdv.praticienId);
              const patient = getPersonne(rdv.patientId);
              const disponibilite = getDisponibilite(rdv.slotId);
              const cfg = STATUT_CONFIG[rdv.statut];

              return (
                <button
                  key={rdv._id}
                  type="button"
                  onClick={() => setSelected(rdv)}
                  className="w-full grid grid-cols-12 gap-3 px-4 py-3.5 text-left hover:bg-blue-50 transition-all duration-150 group cursor-pointer"
                >
                  <div className="col-span-2 text-xs font-medium text-slate-700 truncate">
                    {formatDate(rdv.date)}
                  </div>
                  <div className="col-span-1 text-xs text-slate-500">
                    {disponibilite ? `${disponibilite.heureDebut}` : rdv.heure || '—'}
                  </div>
                  <div className="col-span-3 text-xs text-slate-700 truncate">
                    {praticien ? `Dr. ${praticien.prenom} ${praticien.nom}` : <span className="text-slate-300">—</span>}
                  </div>
                  <div className="col-span-3 text-xs text-slate-600 truncate">
                    {patient ? `${patient.prenom} ${patient.nom}` : <span className="text-slate-300">—</span>}
                  </div>
                  <div className="col-span-2 text-xs text-slate-400 truncate">
                    {rdv.motif || '—'}
                  </div>
                  <div className="col-span-1 flex justify-end">
                    {cfg ? (
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${cfg.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        {cfg.label}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">{rdv.statut}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="px-4 py-3 border-t border-slate-100 bg-slate-50">
            <p className="text-xs text-slate-400">
              {filtered.length} résultat{filtered.length !== 1 ? 's' : ''}
              {search && ` pour "${search}"`}
              {filterStatut !== 'tous' && ` · filtre : ${filterStatut}`}
            </p>
          </div>
        </div>
      )}

      {selected && (
        <DetailModal
          rdv={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
};

export default AdminRendezVous;