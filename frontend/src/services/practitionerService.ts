import API from "../api/axios";

export const getPractitioners = () => {
  return API.get("/practitioners");
};

export const getPractitionerById = (id: string) => {
  return API.get(`/practitioners/${id}`);
};

// ✅ FIX IMPORTANT : backend utilise "praticien"
// ✅ صحيح
export const getSlots = (id: string, date: string) => {
  return API.get(`/slots?practitionerId=${id}&date=${date}`);
};