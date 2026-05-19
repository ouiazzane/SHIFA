import { useEffect, useState } from "react";
import {
  getSlots,
  updateSlotStatus,
  deleteSlot,
} from "../../services/praticien.service";

import AddSlotModal from "./AddSlotModal";

function Disponibilites() {
  const [slots, setSlots] = useState<any[]>([]);
  const [date, setDate] = useState("");
  const [showModal, setShowModal] = useState(false);

  // ✅ FIX: correct user parsing
  const user = JSON.parse(localStorage.getItem("user") || "{}");
const practitionerId = user?._id || user?.id || "";

  // ======================
  // FETCH SLOTS
  // ======================
const fetchSlots = async () => {

  console.log("USER:", user);
  console.log("PRACTITIONER ID:", practitionerId);
  console.log("DATE:", date);

  // ❌ نحيدو date من الشرط
  if (!practitionerId) {

    console.log("❌ NO PRACTITIONER ID");

    setSlots([]);

    return;
  }

  try {

    console.log("🚀 CALLING API...");

    const data = await getSlots(
      practitionerId,
      date
    );

    console.log("✅ SLOTS RESPONSE:", data);

    setSlots(data);

  } catch (err) {

    console.log("❌ ERROR:", err);

    setSlots([]);
  }
};

  useEffect(() => {
    fetchSlots();
  }, [date, practitionerId]);

  // ======================
  // UPDATE STATUS
  // ======================
  const handleBlock = async (id: string, currentStatus: string) => {
    try {
      await updateSlotStatus(
        id,
        currentStatus === "bloqué" ? "libre" : "bloqué"
      );
      fetchSlots();
    } catch (err) {
      console.log("❌ UPDATE ERROR:", err);
    }
  };

  // ======================
  // DELETE SLOT
  // ======================
  const handleDelete = async (id: string) => {
    try {
      await deleteSlot(id);
      fetchSlots();
    } catch (err) {
      console.log("❌ DELETE ERROR:", err);
    }
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border rounded-2xl px-5 py-3"
        />

        <button
          onClick={() => setShowModal(true)}
          className="bg-cyan-500 text-white px-5 py-3 rounded-2xl"
        >
          Ajouter disponibilité
        </button>
      </div>

      {/* MODAL */}
      {showModal && (
        <AddSlotModal
          closeModal={() => setShowModal(false)}
          refresh={fetchSlots}
        />
      )}

      {/* TABLE */}
      <div className="bg-white rounded-3xl shadow-xl p-6">
        <table className="w-full">
          <thead>
            <tr className="text-left">
              <th>Date</th>
              <th>Début</th>
              <th>Fin</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {slots.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  Aucun créneau disponible
                </td>
              </tr>
            ) : (
              slots.map((slot) => (
                <tr key={slot._id} className="border-t">
                  <td>
                    {new Date(slot.date).toLocaleDateString()}
                  </td>

                  <td>{slot.heureDebut}</td>
                  <td>{slot.heureFin}</td>
                  <td>{slot.statut}</td>

                  <td className="flex gap-3">
                    <button
                      onClick={() =>
                        handleBlock(slot._id, slot.statut)
                      }
                      className="bg-yellow-500 text-white px-3 py-1 rounded-xl"
                    >
                      Bloquer
                    </button>

                    <button
                      onClick={() => handleDelete(slot._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-xl"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Disponibilites;