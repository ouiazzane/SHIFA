import { useEffect, useState } from "react";
import API from "../../api/axios";
import CalendarPage from "../calendirier/CalendarPage";
import { updateRendezVous } from "../../services/rendezvous.service";

function EditAppointment({ id }: { id: string }) {
  const [rdv, setRdv] = useState<any>(null);
  const [slot, setSlot] = useState<any>(null);
  const [motif, setMotif] = useState("");

  useEffect(() => {
    API.get(`/rendezvous/${id}`).then((res) => {
      setRdv(res.data);
      setMotif(res.data.motif);
    });
  }, [id]);

  const handleUpdate = async () => {
    await updateRendezVous(id, {
      slotId: slot?._id,
      motif,
    });

    alert("RDV modifié");
  };

  if (!rdv) return <p>Loading...</p>;

  return (
    <div>
      <CalendarPage
        practitionerId={rdv.praticienId._id}
        onSlotConfirm={setSlot}
      />

      <textarea
        value={motif}
        onChange={(e) => setMotif(e.target.value)}
      />

      <button onClick={handleUpdate}>
        Modifier
      </button>
    </div>
  );
}

export default EditAppointment;