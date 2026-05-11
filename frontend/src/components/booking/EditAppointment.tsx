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
      <div className="min-h-screen flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    );
  }

  // RDV introuvable
  if (!rdv) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Rendez-vous introuvable</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto px-4 pt-8">

        <button
          onClick={() => navigate("/my-appointments")}
          className="
            mb-5
            bg-white
            border
            border-slate-300
            px-4
            py-2
            rounded-xl
            hover:border-blue-500
            hover:text-blue-600
            transition
          "
        >
          ← Retour
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mb-6">

          <h1 className="text-2xl font-bold text-slate-800">
            Modifier le rendez-vous
          </h1>

          <p className="text-slate-500 mt-1">
            Vous pouvez modifier le motif ou choisir un nouveau créneau.
          </p>

          {/* RDV actuel */}
          <div className="mt-5 bg-slate-50 rounded-2xl p-5 border border-slate-100">

            <p className="text-sm text-slate-500 mb-2">
              Rendez-vous actuel
            </p>

            <h2 className="font-semibold text-slate-800">
              Dr. {rdv.praticienId?.prenom} {rdv.praticienId?.nom}
            </h2>

            <p className="text-blue-600 mt-1">
              {rdv.praticienId?.specialite}
            </p>

            <div className="mt-3 text-sm text-slate-500 space-y-1">

              <p>
                📅 {rdv.date}
              </p>

              <p>
                ⏰ {rdv.heureDebut} - {rdv.heureFin}
              </p>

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
      <div className="max-w-5xl mx-auto px-4 pb-10">

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mt-5">

          <h2 className="text-xl font-bold text-slate-800 mb-5">
            Modifier les informations
          </h2>

          {/* Nouveau créneau */}
          {slot && (
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-5">

              <p className="text-sm text-blue-500 mb-1">
                Nouveau créneau sélectionné
              </p>

              <p className="font-semibold text-slate-800">
                📅 {slot.date}
              </p>

              <p className="text-blue-700 font-medium mt-1">
                ⏰ {slot.heureDebut} - {slot.heureFin}
              </p>

            </div>
          )}

          {/* Motif */}
          <div>

            <label className="block text-sm font-medium text-slate-700 mb-2">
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
                border
                border-slate-300
                rounded-2xl
                p-4
                outline-none
                resize-none
                focus:ring-2
                focus:ring-blue-500
              "
            />
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">

            <button
              onClick={() =>
                navigate("/my-appointments")
              }
              className="
                flex-1
                border
                border-slate-300
                py-3
                rounded-2xl
                font-medium
                hover:bg-slate-50
                transition
              "
            >
              Annuler
            </button>

            <button
              onClick={handleUpdate}
              className="
                flex-1
                bg-blue-600
                hover:bg-blue-700
                text-white
                py-3
                rounded-2xl
                font-semibold
                transition
              "
            >
              Enregistrer les modifications
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default EditAppointment;