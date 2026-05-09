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

  // Chargement praticien
  useEffect(() => {
    if (id) {
      getPractitionerById(id)
        .then((res) => setP(res.data))
        .catch(() => alert("Erreur chargement praticien"));
    }
  }, [id]);

  // Chargement slots
 useEffect(() => {
  if (id && tab === "slots") {
    const today = new Date();

    const dateFrom = new Date(today);
    const dateTo = new Date();
    dateTo.setDate(today.getDate() + 7); // week view

    getSlots(id, dateFrom.toISOString().split("T")[0])
      .then((res) => {
        setSlots(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }
}, [id, tab]);

  if (!p) return (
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
        
        {/* Bouton retour */}
        <button
          onClick={() => navigate("/")}
          className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Retour à la liste
        </button>

        {/* Carte principale */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Bannière de couleur */}
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
          
          {/* Photo de profil */}
          <div className="relative px-6">
            <div className="absolute -top-16 left-6">
              <div className="rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
                <img
                  src={p.photo}
                  className="w-32 h-32 object-cover rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Informations */}
          <div className="px-6 pb-6 pt-20">
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Dr. {p.prenom} {p.nom}
                </h2>
                
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {p.specialite}
                  </span>
                  
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {p.anneesExperience} ans d'expérience
                  </span>
                </div>
              </div>

              {/* Badge Numéro Ordre */}
              <div className="bg-gray-100 rounded-xl px-4 py-2 text-center">
                <p className="text-xs text-gray-500">N° Ordre des médecins</p>
                <p className="text-lg font-mono font-bold text-gray-700">{p.numeroOrdre}</p>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-6 bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                À propos du praticien
              </h3>
              <p className="text-gray-700 leading-relaxed">{p.bio}</p>
            </div>

            {/* Navigation des onglets */}
            <div className="mt-8 border-b border-gray-200">
              <div className="flex gap-6">
                <button
                  onClick={() => navigate(`/practitioners/${p._id}`)}
                  className={`pb-3 font-medium transition-colors ${
                    tab !== "slots"
                      ? "text-indigo-600 border-b-2 border-indigo-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Informations
                </button>
                <button
                  onClick={() => navigate(`/practitioners/${p._id}?tab=slots`)}
                  className={`pb-3 font-medium transition-colors flex items-center gap-2 ${
                    tab === "slots"
                      ? "text-indigo-600 border-b-2 border-indigo-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Disponibilités
                </button>
              </div>
            </div>

            {/* Disponibilités */}
            {tab === "slots" && (
              <div className="mt-6">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                      📅 Créneaux disponibles
                    </h3>
                    <div className="text-sm text-gray-600">
                      {slots.length} créneau{slots.length !== 1 ? 'x' : ''}
                    </div>
                  </div>

                  {slots.length === 0 ? (
                    <div className="text-center py-8 bg-white rounded-xl">
                      <svg className="w-16 h-16 mx-auto text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-gray-500 font-medium">Aucun créneau disponible</p>
                      <p className="text-gray-400 text-sm mt-1">Veuillez revenir plus tard</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {slots.map((s, index) => (
                        <div
                          key={s._id}
                          className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-indigo-500 transform hover:-translate-x-1"
                        >
                          <div className="flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                <span className="text-indigo-600 font-bold">{index + 1}</span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800">
                                  {s.heureDebut} → {s.heureFin}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">Durée: 30 minutes</p>
                              </div>
                            </div>
                            
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                              s.statut === "Disponible" 
                                ? "bg-green-100 text-green-700" 
                                : "bg-yellow-100 text-yellow-700"
                            }`}>
                              <div className={`w-2 h-2 rounded-full ${
                                s.statut === "Disponible" ? "bg-green-500" : "bg-yellow-500"
                              }`}></div>
                              {s.statut}
                            </span>

                            {s.statut === "Disponible" && (
                              <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
                                Réserver
                              </button>
                            )}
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