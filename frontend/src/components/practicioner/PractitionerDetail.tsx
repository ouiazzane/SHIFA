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
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-sky-200 border-t-sky-500 mb-4"></div>
          <p className="text-sky-600 font-medium">Chargement...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Retour */}
        <button
          onClick={() => navigate("/praticiens")}
          className="mb-6 inline-flex items-center gap-2 text-slate-500 hover:text-sky-600 transition group bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm"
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
          bg-white
          border border-sky-100
          rounded-2xl
          shadow-lg
          overflow-hidden
        ">

          {/* HEADER TOP */}
          <div className="h-32 bg-gradient-to-r from-sky-400 to-rose-400"></div>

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
                <h2 className="text-3xl font-bold text-slate-800 mb-2">
                  Dr. {p.prenom} {p.nom}
                </h2>

                <div className="flex flex-wrap gap-3 mb-4">

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-100 text-sky-700 rounded-full text-sm font-medium">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {p.specialite}
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-100 text-rose-600 rounded-full text-sm font-medium">
                    <span>📅</span>
                    {p.anneesExperience} ans d'expérience
                  </span>

                </div>
              </div>

              <div className="bg-sky-50 rounded-xl px-4 py-2 text-center border border-sky-100">
                <p className="text-xs text-sky-500 font-medium">N° Ordre</p>
                <p className="text-lg font-mono font-bold text-sky-600">
                  {p.numeroOrdre}
                </p>
              </div>

            </div>

            {/* Tabs */}
            <div className="mt-8 border-b border-sky-100">

              <div className="flex gap-6">

                <button
                  onClick={() => navigate(`/practitioners/${p._id}`)}
                  className={`pb-3 transition-all flex items-center gap-2 ${
                    tab !== "slots"
                      ? "text-sky-600 border-b-2 border-sky-600 font-semibold"
                      : "text-slate-500 hover:text-sky-500"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Informations
                </button>

                <button
                  onClick={() =>
                    navigate(`/practitioners/${p._id}?tab=slots`)
                  }
                  className={`pb-3 transition-all flex items-center gap-2 ${
                    tab === "slots"
                      ? "text-sky-600 border-b-2 border-sky-600 font-semibold"
                      : "text-slate-500 hover:text-sky-500"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Disponibilités
                </button>

              </div>
            </div>

            {/* Slots */}
            {tab === "slots" && (
              <div className="mt-6">

                <div className="bg-gradient-to-br from-sky-50 to-rose-50 rounded-xl p-6 border border-sky-100">

                  <h3 className="text-xl font-bold mb-5 text-slate-800 flex items-center gap-2">
                    <span>📅</span>
                    Disponibilités
                  </h3>

                  {slots.length === 0 ? (
                    <div className="bg-white p-8 text-center rounded-xl text-slate-400 border border-sky-100">
                      <span className="text-4xl block mb-2">📆</span>
                      Aucun créneau disponible
                    </div>
                  ) : (
                    <div className="space-y-3">

                      {slots.map((s) => (

                        <div
                          key={s._id}
                          className="bg-white p-4 rounded-xl border-l-4 border-sky-400 shadow-sm hover:shadow-md transition-all"
                        >

                          <div className="flex justify-between items-center flex-wrap gap-3">

                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sky-400">⏰</span>
                                <p className="font-semibold text-slate-800">
                                  {s.heureDebut} → {s.heureFin}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-sky-400">📅</span>
                                <p className="text-sm text-slate-500">
                                  {new Date(s.date).toLocaleDateString("fr-FR", {
                                    weekday: 'long',
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                  })}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                                s.statut === "libre"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-rose-100 text-rose-600"
                              }`}
                            >
                              {s.statut === "libre" ? "✓ Libre" : "🔒 Réservé"}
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