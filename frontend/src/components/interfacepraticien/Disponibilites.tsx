import { useEffect, useState } from "react";
import {
  getSlots,
  updateSlotStatus,
  deleteSlot,
  updateSlot,
} from "../../services/praticien.service";

import AddSlotModal from "./AddSlotModal";

import { Pencil, Trash2, Ban } from "lucide-react";

function Disponibilites() {
  const [slots, setSlots] = useState<any[]>([]);
  const [date, setDate] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editSlot, setEditSlot] = useState<any>(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const practitionerId = user?._id || user?.id || "";

  // ======================
  // FETCH SLOTS
  // ======================
  const fetchSlots = async () => {
    if (!practitionerId) {
      setSlots([]);
      return;
    }

    try {
      const data = await getSlots(practitionerId, date);
      setSlots(data);
    } catch (err) {
      console.log("ERROR:", err);
      setSlots([]);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, [date, practitionerId]);

  // ======================
  // BLOCK / UNBLOCK
  // ======================
  const handleBlock = async (id: string, currentStatus: string) => {
    await updateSlotStatus(
      id,
      currentStatus === "bloqué" ? "libre" : "bloqué"
    );
    fetchSlots();
  };

  // ======================
  // DELETE
  // ======================
  const handleDelete = async (id: string) => {
    await deleteSlot(id);
    fetchSlots();
  };

  // ======================
  // UPDATE SLOT
  // ======================
  const handleUpdateSlot = async () => {
    await updateSlot(editSlot._id, {
      date: editSlot.date,
      heureDebut: editSlot.heureDebut,
      heureFin: editSlot.heureFin,
    });

    setEditSlot(null);
    fetchSlots();
  };

  // ======================
  // STATUS COLORS
  // ======================
  const getStatusClass = (status: string) => {
    if (status === "libre") return "bg-emerald-100 text-emerald-700";
    if (status === "bloqué") return "bg-sky-100 text-sky-700";
    if (status === "réservé") return "bg-rose-100 text-rose-700";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50 p-6 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/80 backdrop-blur-sm border border-sky-100 rounded-2xl p-5 shadow-md">

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-sky-200 rounded-xl px-5 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent bg-white text-slate-700 shadow-sm"
        />

        <button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-white px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all font-medium"
        >
          Ajouter disponibilité
        </button>
      </div>

      {/* ADD MODAL */}
      {showModal && (
        <AddSlotModal
          closeModal={() => setShowModal(false)}
          refresh={fetchSlots}
        />
      )}

      {/* EDIT MODAL */}
      {editSlot && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-[450px] overflow-hidden">

            <div className="bg-gradient-to-r from-sky-400 to-rose-400 p-5">
              <h2 className="text-xl font-bold text-white">
                Modifier disponibilité
              </h2>
            </div>

            <div className="p-6 space-y-4">
              <input
                type="date"
                value={editSlot.date?.split("T")[0]}
                onChange={(e) =>
                  setEditSlot({ ...editSlot, date: e.target.value })
                }
                className="border border-sky-200 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
              />

              <input
                type="time"
                value={editSlot.heureDebut}
                onChange={(e) =>
                  setEditSlot({ ...editSlot, heureDebut: e.target.value })
                }
                className="border border-sky-200 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
              />

              <input
                type="time"
                value={editSlot.heureFin}
                onChange={(e) =>
                  setEditSlot({ ...editSlot, heureFin: e.target.value })
                }
                className="border border-sky-200 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
              />

              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => setEditSlot(null)}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors text-slate-700 font-medium"
                >
                  Annuler
                </button>

                <button
                  onClick={handleUpdateSlot}
                  className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all font-medium"
                >
                  Sauvegarder
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-lg border border-sky-100 overflow-hidden">

        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="bg-gradient-to-r from-sky-50 to-rose-50 text-slate-700 border-b border-sky-100">
            <tr>
              <th className="p-4 text-left font-semibold">Date</th>
              <th className="p-4 text-left font-semibold">Début</th>
              <th className="p-4 text-left font-semibold">Fin</th>
              <th className="p-4 text-left font-semibold">Statut</th>
              <th className="p-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {slots.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-slate-400">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-4xl">📅</span>
                    <p>Aucun créneau disponible</p>
                  </div>
                </td>
              </tr>
            ) : (
              slots.map((slot) => (
                <tr
                  key={slot._id}
                  className="border-t border-sky-50 hover:bg-sky-50/40 transition-colors"
                >
                  <td className="p-4 text-slate-700 font-medium">
                    {new Date(slot.date).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-slate-600">{slot.heureDebut}</td>
                  <td className="p-4 text-slate-600">{slot.heureFin}</td>

                  {/* STATUS */}
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(
                        slot.statut
                      )}`}
                    >
                      {slot.statut === "libre" && "✓"}
                      {slot.statut === "bloqué" && "🔒"}
                      {slot.statut === "réservé" && "👤"}
                      {slot.statut}
                    </span>
                  </td>

                  {/* ACTIONS ICONS */}
                  <td className="p-4">
                    <div className="flex justify-end gap-3">
                      {/* EDIT */}
                      <button
                        onClick={() => setEditSlot(slot)}
                        disabled={slot.statut === "réservé"}
                        className="text-sky-500 hover:text-sky-700 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
                        title="Modifier"
                      >
                        <Pencil size={18} />
                      </button>

                      {/* BLOCK */}
                      <button
                        onClick={() => handleBlock(slot._id, slot.statut)}
                        className="text-amber-500 hover:text-amber-600 transition-colors"
                        title="Bloquer / Débloquer"
                      >
                        <Ban size={18} />
                      </button>

                      {/* DELETE */}
                      <button
                        onClick={() => handleDelete(slot._id)}
                        className="text-rose-500 hover:text-rose-600 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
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