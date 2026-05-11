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
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">
          Chargement...
        </p>
      </div>
    );
  }

  if (!practitioner) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">
          Praticien introuvable
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50">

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
        <div className="max-w-4xl mx-auto px-4 pb-10">

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mt-5">

            {/* Header */}
            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-800">
                Confirmation du rendez-vous
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Vérifiez les informations avant validation
              </p>
            </div>

            {/* Résumé RDV */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 mb-5">

              <div className="flex items-center gap-4">

                {/* Photo */}
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-blue-100 flex items-center justify-center">

                  {practitioner.photo ? (
                    <img
                      src={practitioner.photo}
                      alt={practitioner.nom}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl">
                      👩‍⚕️
                    </span>
                  )}
                </div>

                {/* Infos */}
                <div>
                  <p className="font-semibold text-slate-800">
                    {practitioner.nom}
                  </p>

                  <p className="text-sm text-slate-500">
                    {practitioner.specialite}
                  </p>
                </div>
              </div>

              {/* Date */}
              <div className="mt-5 space-y-1">

                <p className="text-sm text-slate-500">
                  Date sélectionnée
                </p>

                <p className="font-medium text-slate-800">
                  {slot.date}
                </p>

                <p className="text-blue-600 font-semibold">
                  {slot.heureDebut} - {slot.heureFin}
                </p>
              </div>
            </div>

            {/* Motif */}
            <div>

              <label className="block text-sm font-medium text-slate-700 mb-2">
                Motif de consultation
              </label>

              <textarea
                placeholder="Décrivez brièvement votre besoin..."
                className="
                  w-full
                  min-h-[130px]
                  border
                  border-slate-300
                  rounded-2xl
                  p-4
                  outline-none
                  resize-none
                  focus:ring-2
                  focus:ring-blue-500
                  focus:border-blue-500
                  transition
                "
                value={motif}
                onChange={(e) => setMotif(e.target.value)}
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">

              <button
                onClick={() => navigate(-1)}
                className="
                  flex-1
                  border
                  border-slate-300
                  text-slate-700
                  py-3
                  rounded-2xl
                  font-medium
                  hover:bg-slate-50
                  transition
                "
              >
                Retour
              </button>

              <button
                onClick={handleConfirm}
                className="
                  flex-1
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-3
                  rounded-2xl
                  font-semibold
                  shadow-lg
                  shadow-blue-200
                  transition
                "
              >
                Confirmer le rendez-vous
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}