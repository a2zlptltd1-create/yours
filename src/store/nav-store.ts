import { create } from "zustand";

export type PageType = "home" | "shop" | "about" | "contact";

interface NavState {
  currentPage: PageType;
  navigate: (page: PageType) => void;
  searchOpen: boolean;
  searchQuery: string;
  setSearchOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
}

export const useNavStore = create<NavState>((set) => ({
  currentPage: "home",
  navigate: (page) => set({ currentPage: page }),
  searchOpen: false,
  searchQuery: "",
  setSearchOpen: (open) => set({ searchOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
