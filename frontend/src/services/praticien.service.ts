import API from "../api/axios";

// ============================
// DASHBOARD
// ============================

export const getStats = async () => {
  const res = await API.get("/praticien/stats");
  return res.data;
};

// ============================
// RENDEZ-VOUS
// ============================

export const getPlanning = async (date?: string) => {
  const res = await API.get("/praticien/planning", {
    params: { date },
  });

  return res.data;
};

// ============================
// DISPONIBILITES
// ============================

export const getSlots = async (
  practitionerId: string,
  date: string
) => {
  const res = await API.get("/slots", {
    params: {
      practitionerId,
      date,
    },
  });

  return res.data;
};

export const createSlot = async (data: any) => {
  const res = await API.post("/slots", data);
  return res.data;
};

export const updateSlotStatus = async (
  id: string,
  statut: string
) => {
  const res = await API.put(`/slots/${id}`, {
    statut,
  });

  return res.data;
};

export const deleteSlot = async (id: string) => {
  const res = await API.delete(`/slots/${id}`);
  return res.data;
};