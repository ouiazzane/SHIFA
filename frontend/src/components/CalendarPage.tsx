/**
 * CalendarPage.tsx
 * Page principale RDV-03 — Calendrier de disponibilités interactif
 * RDV-03-T3 : connexion API | T4 : états | T5 : responsive mobile
 *
 * Diagramme de classe :
 *  - Disponibilite (idDisponibilite, date, heureDebut, heureFin, statut)
 *  - ControllerPraticien.consulterPlanning(praticienId)
 *  - InterfacePatient.consulterDisponibilites()
 */

import React, { useState } from 'react';
import CalendarPicker from './CalendarPicker';
import SlotList       from './SlotList';
import { useSlots, useAvailableDays } from '../hooks/useSlots';
import  type { Disponibilite } from '../types/models';
import './CalendarPage.css';

// ── Props ──
interface CalendarPageProps {
  practitionerId:    string;
  practitionerName?: string;
  onSlotConfirm?:    (slot: Disponibilite) => void;
}

// ── Composant ──
const CalendarPage: React.FC<CalendarPageProps> = ({
  practitionerId,
  practitionerName = 'Dr. Amina Bensouda',
  onSlotConfirm,
}) => {

  // ── State local ──
  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<Disponibilite | null>(null);

  // Format YYYY-MM pour l'API
  const monthStr: string = `${currentMonth.getFullYear()}-${String(
    currentMonth.getMonth() + 1
  ).padStart(2, '0')}`;

  // ── Appels API (RDV-03-T3) ──
  const { availableDays, loading: loadingDays } =
    useAvailableDays(practitionerId, monthStr);

  const { slots, loading: loadingSlots, error: slotsError } =
    useSlots(practitionerId, selectedDate);

  // ── Handlers ──
  const handleDateSelect = (iso: string): void => {
    setSelectedDate(iso);
    setSelectedSlot(null);
  };

  const handleMonthChange = (newMonth: Date): void => {
    setCurrentMonth(newMonth);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleSlotSelect = (slot: Disponibilite): void => {
    setSelectedSlot(slot);
  };

  const handleConfirm = (): void => {
    if (selectedSlot) onSlotConfirm?.(selectedSlot);
  };

  return (
    <div className="calendar-page">

      {/* ── Titre ── */}
      <div className="calendar-page-header">
        <h2 className="calendar-page-title">Prendre rendez-vous</h2>
        <p className="calendar-page-sub">
          Praticien : <strong>{practitionerName}</strong>
        </p>
      </div>

      {/* ── Layout Desktop: flex row / Mobile: flex column (T5) ── */}
      <div className="calendar-layout">

        {/* Colonne gauche — Calendrier */}
        <div className="calendar-col">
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
        <div className="slots-col">
          <SlotList
            slots={slots}
            loading={loadingSlots}
            error={slotsError}
            selectedDate={selectedDate}
            onSlotSelect={handleSlotSelect}
            selectedSlot={selectedSlot}
          />

          {/* Barre de confirmation */}
          {selectedSlot && selectedDate && (
            <div className="confirm-bar">
              <div className="confirm-summary">
                <span className="confirm-date">
                  {new Date(selectedDate + 'T00:00:00').toLocaleDateString('fr-FR', {
                    weekday: 'long', day: 'numeric', month: 'long',
                  })}
                </span>
                <span className="confirm-time">
                  {selectedSlot.heureDebut} – {selectedSlot.heureFin}
                </span>
              </div>
              <button
                type="button"
                className="btn-confirm"
                onClick={handleConfirm}
              >
                Confirmer ce créneau →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
