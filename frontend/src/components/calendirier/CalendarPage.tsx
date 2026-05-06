/**
 * CalendarPage.tsx — Redesign Tailwind
 * Page principale RDV-03
 * RDV-03-T3 : connexion API | T4 : états | T5 : responsive mobile
 */

import React, { useState } from 'react'
import CalendarPicker from './CalendarPicker'
import SlotList from './SlotList'
import { useSlots, useAvailableDays } from '../../hooks/useSlots'
import type { Disponibilite } from '../../types/models'

interface CalendarPageProps {
  practitionerId: string
  practitionerName?: string
  practitionerSpecialite?: string
  practitionerPhoto?: string
  onSlotConfirm?: (slot: Disponibilite) => void
}

const CalendarPage: React.FC<CalendarPageProps> = ({
  practitionerId,
  practitionerName = 'Dr. Amina Bensouda',
  practitionerSpecialite = 'Pédiatrie générale',
  practitionerPhoto,
  onSlotConfirm,
}) => {
  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<Disponibilite | null>(null)

  const monthStr = `${currentMonth.getFullYear()}-${String(
    currentMonth.getMonth() + 1
  ).padStart(2, '0')}`

  // ── API (RDV-03-T3) ──
  const { availableDays, loading: loadingDays } = useAvailableDays(practitionerId, monthStr)
  const { slots, loading: loadingSlots, error: slotsError } = useSlots(practitionerId, selectedDate)

  const handleDateSelect = (iso: string): void => {
    setSelectedDate(iso)
    setSelectedSlot(null)
  }

  const handleMonthChange = (newMonth: Date): void => {
    setCurrentMonth(newMonth)
    setSelectedDate(null)
    setSelectedSlot(null)
  }

  const handleConfirm = (): void => {
    if (selectedSlot) onSlotConfirm?.(selectedSlot)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50">
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* ── Stepper ── */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center font-bold text-xs">✓</span>
            <span>Praticien</span>
          </div>
          <div className="flex-1 h-px bg-blue-100" />
          <div className="flex items-center gap-2 text-xs text-blue-600 font-medium">
            <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs">2</span>
            <span>Date & Heure</span>
          </div>
          <div className="flex-1 h-px bg-slate-100" />
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-300 flex items-center justify-center font-bold text-xs">3</span>
            <span>Confirmation</span>
          </div>
        </div>

        {/* ── Header praticien ── */}
        <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-4 mb-5 flex items-center gap-4">
          {/* Photo ou avatar */}
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
            {practitionerPhoto
              ? <img src={practitionerPhoto} alt={practitionerName} className="w-full h-full object-cover" />
              : <span className="text-xl">👩‍⚕️</span>
            }
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-semibold text-slate-800 truncate">
              {practitionerName}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">{practitionerSpecialite}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Rendez-vous</p>
            <p className="text-xs font-medium text-blue-500 mt-0.5">En ligne</p>
          </div>
        </div>

        {/* ── Titre section ── */}
        <div className="mb-4">
          <h1 className="text-lg font-semibold text-slate-800">
            Choisissez une date et un créneau
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Les créneaux marqués d'un point vert sont disponibles
          </p>
        </div>

        {/* ── Layout principal ──
             Desktop : flex row (calendrier + slots côte à côte)
             Mobile  : flex col (empilés) — RDV-03-T5 */}
        <div className="flex flex-col lg:flex-row gap-4">

          {/* Colonne gauche — Calendrier */}
          <div className="lg:w-[55%]">
            <CalendarPicker
              currentMonth={currentMonth}
              onMonthChange={handleMonthChange}
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              availableDays={availableDays}
              loadingDays={loadingDays}
            />
          </div>

          {/* Colonne droite — Créneaux */}
          <div className="lg:flex-1 flex flex-col gap-3">
            <SlotList
              slots={slots}
              loading={loadingSlots}
              error={slotsError}
              selectedDate={selectedDate}
              onSlotSelect={setSelectedSlot}
              selectedSlot={selectedSlot}
            />

            {/* ── Barre confirmation ── */}
            {selectedSlot && selectedDate && (
              <div className="bg-blue-500 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-lg shadow-blue-200">
                <div>
                  <p className="text-xs text-blue-100 mb-0.5">Créneau sélectionné</p>
                  <p className="text-sm font-semibold text-white capitalize">
                    {new Date(selectedDate + 'T00:00:00').toLocaleDateString('fr-FR', {
                      weekday: 'long', day: 'numeric', month: 'long',
                    })}
                  </p>
                  <p className="text-xs text-blue-100 mt-0.5">
                    {selectedSlot.heureDebut} – {selectedSlot.heureFin}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="bg-white text-blue-600 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-all duration-150 flex-shrink-0 shadow-sm"
                >
                  Confirmer →
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

export default CalendarPage
