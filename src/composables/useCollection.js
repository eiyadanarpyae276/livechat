// src/composables/useCollection.js
import { ref } from "vue";
import { db } from "../firebase/config";
import { collection as fsCollection, addDoc } from "firebase/firestore";

export default function useCollection(colName) {
  const error = ref(null);
  const colRef = fsCollection(db, colName);

  const addDocToCollection = async (doc) => {
    error.value = null;
    try {
      const docRef = await addDoc(colRef, doc);
      return docRef;
    } catch (err) {
      console.error("Firestore addDoc error:", err);
      error.value = err.message || "Failed to send message";
      return null;
    }
  };

  return { error, addDoc: addDocToCollection };
}
