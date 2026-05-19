import { useState } from "react";

import { createSlot } from "../../services/praticien.service";

type Props = {
  closeModal: () => void;
  refresh: () => void;
};

function AddSlotModal({
  closeModal,
  refresh,
}: Props) {

  const [date, setDate] =
    useState("");

  const [heureDebut,
    setHeureDebut] =
    useState("");

  const [heureFin,
    setHeureFin] =
    useState("");

  const handleSubmit = async () => {

    try {

      await createSlot({
        date,
        heureDebut,
        heureFin,
      });

      refresh();

      closeModal();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-[400px] space-y-5">

        <h2 className="text-2xl font-bold text-slate-800">
          Ajouter Disponibilité
        </h2>

        <input
          type="date"
          onChange={(e) =>
            setDate(e.target.value)
          }
          className="w-full border border-gray-200 rounded-2xl px-4 py-3"
        />

        <input
          type="time"
          onChange={(e) =>
            setHeureDebut(
              e.target.value
            )
          }
          className="w-full border border-gray-200 rounded-2xl px-4 py-3"
        />

        <input
          type="time"
          onChange={(e) =>
            setHeureFin(
              e.target.value
            )
          }
          className="w-full border border-gray-200 rounded-2xl px-4 py-3"
        />

        <div className="flex gap-4 pt-3">

          <button
            onClick={handleSubmit}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-3 rounded-2xl w-full transition"
          >
            Ajouter
          </button>

          <button
            onClick={closeModal}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-3 rounded-2xl w-full transition"
          >
            Fermer
          </button>

        </div>

      </div>
    </div>
  );
}

export default AddSlotModal;