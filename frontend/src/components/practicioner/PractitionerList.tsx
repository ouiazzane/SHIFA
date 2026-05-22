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
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50">

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">

          <div className="inline-flex items-center justify-center mb-4">
            <div className="bg-gradient-to-br from-sky-400 to-sky-300 p-3 rounded-2xl shadow-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-slate-800 mb-3 tracking-tight">
            Nos Praticiens
          </h1>

          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Découvrez notre équipe de professionnels de santé dévoués à votre bien-être
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">

          <div className="relative group">

            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-sky-300 group-focus-within:text-sky-500 transition-colors"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <input
              className="
                w-full pl-12 pr-12 py-4
                border-2 border-sky-100
                rounded-2xl
                shadow-md
                bg-white
                focus:bg-white
                focus:ring-2 focus:ring-sky-300 focus:border-sky-300
                transition-all duration-300
                text-slate-700 placeholder:text-slate-400
                focus:outline-none
              "
              placeholder="Rechercher un praticien par nom..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-sky-500 transition-colors"
              >
                ✕
              </button>
            )}

          </div>
        </div>

        {/* Counter */}
        <div className="flex justify-between items-center mb-8">

          <p className="text-sm text-slate-500">
            <span className="font-semibold text-sky-600 text-base">
              {filtered.length}
            </span>{" "}
            praticien{filtered.length !== 1 ? "s" : ""} trouvé{filtered.length !== 1 ? "s" : ""}
          </p>

          <span className="
            inline-flex items-center gap-1.5
            text-xs text-sky-500 font-medium
            bg-sky-50
            rounded-full px-3 py-1.5
            border border-sky-100
          ">
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
            Tous les praticiens
          </span>

        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="
            text-center py-16
            bg-white/80 backdrop-blur-sm
            rounded-2xl
            border border-sky-100
            shadow-lg
          ">
            <div className="text-5xl mb-4">👩‍⚕️</div>
            <p className="text-slate-500 text-lg font-medium">
              Aucun praticien trouvé
            </p>
            <p className="text-slate-400 text-sm mt-2">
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