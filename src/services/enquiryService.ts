import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase/firebaseConfig";

type CreateEnquiryInput = {
  listingId: string;
  name: string;
  phone: string;
  message: string;
};

export const createEnquiry = async (payload: CreateEnquiryInput) => {
  await addDoc(collection(db, "enquiries"), {
    ...payload,
    createdAt: serverTimestamp(),
  });
};
