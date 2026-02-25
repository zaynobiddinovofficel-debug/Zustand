import { create } from "zustand";
import { mockAnimals } from "../data/mockAnimals";

export const useAnimalStore = create((set, get) => ({
  items: JSON.parse(localStorage.getItem("animals")) || mockAnimals,
  globalLoading: false,

  setGlobalLoading: (val) => set({ globalLoading: val }),

  addAnimal: (animal) => {
    const newItems = [...get().items, animal];
    localStorage.setItem("animals", JSON.stringify(newItems));
    set({ items: newItems });
  },

  deleteAnimal: (id) => {
    const newItems = get().items.filter(a => a.id !== id);
    localStorage.setItem("animals", JSON.stringify(newItems));
    set({ items: newItems });
  },

  updateAnimal: (updated) => {
    const newItems = get().items.map(a => a.id === updated.id ? updated : a);
    localStorage.setItem("animals", JSON.stringify(newItems));
    set({ items: newItems });
  },
}));