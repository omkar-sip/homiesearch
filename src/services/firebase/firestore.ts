import { collection, getDocs, query } from "firebase/firestore";
import { db } from "./firebaseConfig";

export const getCollectionDocs = async (collectionName: string) => {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(query(collectionRef));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
