/**
 * AdminRendezVous.tsx
 * Page Admin — Consultation des rendez-vous (lecture seule)
 * S'intègre parfaitement dans le conteneur parent d'AdminDashboard
 */

import React, { useState, useEffect, useMemo } from 'react';
import { AlertCircle, Calendar, Search } from 'lucide-react';
import type { RendezVous, StatutRdv, Personne, Praticien, Disponibilite } from '../../types';
import { fetchAllRendezVous } from '../../services/adminService';

// Helpers (identiques)
function getPersonne(p: string | Personne | undefined): Personne | null {
  if (typeof p === 'object' && p !== null && '_id' in p) return p as Personne;
  return null;
}
function getPraticien(p: string | Personne | Praticien | undefined): Praticien | null {
  if (typeof p === 'object' && p !== null && '_id' in p) return p as Praticien;
  return null;
}
function getDisponibilite(s: string | Disponibilite | undefined): Disponibilite | null {
  if (typeof s === 'object' && s !== null && 'heureDebut' in s) return s as Disponibilite;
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

// Configuration des statuts
const STATUT_CONFIG: Record<StatutRdv, { label: string; badge: string; dot: string }> = {
  confirmé: {
    label: 'Confirmé',
    badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    dot: 'bg-emerald-400',
  },
  'en attente': {
    label: 'En attente',
    badge: 'bg-amber-50 text-amber-700 border border-amber-200',
    dot: 'bg-amber-400',
  },
  annulé: {
    label: 'Annulé',
    badge: 'bg-red-50 text-red-600 border border-red-200',
    dot: 'bg-red-400',
  },
};

// Squelette de chargement
const SkeletonLoader: React.FC = () => (
  <div className="space-y-3">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="bg-white rounded-xl border border-slate-100 p-4 animate-pulse">
        <div className="flex items-center gap-4">
          <div className="w-8 h-4 bg-slate-100 rounded" />
          <div className="w-32 h-4 bg-slate-100 rounded" />
          <div className="w-24 h-4 bg-slate-100 rounded" />
          <div className="w-24 h-4 bg-slate-100 rounded" />
          <div className="ml-auto w-16 h-5 bg-slate-100 rounded-full" />
        </div>
      </div>
    ))}
  </div>
);

// Modale de détail (inchangée)
const DetailModal: React.FC<{ rdv: RendezVous; onClose: () => void }> = ({ rdv, onClose }) => {
  const praticien = getPraticien(rdv.praticienId);
  const patient = getPersonne(rdv.patientId);
  const slot = getDisponibilite(rdv.slotId);
  const cfg = STATUT_CONFIG[rdv.statut];

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center p-5 border-b">
          <h3 className="text-lg font-semibold text-slate-800">Détail du rendez-vous</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Statut</span>
            <span className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1.5 ${cfg?.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${cfg?.dot}`} />
              {cfg?.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Date</span>
            <span className="text-sm font-medium text-slate-700">{formatDate(rdv.date)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Heure</span>
            <span className="text-sm font-medium text-slate-700">
              {slot ? `${slot.heureDebut} – ${slot.heureFin}` : rdv.heure}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Praticien</span>
            <span className="text-sm font-medium text-slate-700">
              Dr. {praticien?.prenom} {praticien?.nom}
            </span>
          </div>
          {praticien?.specialite && (
            <div className="flex justify-between">
              <span className="text-sm text-slate-500">Spécialité</span>
              <span className="text-sm text-slate-600">{praticien.specialite}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Patient</span>
            <span className="text-sm font-medium text-slate-700">
              {patient?.prenom} {patient?.nom}
            </span>
          </div>
          <div>
            <span className="text-sm text-slate-500">Motif</span>
            <p className="mt-1 text-sm text-slate-700 bg-slate-50 p-2 rounded-lg">{rdv.motif || 'Non spécifié'}</p>
          </div>
        </div>
        <div className="p-5 border-t">
          <button onClick={onClose} className="w-full bg-slate-100 text-slate-700 py-2 rounded-xl hover:bg-slate-200 transition">
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminRendezVous: React.FC = () => {
  const [rdvs, setRdvs] = useState<RendezVous[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<RendezVous | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatut, setFilterStatut] = useState<'tous' | StatutRdv>('tous');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAllRendezVous();
        setRdvs(Array.isArray(data) ? data : []);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!Array.isArray(rdvs)) return [];
    return rdvs.filter((rdv) => {
      const matchStatut = filterStatut === 'tous' || rdv.statut === filterStatut;
      const praticien = getPraticien(rdv.praticienId);
      const patient = getPersonne(rdv.patientId);
      const term = search.toLowerCase();
      const matchSearch = !search ||
        (rdv.motif?.toLowerCase().includes(term)) ||
        (praticien?.nom?.toLowerCase().includes(term)) ||
        (praticien?.prenom?.toLowerCase().includes(term)) ||
        (patient?.nom?.toLowerCase().includes(term)) ||
        (patient?.prenom?.toLowerCase().includes(term));
      return matchStatut && matchSearch;
    });
  }, [rdvs, filterStatut, search]);

  const counts = {
    tous: rdvs.length,
    confirmé: rdvs.filter((r) => r.statut === 'confirmé').length,
    'en attente': rdvs.filter((r) => r.statut === 'en attente').length,
    annulé: rdvs.filter((r) => r.statut === 'annulé').length,
  };

  return (
    // Pas de wrapper bg-white/ombre/bordure supplémentaire – le parent fournit déjà le style.
    // On utilise simplement une div avec les mêmes espacements internes.
    <div>
      {/* En-tête avec filtres */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Consultation des rendez-vous</h1>
          <p className="text-sm text-slate-400">{counts.tous} rendez-vous au total</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'tous', label: 'Tous', color: 'bg-slate-100 text-slate-600' },
            { key: 'confirmé', label: 'Confirmés', color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
            { key: 'en attente', label: 'En attente', color: 'bg-amber-50 text-amber-700 border border-amber-200' },
            { key: 'annulé', label: 'Annulés', color: 'bg-red-50 text-red-600 border border-red-200' },
          ].map(({ key, label, color }) => (
            <button
              key={key}
              onClick={() => setFilterStatut(key as any)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-all ${color} ${
                filterStatut === key ? 'ring-2 ring-offset-1 ring-cyan-300' : ''
              }`}
            >
              {label} ({counts[key as keyof typeof counts]})
            </button>
          ))}
        </div>
      </div>

      {/* Message d'erreur amélioré */}
      {error && (
        <div className="mb-5 bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-700 flex gap-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-medium">Service temporairement indisponible</p>
            <p className="text-sm text-amber-600">Vérifiez que le serveur backend est démarré (port 5000).</p>
          </div>
        </div>
      )}

      {/* Barre de recherche */}
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par praticien, patient ou motif..."
          className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-50"
        />
      </div>

      {/* Tableau ou état vide */}
      {loading ? (
        <SkeletonLoader />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl bg-slate-50">
          <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400">Aucun rendez-vous trouvé</p>
          {search && (
            <button onClick={() => setSearch('')} className="mt-2 text-sm text-cyan-500 hover:text-cyan-600">
              Effacer la recherche
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr className="text-xs font-semibold text-slate-400 uppercase">
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Heure</th>
                <th className="px-4 py-3 text-left">Praticien</th>
                <th className="px-4 py-3 text-left">Patient</th>
                <th className="px-4 py-3 text-left">Motif</th>
                <th className="px-4 py-3 text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((rdv) => {
                const praticien = getPraticien(rdv.praticienId);
                const patient = getPersonne(rdv.patientId);
                const slot = getDisponibilite(rdv.slotId);
                const cfg = STATUT_CONFIG[rdv.statut];
                return (
                  <tr
                    key={rdv._id}
                    onClick={() => setSelected(rdv)}
                    className="hover:bg-cyan-50/30 cursor-pointer transition"
                  >
                    <td className="px-4 py-3 text-sm text-slate-700">{formatDate(rdv.date)}</td>
                    <td className="px-4 py-3 text-sm text-slate-500">
                      {slot ? slot.heureDebut : rdv.heure}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">
                      {praticien ? `Dr. ${praticien.prenom} ${praticien.nom}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {patient ? `${patient.prenom} ${patient.nom}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-400">{rdv.motif || '—'}</td>
                    <td className="px-4 py-3 text-right">
                      {cfg && (
                        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${cfg.badge}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                          {cfg.label}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="border-t px-4 py-3 bg-slate-50 text-xs text-slate-400">
            {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
            {search && ` pour "${search}"`}
            {filterStatut !== 'tous' && ` · filtre : ${filterStatut}`}
          </div>
        </div>
      )}

      {selected && <DetailModal rdv={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default AdminRendezVous;