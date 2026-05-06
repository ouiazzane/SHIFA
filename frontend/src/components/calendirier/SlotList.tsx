/**
 * SlotList.tsx — Redesign Tailwind
 * RDV-03-T2 : créneaux avec statuts libre/réservé/bloqué
 * Basé sur Disponibilite : { idDisponibilite, date, heureDebut, heureFin, statut }
 */

import React from 'react'
import type { Disponibilite, StatutDisponibilite } from '../../types/models'

// ── Config statuts ──
const STATUT_CONFIG: Record<StatutDisponibilite, {
  label: string
  badgeClass: string
  rowClass: string
  dotClass: string
}> = {
  libre: {
    label: 'Libre',
    badgeClass: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
    rowClass: 'border-slate-100 hover:border-blue-200 hover:bg-blue-50 cursor-pointer',
    dotClass: 'bg-emerald-400',
  },
  réservé: {
    label: 'Réservé',
    badgeClass: 'bg-amber-50 text-amber-600 border border-amber-200',
    rowClass: 'border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed',
    dotClass: 'bg-amber-400',
  },
  bloqué: {
    label: 'Bloqué',
    badgeClass: 'bg-red-50 text-red-500 border border-red-200',
    rowClass: 'border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed',
    dotClass: 'bg-red-400',
  },
}

// ── Skeleton (RDV-03-T4) ──
const SlotSkeleton: React.FC = () => (
  <div className="flex flex-col gap-2 mt-2">
    {[1, 2, 3].map((i) => (
      <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 animate-pulse">
        <div className="w-2 h-2 rounded-full bg-slate-200" />
        <div className="h-3 w-24 bg-slate-200 rounded-full" />
        <div className="ml-auto h-5 w-14 bg-slate-200 rounded-full" />
      </div>
    ))}
  </div>
)

// ── Props ──
interface SlotListProps {
  slots: Disponibilite[]
  loading: boolean
  error: string | null
  selectedDate: string | null
  onSlotSelect?: (slot: Disponibilite) => void
  selectedSlot?: Disponibilite | null
}

const SlotList: React.FC<SlotListProps> = ({
  slots = [],
  loading = false,
  error = null,
  selectedDate = null,
  onSlotSelect,
  selectedSlot = null,
}) => {
  const dateLabel: string | null = selectedDate
    ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('fr-FR', {
        weekday: 'long', day: 'numeric', month: 'long',
      })
    : null

  const nbLibres = slots.filter(s => s.statut === 'libre').length

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-5 w-full min-h-[300px] flex flex-col">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-700 capitalize">
          {dateLabel ?? 'Sélectionnez un jour'}
        </h3>
        {selectedDate && !loading && !error && (
          <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
            {nbLibres} libre{nbLibres !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* ── Pas de date ── */}
      {!selectedDate && (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-8">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl">
            📅
          </div>
          <p className="text-sm text-slate-400 max-w-[180px]">
            Cliquez sur un jour pour voir les créneaux disponibles
          </p>
        </div>
      )}

      {/* ── Chargement ── */}
      {selectedDate && loading && <SlotSkeleton />}

      {/* ── Erreur réseau (RDV-03-T4) ── */}
      {selectedDate && !loading && error && (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 py-8">
          <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-2xl">
            ⚠️
          </div>
          <p className="text-sm font-medium text-red-500">
            Impossible de charger les créneaux
          </p>
          <p className="text-xs text-red-400 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100">
            {error}
          </p>
        </div>
      )}

      {/* ── Aucun créneau (RDV-03-T4) ── */}
      {selectedDate && !loading && !error && slots.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 py-8">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl">
            🚫
          </div>
          <p className="text-sm text-slate-400">
            Aucun créneau disponible pour ce jour
          </p>
        </div>
      )}

      {/* ── Liste créneaux ── */}
      {selectedDate && !loading && !error && slots.length > 0 && (
        <ul className="flex flex-col gap-2 flex-1" role="listbox">
          {slots.map((slot: Disponibilite) => {
            const isLibre = slot.statut === 'libre'
            const isSelected = selectedSlot?.idDisponibilite === slot.idDisponibilite
            const config = STATUT_CONFIG[slot.statut]

            return (
              <li
                key={slot.idDisponibilite}
                role="option"
                aria-selected={isSelected}
                aria-disabled={!isLibre}
                onClick={() => isLibre && onSlotSelect?.(slot)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl border
                  transition-all duration-150
                  ${isSelected
                    ? 'border-blue-400 bg-blue-50 shadow-sm shadow-blue-100'
                    : config.rowClass
                  }
                `}
              >
                {/* Dot statut */}
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${config.dotClass}`} />

                {/* Heures */}
                <div className="flex items-center gap-1.5 flex-1">
                  <span className="text-sm font-semibold text-slate-700">
                    {slot.heureDebut}
                  </span>
                  <span className="text-xs text-slate-300">–</span>
                  <span className="text-sm text-slate-500">
                    {slot.heureFin}
                  </span>
                </div>

                {/* Badge statut */}
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.badgeClass}`}>
                  {config.label}
                </span>

                {/* Check sélectionné */}
                {isSelected && (
                  <span className="text-blue-500 text-sm font-bold ml-1">✓</span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default SlotList
