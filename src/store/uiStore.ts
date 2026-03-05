import { create } from "zustand";

type UiState = {
  isGlobalLoading: boolean;
  activeModal: string | null;
  setGlobalLoading: (value: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  isGlobalLoading: false,
  activeModal: null,
  setGlobalLoading: (isGlobalLoading) => set({ isGlobalLoading }),
  openModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),
}));
