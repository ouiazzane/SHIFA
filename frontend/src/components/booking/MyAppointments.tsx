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

      setRdvs((prev) =>
        prev.filter((r: any) => r._id !== id)
      );

      alert("Rendez-vous annulé");
    } catch (err: any) {
      alert(err.response?.data?.message || "Erreur annulation");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-pink-50">
        <p className="text-gray-500">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-pink-50 py-10 px-4">

      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Mes rendez-vous
            </h1>

            <p className="text-gray-500 mt-1">
              Gérez vos consultations médicales
            </p>
          </div>

          {/* BACK */}
          <button
            onClick={() => navigate("/")}
            className="
              bg-white/80 backdrop-blur
              border border-white/60
              hover:border-cyan-400
              hover:text-cyan-600
              px-5 py-3
              rounded-2xl
              font-medium
              transition
              shadow-sm
            "
          >
            ← Retour aux praticiens
          </button>

        </div>

        {/* EMPTY */}
        {rdvs.length === 0 && (
          <div className="
            bg-white/80 backdrop-blur
            rounded-3xl
            shadow-sm
            border border-white/60
            p-10 text-center
          ">

            <div className="text-5xl mb-4">📅</div>

            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Aucun rendez-vous
            </h2>

            <p className="text-gray-500 mb-6">
              Vous n'avez encore réservé aucune consultation.
            </p>

            <button
              onClick={() => navigate("/")}
              className="
                bg-cyan-500
                hover:bg-cyan-600
                text-white
                px-6 py-3
                rounded-2xl
                font-medium
                transition
              "
            >
              Réserver un rendez-vous
            </button>

          </div>
        )}

        {/* LIST */}
        <div className="grid gap-5">

          {rdvs.map((r: any) => (

            <div
              key={r._id}
              className="
                bg-white/80 backdrop-blur
                rounded-3xl
                shadow-sm
                border border-white/60
                p-6
                hover:shadow-lg
                transition
              "
            >

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* INFO */}
                <div className="flex items-start gap-4">

                  <div className="
                    w-16 h-16
                    rounded-2xl
                    bg-cyan-100
                    flex items-center justify-center
                    text-2xl
                  ">
                    👩‍⚕️
                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-gray-800">
                      Dr. {r.praticienId?.prenom} {r.praticienId?.nom}
                    </h2>

                    <p className="text-cyan-600 font-medium mt-1">
                      {r.praticienId?.specialite}
                    </p>

                    <div className="mt-4 flex flex-col gap-1 text-sm text-gray-500">

                      <p>📅 {r.date}</p>
                      <p>⏰ {r.heureDebut} - {r.heureFin}</p>

                    </div>

                    {r.motif && (
                      <div className="
                        mt-4
                        bg-white/60
                        border border-white/50
                        rounded-2xl
                        p-4
                      ">
                        <p className="text-sm text-gray-500 mb-1">Motif</p>
                        <p className="text-gray-700">{r.motif}</p>
                      </div>
                    )}

                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col sm:flex-row gap-3">

                  <button
                    onClick={() => navigate(`/rdv/edit/${r._id}`)}
                    className="
                      bg-cyan-500
                      hover:bg-cyan-600
                      text-white
                      px-5 py-3
                      rounded-2xl
                      font-medium
                      transition
                    "
                  >
                    Modifier
                  </button>

                  <button
                    onClick={() => handleCancel(r._id)}
                    className="
                      bg-pink-500
                      hover:bg-pink-600
                      text-white
                      px-5 py-3
                      rounded-2xl
                      font-medium
                      transition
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