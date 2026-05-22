/**
 * CalendarPage.tsx — Redesign Tailwind
 * Page principale RDV-03
 * RDV-03-T3 : connexion API | T4 : états | T5 : responsive mobile
 */

import React, { useState } from 'react'
import CalendarPicker from './CalendarPicker'
import SlotList from './SlotList'
import { useSlots, useAvailableDays } from '../../hooks/useSlots'
import type { Disponibilite } from '../../types'

interface CalendarPageProps {
  practitionerId: string
  practitionerName?: string
  practitionerSpecialite?: string
  practitionerPhoto?: string
  onSlotConfirm?: (slot: Disponibilite) => void
}

const CalendarPage: React.FC<CalendarPageProps> = ({
  practitionerId,
  practitionerName = '',
  practitionerSpecialite = '',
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
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50">
      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* ── Stepper ── */}
        <div className="flex items-center gap-2 mb-8">
          <div className="flex items-center gap-2 text-xs text-emerald-600">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">✓</span>
            <span className="font-medium">Praticien</span>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-emerald-200 to-sky-200" />
          <div className="flex items-center gap-2 text-xs text-sky-600 font-semibold">
            <span className="w-6 h-6 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">2</span>
            <span>Date & Heure</span>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-sky-200 to-rose-200" />
          <div className="flex items-center gap-2 text-xs text-rose-300">
            <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-300 flex items-center justify-center font-bold text-xs">3</span>
            <span>Confirmation</span>
          </div>
        </div>

        {/* ── Header praticien ── */}
        <div className="bg-white rounded-2xl shadow-md border border-sky-100 p-5 mb-6 flex items-center gap-4 hover:shadow-lg transition-all">
          {/* Photo ou avatar */}
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm">
            {practitionerPhoto
              ? <img src={practitionerPhoto} alt={practitionerName} className="w-full h-full object-cover" />
              : <span className="text-2xl">👩‍⚕️</span>
            }
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-bold text-slate-800 truncate">
              Dr. {practitionerName}
            </h2>
            <p className="text-xs text-sky-500 font-medium mt-0.5">{practitionerSpecialite}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Rendez-vous</p>
            <p className="text-xs font-semibold text-sky-500 mt-0.5 bg-sky-50 px-2 py-0.5 rounded-full">En ligne</p>
          </div>
        </div>

        {/* ── Titre section ── */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-slate-800">
            Choisissez une date et un créneau
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Les créneaux marqués d'un point vert sont disponibles
          </p>
        </div>

        {/* ── Layout principal ──
             Desktop : flex row (calendrier + slots côte à côte)
             Mobile  : flex col (empilés) — RDV-03-T5 */}
        <div className="flex flex-col lg:flex-row gap-6">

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
          <div className="lg:flex-1 flex flex-col gap-4">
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
              <div className="bg-gradient-to-r from-sky-400 to-sky-500 rounded-xl p-5 flex items-center justify-between gap-3 shadow-lg shadow-sky-200">
                <div>
                  <p className="text-xs text-sky-100 font-medium mb-1">Créneau sélectionné</p>
                  <p className="text-base font-bold text-white capitalize">
                    {new Date(selectedDate + 'T00:00:00').toLocaleDateString('fr-FR', {
                      weekday: 'long', day: 'numeric', month: 'long',
                    })}
                  </p>
                  <p className="text-sm text-sky-100 mt-1 font-medium">
                    ⏰ {selectedSlot.heureDebut} – {selectedSlot.heureFin}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="bg-white text-sky-600 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-sky-50 hover:scale-105 transition-all duration-300 flex-shrink-0 shadow-md flex items-center gap-2"
                >
                  Confirmer
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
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