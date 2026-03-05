import { RentCategory } from "../types/listing";

export const getRentCategory = (rent: number): RentCategory => {
  if (rent < 10000) return "budget";
  if (rent < 20000) return "mid";
  return "premium";
};
