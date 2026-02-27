import { create } from "zustand";
import type { Character } from "@/lib/api/types";

interface CharacterState {
  selectedIds: number[];
  toggleSelected: (c: Character) => void;
  isSelected: (id: number) => boolean;
  clear: () => void;
}

export const useCharacterStore = create<CharacterState>((set, get) => ({
  selectedIds: [],
  toggleSelected: (c) =>
    set((state) => {
      const exists = state.selectedIds.includes(c.id);
      return {
        selectedIds: exists
          ? state.selectedIds.filter((id) => id !== c.id)
          : [...state.selectedIds, c.id],
      };
    }),
  isSelected: (id) => get().selectedIds.includes(id),
  clear: () => set({ selectedIds: [] }),
}));
