import { create } from "zustand";
import { Listing } from "../types/listing";

type ListingState = {
  listings: Listing[];
  selectedListing: Listing | null;
  loading: boolean;
  setListings: (listings: Listing[]) => void;
  setSelectedListing: (listing: Listing | null) => void;
  setLoading: (loading: boolean) => void;
};

export const useListingStore = create<ListingState>((set) => ({
  listings: [],
  selectedListing: null,
  loading: false,
  setListings: (listings) => set({ listings }),
  setSelectedListing: (selectedListing) => set({ selectedListing }),
  setLoading: (loading) => set({ loading }),
}));
