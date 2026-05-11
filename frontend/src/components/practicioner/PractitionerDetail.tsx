import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  getPractitionerById,
  getSlots,
} from "../../services/practitionerService";

const PractitionerDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [p, setP] = useState<any>(null);
  const [slots, setSlots] = useState<any[]>([]);

  const tab = new URLSearchParams(location.search).get("tab");

  // ✅ Chargement praticien
  useEffect(() => {
    if (id) {
      getPractitionerById(id)
        .then((res) => setP(res.data))
        .catch((err) => {
          console.log(err);
          alert("Erreur chargement praticien");
        });
    }
  }, [id]);

  // ✅ Chargement slots (FIX IMPORTANT ICI)
  useEffect(() => {
    if (id && tab === "slots") {

      const today = new Date().toISOString().split("T")[0];

      // 🔥 FIX : backend utilise "practitionerId"
      getSlots(id, today)
        .then((res) => {
          console.log("SLOTS DATA:", res.data); // debug important
          setSlots(res.data);
        })
        .catch((err) => {
          console.log("Slots error:", err.response?.data || err.message);
          alert("Erreur slots");
        });
    }
  }, [id, tab]);

  if (!p)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Retour */}
        <button
          onClick={() => navigate("/")}
          className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Retour à la liste
        </button>

        {/* Carte */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

          <div className="relative px-6">
            <div className="absolute -top-16 left-6">
              <div className="rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
                <img src={p.photo} className="w-32 h-32 object-cover rounded-full" />
              </div>
            </div>
          </div>

          <div className="px-6 pb-6 pt-20">

            <div className="flex justify-between items-start flex-wrap gap-4">

              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Dr. {p.prenom} {p.nom}
                </h2>

                <div className="flex flex-wrap gap-3 mb-4">

                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                    {p.specialite}
                  </span>

                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {p.anneesExperience} ans d'expérience
                  </span>

                </div>
              </div>

              <div className="bg-gray-100 rounded-xl px-4 py-2 text-center">
                <p className="text-xs text-gray-500">N° Ordre</p>
                <p className="text-lg font-mono font-bold">{p.numeroOrdre}</p>
              </div>

            </div>

            {/* Tabs */}
            <div className="mt-8 border-b border-gray-200">

              <div className="flex gap-6">

                <button
                  onClick={() => navigate(`/practitioners/${p._id}`)}
                  className={`pb-3 ${
                    tab !== "slots"
                      ? "text-indigo-600 border-b-2 border-indigo-600"
                      : "text-gray-500"
                  }`}
                >
                  Informations
                </button>

                <button
                  onClick={() =>
                    navigate(`/practitioners/${p._id}?tab=slots`)
                  }
                  className={`pb-3 ${
                    tab === "slots"
                      ? "text-indigo-600 border-b-2 border-indigo-600"
                      : "text-gray-500"
                  }`}
                >
                  Disponibilités
                </button>

              </div>
            </div>

            {/* Slots */}
            {tab === "slots" && (
              <div className="mt-6">

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">

                  <h3 className="text-xl font-bold mb-5">
                    📅 Disponibilités
                  </h3>

                  {slots.length === 0 ? (
                    <div className="bg-white p-8 text-center rounded-xl">
                      Aucun créneau disponible
                    </div>
                  ) : (
                    <div className="space-y-3">

                      {slots.map((s) => (

                        <div key={s._id} className="bg-white p-4 rounded-xl border-l-4 border-indigo-500">

                          <div className="flex justify-between items-center">

                            <div>
                              <p className="font-semibold">
                                {s.heureDebut} → {s.heureFin}
                              </p>

                              <p className="text-sm text-gray-500">
                                {new Date(s.date).toLocaleDateString("fr-FR")}
                              </p>
                            </div>

                            <span className={`px-3 py-1 rounded-full text-xs ${
                              s.statut === "libre"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}>
                              {s.statut}
                            </span>

                          </div>

                        </div>

                      ))}

                    </div>
                  )}

                </div>

              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default PractitionerDetail;