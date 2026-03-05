import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { db } from "./firebase/firebaseConfig";
import { Listing, RentCategory } from "../types/listing";

type SearchListingsInput = {
  city?: string;
  rentCategory?: RentCategory;
};

export const searchListings = async ({ city, rentCategory }: SearchListingsInput): Promise<Listing[]> => {
  const collectionRef = collection(db, "listing_search_index");
  const constraints = [];

  if (city) constraints.push(where("city", "==", city));
  if (rentCategory) constraints.push(where("rentCategory", "==", rentCategory));

  const snapshot = await getDocs(query(collectionRef, ...constraints, limit(20)));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Listing[];
};
