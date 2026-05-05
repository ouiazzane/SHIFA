/**
 * CalendarPicker.tsx — Redesign Tailwind
 * Charte graphique pédiatrie : bleu pastel, doux, rassurant
 * RDV-03-T1 : grille 7×6, navigation mois, highlight jour sélectionné
 */

import React, { useMemo } from 'react'

const JOURS: string[] = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
const MOIS: string[] = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
]

function buildCalendarGrid(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const grid: (Date | null)[] = []
  for (let i = 0; i < firstDay; i++) grid.push(null)
  for (let d = 1; d <= daysInMonth; d++) grid.push(new Date(year, month, d))
  while (grid.length < 42) grid.push(null)
  return grid
}

function toISO(date: Date | null): string | null {
  return date ? date.toISOString().split('T')[0] : null
}

interface CalendarPickerProps {
  currentMonth: Date
  onMonthChange: (month: Date) => void
  selectedDate: string | null
  onDateSelect: (date: string) => void
  availableDays?: string[]
  loadingDays?: boolean
}

const CalendarPicker: React.FC<CalendarPickerProps> = ({
  currentMonth,
  onMonthChange,
  selectedDate,
  onDateSelect,
  availableDays = [],
  loadingDays = false,
}) => {
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  const grid = useMemo(() => buildCalendarGrid(year, month), [year, month])
  const today = toISO(new Date())
  const availableSet = useMemo(() => new Set(availableDays), [availableDays])

  const prevMonth = (): void => onMonthChange(new Date(year, month - 1, 1))
  const nextMonth = (): void => onMonthChange(new Date(year, month + 1, 1))

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-5 w-full">

      {/* ── Header navigation ── */}
      <div className="flex items-center justify-between mb-5">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Mois précédent"
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-blue-100 text-blue-400 hover:bg-blue-50 hover:border-blue-300 transition-all duration-150 text-lg font-light"
        >
          ‹
        </button>
        <div className="text-center">
          <h3 className="text-sm font-semibold text-slate-700 capitalize tracking-wide">
            {MOIS[month]} {year}
          </h3>
        </div>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Mois suivant"
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-blue-100 text-blue-400 hover:bg-blue-50 hover:border-blue-300 transition-all duration-150 text-lg font-light"
        >
          ›
        </button>
      </div>

      {/* ── Jours de la semaine ── */}
      <div className="grid grid-cols-7 mb-2">
        {JOURS.map((j) => (
          <div
            key={j}
            className="text-center text-xs font-semibold text-slate-400 py-1 uppercase tracking-widest"
          >
            {j}
          </div>
        ))}
      </div>

      {/* ── Grille 7×6 ── */}
      <div className="grid grid-cols-7 gap-1" aria-busy={loadingDays}>
        {grid.map((date, idx) => {
          if (!date) return <div key={idx} className="aspect-square" />

          const iso = toISO(date) as string
          const isToday = iso === today
          const isSelected = iso === selectedDate
          const isAvailable = availableSet.has(iso)
          const isPast = date < new Date(new Date().setHours(0, 0, 0, 0))

          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              onClick={() => !isPast && onDateSelect(iso)}
              aria-label={`${date.getDate()} ${MOIS[month]}`}
              aria-pressed={isSelected}
              className={`
                aspect-square flex flex-col items-center justify-center rounded-xl
                text-xs font-medium transition-all duration-150 relative
                ${isPast
                  ? 'text-slate-200 cursor-not-allowed'
                  : isSelected
                    ? 'bg-blue-500 text-white shadow-md shadow-blue-200 scale-105'
                    : isToday
                      ? 'bg-blue-50 text-blue-600 border border-blue-200 font-bold'
                      : isAvailable
                        ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer'
                        : 'text-slate-500 hover:bg-slate-50 cursor-pointer'
                }
              `}
            >
              <span>{date.getDate()}</span>
              {/* Pastille verte = créneau disponible */}
              {isAvailable && !isSelected && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-emerald-400" />
              )}
            </button>
          )
        })}
      </div>

      {/* ── Légende ── */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Créneaux disponibles
        </span>
        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          Jour sélectionné
        </span>
      </div>
    </div>
  )
}

export default CalendarPicker

