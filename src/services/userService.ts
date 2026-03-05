import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase/firebaseConfig";
import { AppUser } from "../types/user";

export const getUserById = async (userId: string): Promise<AppUser | null> => {
  const snapshot = await getDoc(doc(db, "users", userId));
  if (!snapshot.exists()) {
    return null;
  }
  return { id: snapshot.id, ...snapshot.data() } as AppUser;
};
