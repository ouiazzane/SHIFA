import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/axios";

import {
  cancelRendezVous,
} from "../../services/rendezvous.service";

function MyAppointments() {
  const [rdvs, setRdvs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

   
  const fetchAppointments = async () => {
    try {
      const res = await API.get("/rendezvous/my");

      setRdvs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Charger RDV
  useEffect(() => {
    fetchAppointments();
  }, []);
 

  // Supprimer RDV
  const handleCancel = async (id: string) => {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment annuler ce rendez-vous ?"
    );

    if (!confirmDelete) return;

    try {
      await cancelRendezVous(id);

      setRdvs((prev) =>
        prev.filter((r: any) => r._id !== id)
      );

      alert("Rendez-vous annulé");
    } catch (err: any) {
      alert(
        err.response?.data?.message ||
        "Erreur annulation"
      );
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">
          Chargement...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 py-10 px-4">

      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Mes rendez-vous
            </h1>

            <p className="text-slate-500 mt-1">
              Gérez vos consultations médicales
            </p>
          </div>

          {/* Retour praticiens */}
          <button
            onClick={() => navigate("/")}
            className="
              bg-white
              border
              border-slate-300
              hover:border-blue-500
              hover:text-blue-600
              px-5
              py-3
              rounded-2xl
              font-medium
              transition
              shadow-sm
            "
          >
            ← Retour aux praticiens
          </button>
        </div>

        {/* Aucun RDV */}
        {rdvs.length === 0 && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center">

            <div className="text-5xl mb-4">
              📅
            </div>

            <h2 className="text-xl font-semibold text-slate-800 mb-2">
              Aucun rendez-vous
            </h2>

            <p className="text-slate-500 mb-6">
              Vous n'avez encore réservé aucune consultation.
            </p>

            <button
              onClick={() => navigate("/")}
              className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-6
                py-3
                rounded-2xl
                font-medium
                transition
              "
            >
              Réserver un rendez-vous
            </button>
          </div>
        )}

        {/* Liste RDV */}
        <div className="grid gap-5">

          {rdvs.map((r: any) => (

            <div
              key={r._id}
              className="
                bg-white
                rounded-3xl
                shadow-sm
                border
                border-slate-200
                p-6
                hover:shadow-lg
                transition
              "
            >

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* Infos */}
                <div className="flex items-start gap-4">

                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl">
                    👩‍⚕️
                  </div>

                  {/* Contenu */}
                  <div>

                    <h2 className="text-xl font-bold text-slate-800">
                      Dr.{" "}
                      {r.praticienId?.prenom}{" "}
                      {r.praticienId?.nom}
                    </h2>

                    <p className="text-blue-600 font-medium mt-1">
                      {r.praticienId?.specialite}
                    </p>

                    {/* Date */}
                    <div className="mt-4 flex flex-col gap-1 text-sm text-slate-500">

                      <p>
                        📅 {r.date}
                      </p>

                      <p>
                        ⏰ {r.heureDebut} - {r.heureFin}
                      </p>
                    </div>

                    {/* Motif */}
                    {r.motif && (
                      <div className="mt-4 bg-slate-50 border border-slate-100 rounded-2xl p-4">

                        <p className="text-sm text-slate-500 mb-1">
                          Motif
                        </p>

                        <p className="text-slate-700">
                          {r.motif}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">

                  {/* Modifier */}
                  <button
                    onClick={() =>
                      navigate(`/rdv/edit/${r._id}`)
                    }
                    className="
                      bg-blue-600
                      hover:bg-blue-700
                      text-white
                      px-5
                      py-3
                      rounded-2xl
                      font-medium
                      transition
                      whitespace-nowrap
                    "
                  >
                    Modifier
                  </button>

                  {/* Supprimer */}
                  <button
                    onClick={() => handleCancel(r._id)}
                    className="
                      bg-red-500
                      hover:bg-red-600
                      text-white
                      px-5
                      py-3
                      rounded-2xl
                      font-medium
                      transition
                      whitespace-nowrap
                    "
                  >
                    Annuler
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyAppointments;