import API from "../api/axios";

export const getPractitioners = () => {
  return API.get("/practitioners");
};

export const getPractitionerById = (id: string) => {
  return API.get(`/practitioners/${id}`);
};

// ✅ GET SLOTS
export const getSlots = (id: string, date?: string) => {

  // si aucune date → aujourd’hui
  const selectedDate =
    date || new Date().toISOString().split("T")[0];

  return API.get(
    `/slots?practitionerId=${id}&date=${selectedDate}`
  );
};