import { useRDVStore } from "../../services/rdvState";
import CalendarPage from "../calendirier/CalendarPage";
import { createRendezVous } from "../../services/rendezvous.service";

export default function BookingStepper() {
  const {
    practitionerId,
    slot,
    motif,
    setSlot,
    setMotif,
    reset,
  } = useRDVStore();

  const handleConfirm = async () => {
    if (!practitionerId || !slot) return;

    try {
      await createRendezVous({
        praticienId: practitionerId,
        slotId: slot._id,
        motif,
      });

      alert("RDV créé avec succès");
      reset();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Erreur serveur");
    }
  };

  return (
    <div>
      {/* STEP 2: Calendar */}
      <CalendarPage
        practitionerId={practitionerId || ""}
        onSlotConfirm={(s) => setSlot(s)}
      />

      {/* STEP 3 */}
      {slot && (
        <div className="p-4 bg-white shadow mt-4 rounded-xl">
          <textarea
            placeholder="Motif..."
            className="w-full border p-2"
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
          />

          <button
            onClick={handleConfirm}
            className="bg-blue-600 text-white px-4 py-2 mt-3 rounded"
          >
            Confirmer RDV
          </button>
        </div>
      )}
    </div>
  );
}