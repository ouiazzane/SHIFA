import { useState } from "react";
import { createSlot } from "../../services/praticien.service";

type Props = {
  closeModal: () => void;
  refresh: () => void;
};

function AddSlotModal({ closeModal, refresh }: Props) {
  const [date, setDate] = useState("");
  const [heureDebut, setHeureDebut] = useState("");
  const [heureFin, setHeureFin] = useState("");
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // ======================
    // FRONT VALIDATION
    // ======================
    if (!date || !heureDebut || !heureFin) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    if (heureDebut >= heureFin) {
      setError("L'heure de début doit être inférieure à l'heure de fin");
      return;
    }

    try {
      await createSlot({
        date,
        heureDebut,
        heureFin,
      });

      refresh();
      closeModal();
    } catch (err: any) {
      console.log("❌ CREATE SLOT ERROR:", err);

      // ======================
      // SHOW BACKEND ERROR
      // ======================
      const msg =
        err?.response?.data?.error ||
        "Erreur lors de la création du créneau";

      setError(msg);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">

        <div className="bg-gradient-to-r from-sky-400 to-rose-400 p-5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📅</span>
            <h2 className="text-xl font-bold text-white">
              Ajouter une disponibilité
            </h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* ERROR MESSAGE */}
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-sm flex items-start gap-2">
              <span className="text-rose-500">⚠️</span>
              <span className="flex-1">{error}</span>
            </div>
          )}

          <div className="relative">
            <label className="block text-sm font-medium text-slate-600 mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full border border-sky-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent transition-all bg-white text-slate-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1.5">
                Heure début
              </label>
              <input
                type="time"
                value={heureDebut}
                onChange={(e) => setHeureDebut(e.target.value)}
                required
                className="w-full border border-sky-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent transition-all bg-white text-slate-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1.5">
                Heure fin
              </label>
              <input
                type="time"
                value={heureFin}
                onChange={(e) => setHeureFin(e.target.value)}
                required
                className="w-full border border-sky-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent transition-all bg-white text-slate-700"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-slate-700 font-medium"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-md hover:shadow-lg transition-all font-medium flex items-center gap-2"
            >
              <span>✓</span>
              Ajouter
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddSlotModal;