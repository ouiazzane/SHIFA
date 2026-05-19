import API from "../api/axios";

export const getPractitioners = () => {
  return API.get("/practitioners");
};

export const getPractitionerById = (id: string) => {
  return API.get(`/practitioners/${id}`);
};

// ✅ FIX IMPORTANT : backend utilise "praticien"
export const getSlots = (id: string, date: string) => {
  return API.get(`/slots?praticien=${id}&date=${date}`);
};