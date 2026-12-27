import { create } from "zustand";

type BoardFiltersState = {
  hideDone: boolean;
  setHideDone: (hideDone: boolean) => void;
};

export const useBoardFiltersStore = create<BoardFiltersState>((set) => ({
  hideDone: false,
  setHideDone: (hideDone) => set({ hideDone }),
}));
