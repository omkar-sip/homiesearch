import { create } from "zustand";
import { DistanceTag, RentCategory } from "../types/listing";

type SearchState = {
  query: string;
  city: string;
  selectedCollege: string;
  rentCategory: RentCategory | null;
  filters: string[];
  distanceTag: DistanceTag | null;
  setQuery: (query: string) => void;
  setCity: (city: string) => void;
  setSelectedCollege: (selectedCollege: string) => void;
  setRentCategory: (rentCategory: RentCategory | null) => void;
  setFilters: (filters: string[]) => void;
  setDistanceTag: (distanceTag: DistanceTag | null) => void;
};

export const useSearchStore = create<SearchState>((set) => ({
  query: "",
  city: "",
  selectedCollege: "",
  rentCategory: null,
  filters: [],
  distanceTag: null,
  setQuery: (query) => set({ query }),
  setCity: (city) => set({ city }),
  setSelectedCollege: (selectedCollege) => set({ selectedCollege }),
  setRentCategory: (rentCategory) => set({ rentCategory }),
  setFilters: (filters) => set({ filters }),
  setDistanceTag: (distanceTag) => set({ distanceTag }),
}));
