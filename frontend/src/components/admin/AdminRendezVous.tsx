/**
 * AdminRendezVous.tsx
 * Page Admin — Gestion des Rendez-vous
 * API : GET /api/rendezvous/my (retourne tous les RDV sans filtre)
 * Design : Tailwind — charte pédiatrie bleu/blanc
 */
 
import React, { useState, useEffect, useMemo } from 'react'
import type { RendezVous, StatutRdv, Personne, Slot } from '../../types/admin'
import { fetchAllRendezVous, annulerRendezVous } from '../../services/adminService'
 
// ── Helpers ──────────────────────────────────────────────
 
function getPersonne(p: string | Personne | undefined): Personne | null {
  return typeof p === 'object' && p !== null ? p : null
}
 
function getSlot(s: string | Slot | undefined): Slot | null {
  return typeof s === 'object' && s !== null ? s : null
}
 
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('fr-FR', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  })
}
 
// ── Config statuts ────────────────────────────────────────
 
const STATUT_CONFIG: Record<StatutRdv, { label: string; badge: string; dot: string }> = {
  'confirmé':   { label: 'Confirmé',   badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200', dot: 'bg-emerald-400' },
  'en attente': { label: 'En attente', badge: 'bg-amber-50 text-amber-700 border border-amber-200',       dot: 'bg-amber-400'   },
  'annulé':     { label: 'Annulé',     badge: 'bg-red-50 text-red-600 border border-red-200',             dot: 'bg-red-400'     },
}
 
// ── Skeleton ─────────────────────────────────────────────
 
const Skeleton: React.FC = () => (
  <div className="flex flex-col gap-2">
    {[1,2,3,4,5].map(i => (
      <div key={i} className="bg-white rounded-xl border border-slate-100 p-4 flex gap-4 animate-pulse">
        <div className="w-8 h-4 bg-slate-100 rounded" />
        <div className="w-32 h-4 bg-slate-100 rounded" />
        <div className="w-24 h-4 bg-slate-100 rounded" />
        <div className="w-24 h-4 bg-slate-100 rounded" />
        <div className="ml-auto w-16 h-5 bg-slate-100 rounded-full" />
      </div>
    ))}
  </div>
)
 
// ── Modale détail ─────────────────────────────────────────
 
interface ModalProps {
  rdv:      RendezVous
  onClose:  () => void
  onAnnuler:(id: string) => void
  loading:  boolean
}
 
const DetailModal: React.FC<ModalProps> = ({ rdv, onClose, onAnnuler, loading }) => {
  const praticien = getPersonne(rdv.praticienId)
  const patient   = getPersonne(rdv.patientId)
  const slot      = getSlot(rdv.slotId)
  const cfg       = STATUT_CONFIG[rdv.statut]
 
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl w-full max-w-md">
 
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-800">Détail du rendez-vous</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 text-lg leading-none">✕</button>
        </div>
 
        {/* Contenu */}
        <div className="p-5 space-y-3">
 
          {/* Statut */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">Statut</span>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5 ${cfg.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
              {cfg.label}
            </span>
          </div>
 
          <div className="h-px bg-slate-100" />
 
          {/* Date & Heure */}
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Date</span>
            <span className="font-medium text-slate-700">{formatDate(rdv.date)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Heure</span>
            <span className="font-medium text-slate-700">
              {slot ? `${slot.heureDebut} – ${slot.heureFin}` : rdv.heure}
            </span>
          </div>
 
          <div className="h-px bg-slate-100" />
 
          {/* Praticien */}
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
 
          {/* Patient */}
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Patient</span>
            <span className="font-medium text-slate-700">
              {patient ? `${patient.prenom} ${patient.nom}` : '—'}
            </span>
          </div>
 
          <div className="h-px bg-slate-100" />
 
          {/* Motif */}
          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">Motif</span>
            <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
              {rdv.motif}
            </p>
          </div>
 
          {/* ID technique */}
          <div className="flex justify-between text-xs">
            <span className="text-slate-300">ID</span>
            <span className="text-slate-300 font-mono">{rdv._id}</span>
          </div>
        </div>
 
        {/* Actions */}
        <div className="flex gap-3 p-5 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 text-sm font-medium text-slate-600 bg-slate-100 py-2.5 rounded-xl hover:bg-slate-200 transition-all"
          >
            Fermer
          </button>
          {rdv.statut !== 'annulé' && (
            <button
              type="button"
              onClick={() => onAnnuler(rdv._id)}
              disabled={loading}
              className="flex-1 text-sm font-medium text-red-600 bg-red-50 border border-red-100 py-2.5 rounded-xl hover:bg-red-100 transition-all disabled:opacity-50"
            >
              {loading ? 'Annulation...' : 'Annuler le RDV'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
 
// ── Composant principal ───────────────────────────────────
 
type FilterStatut = 'tous' | StatutRdv
 
const AdminRendezVous: React.FC = () => {
  const [rdvs,        setRdvs       ] = useState<RendezVous[]>([])
  const [loading,     setLoading    ] = useState<boolean>(true)
  const [error,       setError      ] = useState<string | null>(null)
  const [selected,    setSelected   ] = useState<RendezVous | null>(null)
  const [cancelLoading, setCancelLoading] = useState<boolean>(false)
  const [search,      setSearch     ] = useState<string>('')
  const [filterStatut, setFilterStatut] = useState<FilterStatut>('tous')
  const [successMsg,  setSuccessMsg ] = useState<string | null>(null)
 
  // ── Fetch tous les RDV ──────────────────────────────────
  useEffect(() => {
    const load = async (): Promise<void> => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchAllRendezVous()
        setRdvs(data)
      } catch (err) {
        setError((err as Error).message)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [])
 
  // ── Filtrage + recherche ────────────────────────────────
  const filtered = useMemo(() => {
    return rdvs.filter(rdv => {
      const matchStatut = filterStatut === 'tous' || rdv.statut === filterStatut
      const praticien   = getPersonne(rdv.praticienId)
      const patient     = getPersonne(rdv.patientId)
      const searchLower = search.toLowerCase()
      const matchSearch = !search
        || rdv.motif.toLowerCase().includes(searchLower)
        || praticien?.nom.toLowerCase().includes(searchLower)
        || praticien?.prenom.toLowerCase().includes(searchLower)
        || patient?.nom.toLowerCase().includes(searchLower)
        || patient?.prenom.toLowerCase().includes(searchLower)
      return matchStatut && matchSearch
    })
  }, [rdvs, filterStatut, search])
 
  // ── Compteurs par statut ────────────────────────────────
  const counts = useMemo(() => ({
    tous:        rdvs.length,
    confirmé:    rdvs.filter(r => r.statut === 'confirmé').length,
    'en attente':rdvs.filter(r => r.statut === 'en attente').length,
    annulé:      rdvs.filter(r => r.statut === 'annulé').length,
  }), [rdvs])
 
  // ── Annulation ──────────────────────────────────────────
  const handleAnnuler = async (id: string): Promise<void> => {
    setCancelLoading(true)
    try {
      await annulerRendezVous(id)
      setRdvs(prev =>
        prev.map(r => r._id === id ? { ...r, statut: 'annulé' } : r)
      )
      setSelected(null)
      setSuccessMsg('Rendez-vous annulé avec succès — le créneau a été libéré.')
      setTimeout(() => setSuccessMsg(null), 4000)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setCancelLoading(false)
    }
  }
 
  // ── Render ──────────────────────────────────────────────
  return (
    <div className="p-6 max-w-6xl mx-auto">
 
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Rendez-vous</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {rdvs.length} rendez-vous au total
          </p>
        </div>
        {/* Compteurs statuts */}
        <div className="flex gap-2 flex-wrap">
          {[
            { key: 'tous',         label: 'Tous',        color: 'bg-slate-100 text-slate-600' },
            { key: 'confirmé',     label: 'Confirmés',   color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
            { key: 'en attente',   label: 'En attente',  color: 'bg-amber-50 text-amber-700 border border-amber-200' },
            { key: 'annulé',       label: 'Annulés',     color: 'bg-red-50 text-red-600 border border-red-200' },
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
 
      {/* Message succès */}
      {successMsg && (
        <div className="mb-4 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-700 flex items-center gap-2">
          <span>✅</span> {successMsg}
        </div>
      )}
 
      {/* Recherche */}
      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher par praticien, patient ou motif..."
          className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-50 text-slate-700 placeholder-slate-300"
        />
      </div>
 
      {/* Erreur */}
      {error && (
        <div className="mb-4 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-sm text-red-600">
          ⚠️ {error}
        </div>
      )}
 
      {/* Tableau */}
      {loading ? (
        <Skeleton />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <div className="text-4xl mb-3">📋</div>
          <p className="text-sm">Aucun rendez-vous trouvé</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
 
          {/* En-têtes tableau */}
          <div className="grid grid-cols-6 gap-4 px-4 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
            <div>Date</div>
            <div>Heure</div>
            <div>Praticien</div>
            <div>Patient</div>
            <div>Motif</div>
            <div className="text-right">Statut</div>
          </div>
 
          {/* Lignes */}
          <div className="divide-y divide-slate-50">
            {filtered.map(rdv => {
              const praticien = getPersonne(rdv.praticienId)
              const patient   = getPersonne(rdv.patientId)
              const slot      = getSlot(rdv.slotId)
              const cfg       = STATUT_CONFIG[rdv.statut]
 
              return (
                <button
                  key={rdv._id}
                  type="button"
                  onClick={() => setSelected(rdv)}
                  className="w-full grid grid-cols-6 gap-4 px-4 py-3.5 text-left hover:bg-blue-50 transition-all duration-150 group"
                >
                  {/* Date */}
                  <div className="text-xs font-medium text-slate-700 truncate">
                    {formatDate(rdv.date)}
                  </div>
 
                  {/* Heure */}
                  <div className="text-xs text-slate-500">
                    {slot ? `${slot.heureDebut}–${slot.heureFin}` : rdv.heure}
                  </div>
 
                  {/* Praticien */}
                  <div className="text-xs text-slate-700 truncate">
                    {praticien ? `Dr. ${praticien.prenom} ${praticien.nom}` : <span className="text-slate-300">—</span>}
                  </div>
 
                  {/* Patient */}
                  <div className="text-xs text-slate-600 truncate">
                    {patient ? `${patient.prenom} ${patient.nom}` : <span className="text-slate-300">—</span>}
                  </div>
 
                  {/* Motif */}
                  <div className="text-xs text-slate-400 truncate">{rdv.motif}</div>
 
                  {/* Statut */}
                  <div className="flex justify-end">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${cfg.badge}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                      {cfg.label}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
 
          {/* Footer */}
          <div className="px-4 py-3 border-t border-slate-100 bg-slate-50">
            <p className="text-xs text-slate-400">
              {filtered.length} résultat{filtered.length !== 1 ? 's' : ''}
              {search && ` pour "${search}"`}
              {filterStatut !== 'tous' && ` · filtre : ${filterStatut}`}
            </p>
          </div>
        </div>
      )}
 
      {/* Modale détail */}
      {selected && (
        <DetailModal
          rdv={selected}
          onClose={() => setSelected(null)}
          onAnnuler={handleAnnuler}
          loading={cancelLoading}
        />
      )}
    </div>
  )
}
 
export default AdminRendezVous
