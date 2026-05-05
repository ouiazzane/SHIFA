import { useEffect, useState } from "react";
import { getPractitioners } from "../../services/practitionerService";
import PractitionerCard from "./PractitionerCard";

const PractitionerList = () => {
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPractitioners()
      .then((res) => setData(res.data))
      .catch(() => alert("Erreur chargement"));
  }, []);

  const filtered = data.filter((p) =>
    `${p.nom} ${p.prenom}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header avec décoration */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl shadow-lg mb-6">
            <div className="bg-white rounded-xl px-6 py-2">
              <span className="text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-4xl font-black">
                🩺 Cabinet Médical
              </span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Nos Praticiens
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre équipe de professionnels de santé dévoués à votre bien-être
          </p>
        </div>

        {/* Barre de recherche améliorée */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              className="w-full pl-12 pr-4 py-4 border-0 rounded-2xl shadow-lg bg-white/80 backdrop-blur-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all duration-300 text-gray-700 placeholder-gray-400"
              placeholder="Rechercher un praticien par nom..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Compteur de résultats */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-indigo-600">{filtered.length}</span> praticien{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}
          </p>
          <div className="flex gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-gray-500 bg-white/50 rounded-full px-3 py-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Tous les praticiens
            </span>
          </div>
        </div>

        {/* Grille des praticiens */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white/50 backdrop-blur-sm rounded-2xl">
            <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-500 text-lg">Aucun praticien trouvé</p>
            <p className="text-gray-400 text-sm mt-2">Essayez une autre recherche</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => (
              <PractitionerCard key={p._id} practitioner={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PractitionerList;