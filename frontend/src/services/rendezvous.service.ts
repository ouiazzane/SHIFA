import API from "../api/axios";

// ✅ CREATE RDV
export const createRendezVous = async (data: {
  praticienId: string;
  slotId: string;
  motif: string;
}) => {
  const res = await API.post("/rendezvous", data);
  return res.data;
};

// ✅ GET MY RDV
export const getMyRendezVous = async () => {
  const res = await API.get("/rendezvous/my");
  return res.data;
};

// ✅ GET ONE RDV
export const getRendezVousById = async (id: string) => {
  const res = await API.get(`/rendezvous/${id}`);
  return res.data;
};

// ✅ UPDATE RDV
export const updateRendezVous = async (
  id: string,
  data: {
    slotId?: string;
    motif?: string;
  }
) => {
  const res = await API.put(`/rendezvous/${id}`, data);
  return res.data;
};

// ✅ CANCEL RDV
export const cancelRendezVous = async (id: string) => {
  const res = await API.delete(`/rendezvous/${id}`);
  return res.data;
};