import { create } from "zustand";
import type { Disponibilite } from "../types/models";

interface RDVState {
  practitionerId: string | null;
  slot: Disponibilite | null;
  motif: string;

  setPractitionerId: (id: string) => void;
  setSlot: (slot: Disponibilite) => void;
  setMotif: (m: string) => void;
  reset: () => void;
}

export const useRDVStore = create<RDVState>((set) => ({
  practitionerId: null,
  slot: null,
  motif: "",

  setPractitionerId: (id) => set({ practitionerId: id }),
  setSlot: (slot) => set({ slot }),
  setMotif: (m) => set({ motif: m }),

  reset: () =>
    set({
      practitionerId: null,
      slot: null,
      motif: "",
    }),
}));