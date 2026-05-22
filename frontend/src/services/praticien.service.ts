import API from "../api/axios";

// ============================
// DASHBOARD
// ============================
export const getStats = async () => {
  const res = await API.get("/praticien/stats");
  return res.data;
};

// ============================
// PLANNING
// ============================
export const getPlanning = async (date?: string) => {
  const params: any = {};

  // ✅ évite "?date=" vide (CAUSE DE BUG CHEZ TOI)
  if (date?.trim()) {
    params.date = date;
  }

  const res = await API.get("/praticien/planning", { params });

  return res.data;
};

// ============================
// SLOTS
// ============================
export const getSlots = async (
  practitionerId: string,
  date?: string
) => {

  if (!practitionerId) {
    return [];
  }

  const params: any = {
    practitionerId,
  };

  // ✅ date اختيارية
  if (date?.trim()) {
    params.date = date;
  }

  const res = await API.get("/slots", {
    params,
  });

  return res.data;
};

// ============================
// CREATE SLOT
// ============================
export const createSlot = async (data: {
  date: string;
  heureDebut: string;
  heureFin: string;
}) => {
  const res = await API.post("/slots", data);
  return res.data;
};

// ============================
// UPDATE SLOT STATUS
// ============================
export const updateSlotStatus = async (
  id: string,
  statut: string
) => {
  const res = await API.put(`/slots/${id}`, { statut });
  return res.data;
};
// ============================
// UPDATE SLOT (date + heures)
// ============================
export const updateSlot = async (
  id: string,
  data: {
    date?: string;
    heureDebut?: string;
    heureFin?: string;
  }
) => {
  const res = await API.put(`/slots/${id}`, data);
  return res.data;
};

// ============================
// DELETE SLOT
// ============================
export const deleteSlot = async (id: string) => {
  const res = await API.delete(`/slots/${id}`);
  return res.data;
};