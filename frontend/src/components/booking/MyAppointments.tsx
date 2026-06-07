import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/axios";
import { cancelRendezVous } from "../../services/rendezvous.service";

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

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id: string) => {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment annuler ce rendez-vous ?"
    );

    if (!confirmDelete) return;

    try {
      await cancelRendezVous(id);

      setRdvs((prev) => prev.filter((r: any) => r._id !== id));

      alert("Rendez-vous annulé");
    } catch (err: any) {
      alert(err.response?.data?.message || "Erreur annulation");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sky-600 font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-10 px-4">

      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-2xl font-semibold text-slate-800">
              Mes rendez-vous
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Gestion des consultations médicales
            </p>
          </div>

        </div>

        {/* EMPTY */}
        {rdvs.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

            <div className="text-5xl mb-3">📅</div>

            <h2 className="text-lg font-semibold text-slate-800">
              Aucun rendez-vous
            </h2>

            <p className="text-slate-500 mt-2 mb-5">
              Vous n'avez encore réservé aucune consultation.
            </p>

            <button
              onClick={() => navigate("/praticiens")}
              className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-xl"
            >
              Réserver un rendez-vous
            </button>

          </div>
        )}

        {/* LIST */}
        <div className="grid gap-4">

          {rdvs.map((r: any) => (

            <div
              key={r._id}
              className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition"
            >

              <div className="flex flex-col lg:flex-row lg:justify-between gap-6">

                {/* LEFT */}
                <div className="flex items-start gap-4">

                  <div className="w-14 h-14 rounded-xl bg-sky-50 flex items-center justify-center text-2xl">
                    👩‍⚕️
                  </div>

                  <div>

                    <h2 className="text-lg font-semibold text-slate-800">
                      Dr. {r.praticienId?.prenom} {r.praticienId?.nom}
                    </h2>

                    <p className="text-sky-600 text-sm font-medium">
                      {r.praticienId?.specialite}
                    </p>

                    {/* DATE + MOTIF INLINE */}
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">

                      <div className="flex items-center gap-1.5 bg-sky-50 px-3 py-1.5 rounded-lg">
                        <span>📅</span>
                        <span className="text-slate-700">{r.date}</span>
                      </div>

                      {r.motif && (
                        <div className="flex items-center gap-1.5 bg-rose-50 px-3 py-1.5 rounded-lg">
                          <span>🩺</span>
                          <span className="text-slate-700">{r.motif}</span>
                        </div>
                      )}

                    </div>

                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-3 lg:items-center">

                  <button
                    onClick={() => navigate(`/rdv/edit/${r._id}`)}
                    className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl text-sm"
                  >
                    Modifier
                  </button>

                  <button
                    onClick={() => handleCancel(r._id)}
                    className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-xl text-sm"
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