import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("Fluenta-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("Fluenta-theme", theme);
    set({ theme });
  },
}));
