"use client";
import { create } from "zustand";

export const useCart = create((set, get) => ({
  items: [],

  add: (product) => {
    const exists = get().items.find((i) => i.id === product.id);
    if (exists) {
      set({
        items: get().items.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        ),
      });
    } else {
      set({ items: [...get().items, { ...product, qty: 1 }] });
    }
  },


  remove: (id, force = false) => {
    const items = get().items;
    const existing = items.find((i) => i.id === id);

    if (!existing) return;

    if (force || existing.qty <= 1) {
   
      set({ items: items.filter((i) => i.id !== id) });
    } else {
    
      set({
        items: items.map((i) =>
          i.id === id ? { ...i, qty: i.qty - 1 } : i
        ),
      });
    }
  },

  clear: () => set({ items: [] }),

  total: () =>
    get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
}));
