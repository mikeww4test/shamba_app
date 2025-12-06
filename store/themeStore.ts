import { create } from "zustand";
import { Theme } from "@/types";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: () => boolean;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "dark",
  setTheme: (theme: Theme) => set({ theme }),
  isDark: () => {
    const { theme } = get();
    if (theme === "system") {
      return false;
    }
    return theme === "dark";
  },
}));
