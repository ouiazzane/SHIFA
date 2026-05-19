import {
  useEffect,
  useState,
} from "react";

import {
  getSlots,
  updateSlotStatus,
  deleteSlot,
} from "../../services/praticien.service";

import AddSlotModal from "./AddSlotModal";

function Disponibilites() {

  const [slots, setSlots] =
    useState<any[]>([]);

  const [date, setDate] =
    useState("");

  const [showModal,
    setShowModal] =
    useState(false);

  const practitionerId =
    localStorage.getItem("userId") ||
    "";

  useEffect(() => {
    fetchSlots();
  }, [date]);

  const fetchSlots = async () => {

    try {

      const data =
        await getSlots(
          practitionerId,
          date
        );

      setSlots(data);

    } catch (err) {
      console.log(err);
    }
  };

  const handleBlock = async (
    id: string,
    statut: string
  ) => {

    await updateSlotStatus(
      id,
      statut
    );

    fetchSlots();
  };

  const handleDelete = async (
    id: string
  ) => {

    await deleteSlot(id);

    fetchSlots();
  };

  return (
    <div className="space-y-8">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Mes Disponibilités
          </h1>

          <p className="text-gray-500 mt-1">
            Gestion des créneaux médicaux
          </p>

        </div>

        <div className="flex gap-4">

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
            className="border border-gray-200 rounded-2xl px-5 py-3 shadow-sm"
          />

          <button
            onClick={() =>
              setShowModal(true)
            }
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-3 rounded-2xl transition"
          >
            Ajouter
          </button>

        </div>

      </div>

      {showModal && (
        <AddSlotModal
          closeModal={() =>
            setShowModal(false)
          }
          refresh={fetchSlots}
        />
      )}

      <div className="bg-white rounded-3xl shadow-xl p-8 overflow-x-auto border border-gray-100">

        <table className="w-full">

          <thead>

            <tr className="border-b border-gray-200">

              <th className="text-left py-4">
                Date
              </th>

              <th className="text-left py-4">
                Début
              </th>

              <th className="text-left py-4">
                Fin
              </th>

              <th className="text-left py-4">
                Statut
              </th>

              <th className="text-left py-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {slots.map((slot) => (

              <tr
                key={slot._id}
                className="border-b hover:bg-slate-50 transition"
              >

                <td className="py-4">
                  {new Date(
                    slot.date
                  ).toLocaleDateString()}
                </td>

                <td className="py-4">
                  {slot.heureDebut}
                </td>

                <td className="py-4">
                  {slot.heureFin}
                </td>

                <td className="py-4">

                  <span
                    className={`px-4 py-1 rounded-full text-sm text-white font-medium
                    ${
                      slot.statut ===
                      "libre"
                        ? "bg-green-500"
                        : slot.statut ===
                          "bloqué"
                        ? "bg-gray-500"
                        : "bg-red-500"
                    }`}
                  >

                    {slot.statut}

                  </span>

                </td>

                <td className="py-4 flex gap-3">

                  {slot.statut !==
                    "réservé" && (
                    <>

                      <button
                        onClick={() =>
                          handleBlock(
                            slot._id,
                            slot.statut ===
                              "bloqué"
                              ? "libre"
                              : "bloqué"
                          )
                        }
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl transition"
                      >

                        {slot.statut ===
                        "bloqué"
                          ? "Débloquer"
                          : "Bloquer"}

                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            slot._id
                          )
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                      >
                        Supprimer
                      </button>

                    </>
                  )}

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default Disponibilites;