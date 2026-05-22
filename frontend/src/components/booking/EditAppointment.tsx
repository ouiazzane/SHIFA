import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/axios";

import CalendarPage from "../calendirier/CalendarPage";

import {
  updateRendezVous,
} from "../../services/rendezvous.service";

function EditAppointment({
  id,
}: {
  id: string;
}) {
  const [rdv, setRdv] = useState<any>(null);

  const [slot, setSlot] = useState<any>(null);

  const [motif, setMotif] = useState("");

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Charger RDV
  useEffect(() => {
    fetchRdv();
  }, [id]);

  const fetchRdv = async () => {
    try {
      const res = await API.get(`/rendezvous/${id}`);

      setRdv(res.data);

      setMotif(res.data.motif || "");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Modifier RDV
  const handleUpdate = async () => {
    try {
      await updateRendezVous(id, {
        slotId: slot?._id || rdv.slotId?._id,
        motif,
      });

      alert("Rendez-vous modifié");

      navigate("/my-appointments");
    } catch (err: any) {
      alert(
        err.response?.data?.message ||
        "Erreur modification"
      );
    }
  };

  // Loading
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

  // RDV introuvable
  if (!rdv) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-rose-50">
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center">
          <span className="text-4xl mb-3 block">⚠️</span>
          <p className="text-rose-600 font-medium">Rendez-vous introuvable</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto px-4 pt-8">

        <button
          onClick={() => navigate("/my-appointments")}
          className="
            mb-5
            flex items-center gap-2
            bg-white/80 backdrop-blur-sm
            border border-sky-200
            px-4 py-2
            rounded-xl
            text-slate-600
            hover:border-sky-300
            hover:bg-sky-50
            hover:text-sky-600
            transition-all
          "
        >
          ← Retour
        </button>

        <div className="bg-white rounded-2xl shadow-lg border border-sky-100 p-6 mb-6">

          <div className="flex items-center gap-2 mb-2">
            <div className="bg-gradient-to-br from-sky-400 to-sky-300 p-1.5 rounded-lg shadow-sm">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">
              Modifier le rendez-vous
            </h1>
          </div>

          <p className="text-slate-500 ml-7">
            Vous pouvez modifier le motif ou choisir un nouveau créneau.
          </p>

          {/* RDV actuel */}
          <div className="mt-5 bg-gradient-to-br from-sky-50 to-rose-50 rounded-xl p-5 border border-sky-100">

            <p className="text-xs text-sky-500 font-medium uppercase tracking-wide mb-2">
              Rendez-vous actuel
            </p>

            <h2 className="font-bold text-slate-800 text-lg">
              Dr. {rdv.praticienId?.prenom} {rdv.praticienId?.nom}
            </h2>

            <p className="text-sky-500 text-sm mt-1">
              {rdv.praticienId?.specialite}
            </p>

            <div className="mt-3 flex flex-wrap gap-3 text-sm">

              <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-lg">
                <span className="text-sky-400">📅</span>
                <span className="text-slate-600">{rdv.date}</span>
              </div>

              <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-lg">
                <span className="text-sky-400">⏰</span>
                <span className="text-slate-600">{rdv.heure}</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Calendrier */}
      <CalendarPage
        practitionerId={rdv.praticienId._id}
        practitionerName={`Dr. ${rdv.praticienId.prenom} ${rdv.praticienId.nom}`}
        practitionerSpecialite={rdv.praticienId.specialite}
        practitionerPhoto={rdv.praticienId.photo}
        onSlotConfirm={setSlot}
      />

      {/* FORMULAIRE */}
      <div className="max-w-5xl mx-auto px-4 pb-12">

        <div className="bg-white rounded-2xl shadow-lg border border-sky-100 p-6 mt-6">

          <h2 className="text-xl font-bold text-slate-800 mb-5">
            Modifier les informations
          </h2>

          {/* Nouveau créneau */}
          {slot && (
            <div className="bg-gradient-to-r from-sky-50 to-emerald-50 border border-sky-100 rounded-xl p-5 mb-5">

              <div className="flex items-center gap-2 mb-3">
                <span className="text-emerald-500">✨</span>
                <p className="text-sm text-emerald-600 font-medium">
                  Nouveau créneau sélectionné
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg">
                  <span className="text-sky-400">📅</span>
                  <span className="font-semibold text-slate-700">{slot.date}</span>
                </div>

                <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg">
                  <span className="text-sky-400">⏰</span>
                  <span className="font-semibold text-sky-600">{slot.heureDebut} - {slot.heureFin}</span>
                </div>
              </div>

            </div>
          )}

          {/* Motif */}
          <div>

            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Motif
            </label>

            <textarea
              value={motif}
              onChange={(e) =>
                setMotif(e.target.value)
              }
              placeholder="Modifier le motif..."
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
            />
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-3 mt-7">

            <button
              onClick={() =>
                navigate("/my-appointments")
              }
              className="
                flex-1
                border-2 border-sky-200
                py-3
                rounded-xl
                font-medium
                text-slate-600
                hover:bg-sky-50
                hover:border-sky-300
                transition-all
              "
            >
              Annuler
            </button>

            <button
              onClick={handleUpdate}
              className="
                flex-1
                bg-gradient-to-r from-emerald-500 to-emerald-600
                hover:from-emerald-600 hover:to-emerald-700
                text-white
                py-3
                rounded-xl
                font-semibold
                shadow-md hover:shadow-lg
                transition-all
                flex items-center justify-center gap-2
              "
            >
              <span>💾</span>
              Enregistrer les modifications
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default EditAppointment;