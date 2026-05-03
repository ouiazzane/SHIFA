/**
 * SlotList.tsx
 * RDV-03-T2 : Liste créneaux du jour — statuts libre/réservé/bloqué
 * Basé sur Disponibilite : { idDisponibilite, date, heureDebut, heureFin, statut }
 */

import React from 'react';
import type { Disponibilite, StatutDisponibilite } from '../types/models';

// ── StatutBadge ──
interface StatutBadgeProps {
  statut: StatutDisponibilite;
}

const STATUT_CONFIG: Record<StatutDisponibilite, { label: string; className: string }> = {
  libre:    { label: 'Libre',    className: 'badge-libre'   },
  réservé:  { label: 'Réservé',  className: 'badge-reserve' },
  bloqué:   { label: 'Bloqué',   className: 'badge-bloque'  },
};

const StatutBadge: React.FC<StatutBadgeProps> = ({ statut }) => {
  const config = STATUT_CONFIG[statut] ?? { label: statut, className: '' };
  return (
    <span className={`slot-badge ${config.className}`}>{config.label}</span>
  );
};

// ── SlotSkeleton (RDV-03-T4) ──
const SlotSkeleton: React.FC = () => (
  <div className="slot-skeleton-list">
    {[1, 2, 3].map((i) => (
      <div key={i} className="slot-skeleton-item">
        <div className="skeleton-line short" />
        <div className="skeleton-line long"  />
      </div>
    ))}
  </div>
);

// ── Props SlotList ──
interface SlotListProps {
  slots:         Disponibilite[];
  loading:       boolean;
  error:         string | null;
  selectedDate:  string | null;                      // YYYY-MM-DD
  onSlotSelect?: (slot: Disponibilite) => void;
  selectedSlot?: Disponibilite | null;
}

// ── Composant principal ──
const SlotList: React.FC<SlotListProps> = ({
  slots        = [],
  loading      = false,
  error        = null,
  selectedDate = null,
  onSlotSelect,
  selectedSlot = null,
}) => {

  const dateLabel: string | null = selectedDate
    ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('fr-FR', {
        weekday: 'long', day: 'numeric', month: 'long',
      })
    : null;

  const nbLibres: number = slots.filter((s) => s.statut === 'libre').length;

  return (
    <div className="slot-list-container">

      {/* ── Titre ── */}
      <div className="slot-list-header">
        <h3 className="slot-list-title">
          {dateLabel ?? 'Sélectionnez un jour'}
        </h3>
        {selectedDate && !loading && !error && (
          <span className="slot-count">
            {nbLibres} créneau{nbLibres !== 1 ? 'x' : ''} libre{nbLibres !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* ── Pas de date sélectionnée ── */}
      {!selectedDate && (
        <div className="slot-empty-state">
          <div className="slot-empty-icon">📅</div>
          <p>Cliquez sur un jour pour voir les créneaux disponibles.</p>
        </div>
      )}

      {/* ── Chargement (RDV-03-T4) ── */}
      {selectedDate && loading && <SlotSkeleton />}

      {/* ── Erreur réseau (RDV-03-T4) ── */}
      {selectedDate && !loading && error && (
        <div className="slot-error-state">
          <div className="slot-error-icon">⚠</div>
          <p>Impossible de charger les créneaux.</p>
          <p className="slot-error-detail">{error}</p>
        </div>
      )}

      {/* ── Aucun créneau (RDV-03-T4) ── */}
      {selectedDate && !loading && !error && slots.length === 0 && (
        <div className="slot-empty-state">
          <div className="slot-empty-icon">🚫</div>
          <p>Aucun créneau disponible pour ce jour.</p>
        </div>
      )}

      {/* ── Liste des créneaux ── */}
      {selectedDate && !loading && !error && slots.length > 0 && (
        <ul className="slot-list" role="listbox" aria-label="Créneaux disponibles">
          {slots.map((slot: Disponibilite) => {
            const isLibre    = slot.statut === 'libre';
            const isSelected = selectedSlot?.idDisponibilite === slot.idDisponibilite;

            const classes = [
              'slot-item',
              isLibre    ? 'slot-libre'    : 'slot-disabled',
              isSelected ? 'slot-selected' : '',
            ].filter(Boolean).join(' ');

            return (
              <li
                key={slot.idDisponibilite}
                className={classes}
                role="option"
                aria-selected={isSelected}
                aria-disabled={!isLibre}
                onClick={() => isLibre && onSlotSelect?.(slot)}
              >
                <div className="slot-time">
                  <span className="slot-heureDebut">{slot.heureDebut}</span>
                  <span className="slot-separator">–</span>
                  <span className="slot-heureFin">{slot.heureFin}</span>
                </div>
                <StatutBadge statut={slot.statut} />
                {isSelected && (
                  <span className="slot-check" aria-hidden="true">✓</span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default SlotList;