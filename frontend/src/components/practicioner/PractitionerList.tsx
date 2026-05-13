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
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-pink-50">

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">

          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Nos Praticiens
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre équipe de professionnels de santé dévoués à votre bien-être
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">

          <div className="relative group">

            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400 group-focus-within:text-cyan-500 transition-colors"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <input
              className="
                w-full pl-12 pr-4 py-4
                border-0 rounded-2xl
                shadow-lg
                bg-white/80 backdrop-blur-xl
                focus:bg-white
                focus:ring-2 focus:ring-cyan-400
                transition-all duration-300
                text-gray-700 placeholder-gray-400
              "
              placeholder="Rechercher un praticien par nom..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-cyan-500"
              >
                ✕
              </button>
            )}

          </div>
        </div>

        {/* Counter */}
        <div className="flex justify-between items-center mb-6">

          <p className="text-sm text-gray-600">
            <span className="font-semibold text-cyan-600">
              {filtered.length}
            </span>{" "}
            praticien{filtered.length !== 1 ? "s" : ""} trouvé{filtered.length !== 1 ? "s" : ""}
          </p>

          <span className="
            inline-flex items-center gap-1
            text-xs text-gray-500
            bg-white/60 backdrop-blur
            rounded-full px-3 py-1
          ">
            Tous les praticiens
          </span>

        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="
            text-center py-16
            bg-white/50 backdrop-blur-xl
            rounded-2xl
          ">
            <p className="text-gray-500 text-lg">
              Aucun praticien trouvé
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Essayez une autre recherche
            </p>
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