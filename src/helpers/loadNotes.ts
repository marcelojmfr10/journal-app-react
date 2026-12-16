import { collection, getDocs } from "firebase/firestore/lite";
import { FirebaseDB } from "../firebase/config";
import type { Note } from "../store/journal/journalSlice";

export const loadNotes = async (uid = ""): Promise<Note[]> => {
  if (!uid) throw new Error("El uid del usuario no existe");

  const collectionRef = collection(FirebaseDB, `${uid}/journal/notes`);
  const docs = await getDocs(collectionRef);

  const notes: Note[] = [];
  docs.forEach((doc) => {
    notes.push({
      id: doc.id,
      ...(doc.data() as Omit<Note, "id">),
    });
  });

  return notes;
};
