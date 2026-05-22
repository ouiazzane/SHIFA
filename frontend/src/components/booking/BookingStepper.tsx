import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import CalendarPage from "../calendirier/CalendarPage";

import API from "../../api/axios";

import { useRDVStore } from "../../services/rdvState";

import { createRendezVous } from "../../services/rendezvous.service";

export default function BookingStepper() {
  const { practitionerId } = useParams();

  const navigate = useNavigate();

  const {
    slot,
    motif,
    setSlot,
    setMotif,
    setPractitionerId,
    reset,
  } = useRDVStore();

  const [practitioner, setPractitioner] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Charger praticien
  useEffect(() => {
    if (!practitionerId) return;

    setPractitionerId(practitionerId);

    API.get(`/practitioners/${practitionerId}`)
      .then((res) => {
        setPractitioner(res.data);
      })
      .catch((err) => {
        console.error(err);
        alert("Erreur chargement praticien");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [practitionerId]);

  // Confirmation RDV
  const handleConfirm = async () => {
    if (!practitionerId || !slot) return;

    try {
      await createRendezVous({
        praticienId: practitionerId,
        slotId: slot._id,
        motif,
      });

      alert("Rendez-vous créé avec succès");

      reset();

      navigate("/my-appointments");
    } catch (err: any) {
      alert(
        err?.response?.data?.message ||
        "Erreur serveur"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-rose-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-sky-200 border-t-sky-500 mb-4"></div>
          <p className="text-sky-600 font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!practitioner) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-rose-50">
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center">
          <span className="text-4xl mb-3 block">⚠️</span>
          <p className="text-rose-600 font-medium">
            Praticien introuvable
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50">

      {/* STEP 2 : Calendrier */}
      <CalendarPage
        practitionerId={practitioner._id}
        practitionerName={practitioner.nom}
        practitionerSpecialite={practitioner.specialite}
        practitionerPhoto={practitioner.photo}
        onSlotConfirm={(s) => setSlot(s)}
      />

      {/* STEP 3 : Confirmation */}
      {slot && (
        <div className="max-w-4xl mx-auto px-4 pb-12">

          <div className="bg-white rounded-2xl shadow-lg border border-sky-100 p-6 mt-6">

            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-gradient-to-br from-sky-400 to-sky-300 p-1.5 rounded-lg shadow-sm">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-800">
                  Confirmation du rendez-vous
                </h2>
              </div>

              <p className="text-sm text-slate-500 ml-7">
                Vérifiez les informations avant validation
              </p>
            </div>

            {/* Résumé RDV */}
            <div className="bg-gradient-to-br from-sky-50 to-rose-50 rounded-xl p-5 border border-sky-100 mb-6">

              <div className="flex items-center gap-4">

                {/* Photo */}
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center shadow-sm">

                  {practitioner.photo ? (
                    <img
                      src={practitioner.photo}
                      alt={practitioner.nom}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl">
                      👩‍⚕️
                    </span>
                  )}
                </div>

                {/* Infos */}
                <div>
                  <p className="font-bold text-slate-800 text-lg">
                    Dr. {practitioner.nom}
                  </p>

                  <p className="text-sm text-sky-500 font-medium">
                    {practitioner.specialite}
                  </p>
                </div>
              </div>

              {/* Date */}
              <div className="mt-5 pt-4 border-t border-sky-100">
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg">
                    <span className="text-sky-400 text-lg">📅</span>
                    <div>
                      <p className="text-xs text-slate-500">Date</p>
                      <p className="font-medium text-slate-700 text-sm">
                        {slot.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg">
                    <span className="text-sky-400 text-lg">⏰</span>
                    <div>
                      <p className="text-xs text-slate-500">Horaire</p>
                      <p className="font-semibold text-sky-600 text-sm">
                        {slot.heureDebut} - {slot.heureFin}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Motif */}
            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Motif de consultation
              </label>

              <textarea
                placeholder="Décrivez brièvement votre besoin..."
                className="
                  w-full
                  min-h-[120px]
                  border border-sky-200
                  rounded-xl
                  p-4
                  outline-none
                  resize-none
                  focus:ring-2
                  focus:ring-sky-300
                  focus:border-sky-300
                  transition-all
                  bg-white
                  text-slate-700
                  placeholder:text-slate-400
                "
                value={motif}
                onChange={(e) => setMotif(e.target.value)}
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-7">

              <button
                onClick={() => navigate(-1)}
                className="
                  flex-1
                  border-2 border-sky-200
                  text-slate-600
                  py-3
                  rounded-xl
                  font-medium
                  hover:bg-sky-50
                  hover:border-sky-300
                  transition-all
                "
              >
                ← Retour
              </button>

              <button
                onClick={handleConfirm}
                className="
                  flex-1
                  bg-gradient-to-r from-emerald-500 to-emerald-600
                  hover:from-emerald-600 hover:to-emerald-700
                  text-white
                  py-3
                  rounded-xl
                  font-semibold
                  shadow-md
                  hover:shadow-lg
                  transition-all
                  flex items-center justify-center gap-2
                "
              >
                <span>✓</span>
                Confirmer le rendez-vous
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}