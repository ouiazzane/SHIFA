/**
 * CalendarPicker.tsx
 * RDV-03-T1 : Grille mois (7 col × 6 lignes), navigation, highlight
 * Basé sur Disponibilite.date du diagramme de classe
 */

import React, { useMemo } from 'react';

// ── Constantes ──
const JOURS: string[] = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const MOIS: string[]  = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];

// ── Helpers ──

/** Génère la grille du mois : 42 cases (6 sem × 7 jours), null = case vide */
function buildCalendarGrid(year: number, month: number): (Date | null)[] {
  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const grid: (Date | null)[] = [];
  for (let i = 0; i < firstDay; i++)       grid.push(null);
  for (let d = 1; d <= daysInMonth; d++)   grid.push(new Date(year, month, d));
  while (grid.length < 42)                  grid.push(null);
  return grid;
}

/** Formate Date → YYYY-MM-DD */
function toISO(date: Date | null): string | null {
  return date ? date.toISOString().split('T')[0] : null;
}

// ── Props ──
interface CalendarPickerProps {
  currentMonth:  Date;
  onMonthChange: (month: Date) => void;
  selectedDate:  string | null;          // YYYY-MM-DD
  onDateSelect:  (date: string) => void;
  availableDays?: string[];              // YYYY-MM-DD avec créneaux libres
  loadingDays?:  boolean;
}

// ── Composant ──
const CalendarPicker: React.FC<CalendarPickerProps> = ({
  currentMonth,
  onMonthChange,
  selectedDate,
  onDateSelect,
  availableDays = [],
  loadingDays   = false,
}) => {
  const year  = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const grid  = useMemo(() => buildCalendarGrid(year, month), [year, month]);
  const today = toISO(new Date());

  const availableSet = useMemo(() => new Set(availableDays), [availableDays]);

  const prevMonth = (): void => onMonthChange(new Date(year, month - 1, 1));
  const nextMonth = (): void => onMonthChange(new Date(year, month + 1, 1));

  return (
    <div className="calendar-picker">

      {/* ── Header navigation ── */}
      <div className="cal-header">
        <button
          className="cal-nav-btn"
          onClick={prevMonth}
          aria-label="Mois précédent"
          type="button"
        >
          ‹
        </button>
        <span className="cal-title">{MOIS[month]} {year}</span>
        <button
          className="cal-nav-btn"
          onClick={nextMonth}
          aria-label="Mois suivant"
          type="button"
        >
          ›
        </button>
      </div>

      {/* ── Jours de la semaine ── */}
      <div className="cal-weekdays">
        {JOURS.map((j) => (
          <div key={j} className="cal-weekday">{j}</div>
        ))}
      </div>

      {/* ── Grille 7 × 6 ── */}
      <div className="cal-grid" aria-busy={loadingDays}>
        {grid.map((date, idx) => {
          if (!date) return <div key={idx} className="cal-cell empty" />;

          const iso          = toISO(date) as string;
          const isToday      = iso === today;
          const isSelected   = iso === selectedDate;
          const isAvailable  = availableSet.has(iso);
          const isPast       = date < new Date(new Date().setHours(0, 0, 0, 0));

          const classes = [
            'cal-cell',
            isToday    ? 'today'    : '',
            isSelected ? 'selected' : '',
            isAvailable ? 'available' : '',
            isPast     ? 'past'     : '',
          ].filter(Boolean).join(' ');

          return (
            <button
              key={iso}
              type="button"
              className={classes}
              onClick={() => !isPast && onDateSelect(iso)}
              disabled={isPast}
              aria-label={`${date.getDate()} ${MOIS[month]}${isAvailable ? ', créneaux disponibles' : ''}`}
              aria-pressed={isSelected}
            >
              <span className="cal-day-num">{date.getDate()}</span>
              {isAvailable && <span className="cal-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {/* ── Légende ── */}
      <div className="cal-legend">
        <span className="legend-item">
          <span className="legend-dot available" /> Créneaux disponibles
        </span>
        <span className="legend-item">
          <span className="legend-dot selected" /> Jour sélectionné
        </span>
      </div>
    </div>
  );
};

export default CalendarPicker;
