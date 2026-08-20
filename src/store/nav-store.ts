import { create } from "zustand";

export type PageType = "home" | "shop" | "collections" | "about" | "contact";

const pagePaths: Record<PageType, string> = {
  home: '/',
  shop: '/shop',
  collections: '/collections',
  about: '/our-story',
  contact: '/contact',
};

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
  navigate: (page) => {
    set({ currentPage: page });
    if (typeof window !== 'undefined') {
      window.location.assign(pagePaths[page]);
    }
  },
  searchOpen: false,
  searchQuery: "",
  setSearchOpen: (open) => set({ searchOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
