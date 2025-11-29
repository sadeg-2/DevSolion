import { create } from "zustand";

interface UIState {
  mobileMenuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  contactStatus: "idle" | "loading" | "success";
  setContactStatus: (status: "idle" | "loading" | "success") => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileMenuOpen: false,
  toggleMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  closeMenu: () => set({ mobileMenuOpen: false }),
  contactStatus: "idle",
  setContactStatus: (status) => set({ contactStatus: status }),
}));
