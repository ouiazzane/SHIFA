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
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">
          Ajouter une disponibilité
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* ERROR MESSAGE */}
          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full border rounded-2xl px-4 py-3"
          />

          <input
            type="time"
            value={heureDebut}
            onChange={(e) => setHeureDebut(e.target.value)}
            required
            className="w-full border rounded-2xl px-4 py-3"
          />

          <input
            type="time"
            value={heureFin}
            onChange={(e) => setHeureFin(e.target.value)}
            required
            className="w-full border rounded-2xl px-4 py-3"
          />

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={closeModal}
              className="px-5 py-3 rounded-2xl bg-gray-200"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="px-5 py-3 rounded-2xl bg-cyan-500 text-white"
            >
              Ajouter
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default AddSlotModal;