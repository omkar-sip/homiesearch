export type RentCategory = "budget" | "mid" | "premium";
export type DistanceTag = "under_1km" | "under_2km" | "under_5km";

export type Listing = {
  id: string;
  title: string;
  ownerId: string;
  city: string;
  area: string;
  rent: number;
  rentCategory: RentCategory;
  amenities: string[];
  distanceTags: DistanceTag[];
  images: string[];
  createdAt: string;
};
