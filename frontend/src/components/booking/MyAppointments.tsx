import { useEffect, useState } from "react";
import API from "../../api/axios";
import { cancelRendezVous } from "../../services/rendezvous.service";

function MyAppointments() {
  const [rdvs, setRdvs] = useState<any[]>([]);

  useEffect(() => {
    API.get("/rendezvous/my").then((res) => setRdvs(res.data));
  }, []);

  const handleCancel = async (id: string) => {
    try {
      await cancelRendezVous(id);
      setRdvs((prev) => prev.filter((r: any) => r._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || "Erreur annulation");
    }
  };

  return (
    <div className="p-4">
      {rdvs.map((r: any) => (
        <div key={r._id} className="border p-3 mb-2 rounded">
          <p className="font-semibold">{r.motif}</p>
          <p className="text-sm text-gray-500">{r.date}</p>

          <button
            onClick={() => handleCancel(r._id)}
            className="bg-red-500 text-white px-3 py-1 rounded mt-2"
          >
            Annuler
          </button>
        </div>
      ))}
    </div>
  );
}

export default MyAppointments;