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

  useEffect(() => {
    if (id && tab === "slots") {
      const today = new Date().toISOString().split("T")[0];

      getSlots(id, today)
        .then((res) => {
          setSlots(res.data);
        })
        .catch((err) => {
          console.log(err.response?.data || err.message);
          alert("Erreur slots");
        });
    }
  }, [id, tab]);

  if (!p)
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Retour */}
        <button
          onClick={() => navigate("/praticiens")}
          className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-cyan-600 transition group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Retour à la liste
        </button>

        {/* Carte */}
        <div className="
          bg-white/80
          backdrop-blur-xl
          border border-white/60
          rounded-3xl
          shadow-2xl
          overflow-hidden
        ">

          {/* HEADER TOP */}
          <div className="h-32 bg-gradient-to-r from-cyan-500 to-pink-500"></div>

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

                  <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm">
                    {p.specialite}
                  </span>

                  <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm">
                    {p.anneesExperience} ans d'expérience
                  </span>

                </div>
              </div>

              <div className="bg-gray-100 rounded-xl px-4 py-2 text-center">
                <p className="text-xs text-gray-500">N° Ordre</p>
                <p className="text-lg font-mono font-bold text-cyan-600">
                  {p.numeroOrdre}
                </p>
              </div>

            </div>

            {/* Tabs */}
            <div className="mt-8 border-b border-gray-200">

              <div className="flex gap-6">

                <button
                  onClick={() => navigate(`/practitioners/${p._id}`)}
                  className={`pb-3 transition ${
                    tab !== "slots"
                      ? "text-cyan-600 border-b-2 border-cyan-600 font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  Informations
                </button>

                <button
                  onClick={() =>
                    navigate(`/practitioners/${p._id}?tab=slots`)
                  }
                  className={`pb-3 transition ${
                    tab === "slots"
                      ? "text-cyan-600 border-b-2 border-cyan-600 font-semibold"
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

                <div className="bg-gradient-to-r from-cyan-50 to-pink-50 rounded-2xl p-6">

                  <h3 className="text-xl font-bold mb-5 text-gray-800">
                    📅 Disponibilités
                  </h3>

                  {slots.length === 0 ? (
                    <div className="bg-white p-8 text-center rounded-xl text-gray-500">
                      Aucun créneau disponible
                    </div>
                  ) : (
                    <div className="space-y-3">

                      {slots.map((s) => (

                        <div
                          key={s._id}
                          className="bg-white p-4 rounded-xl border-l-4 border-cyan-500"
                        >

                          <div className="flex justify-between items-center">

                            <div>
                              <p className="font-semibold text-gray-800">
                                {s.heureDebut} → {s.heureFin}
                              </p>

                              <p className="text-sm text-gray-500">
                                {new Date(s.date).toLocaleDateString("fr-FR")}
                              </p>
                            </div>

                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${
                                s.statut === "libre"
                                  ? "bg-cyan-100 text-cyan-700"
                                  : "bg-pink-100 text-pink-600"
                              }`}
                            >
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