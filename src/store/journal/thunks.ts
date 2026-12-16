import { collection, deleteDoc, doc, setDoc } from "firebase/firestore/lite";
import { FirebaseDB } from "../../firebase/config";
import {
  addNewEmptyNote,
  deleteNoteById,
  savingNewNote,
  setActiveNote,
  setNotes,
  setPhotosToActiveNote,
  setSaving,
  updateNote,
  type Note,
} from "./journalSlice";
import type { AppThunk } from "../store";
import { fileUpload, loadNotes } from "../../helpers";

export const startNewNote = (): AppThunk => {
  return async (dispatch, getState) => {
    dispatch(savingNewNote());

    const { uid } = getState().auth;

    const emptyNote: Omit<Note, "id"> = {
      title: "",
      body: "",
      date: new Date().getTime(),
      imageUrls: [],
    };

    const newDoc = doc(collection(FirebaseDB, `${uid}/journal/notes`));
    await setDoc(newDoc, emptyNote);

    const newNote: Note = { ...emptyNote, id: newDoc.id };

    dispatch(addNewEmptyNote(newNote));
    dispatch(setActiveNote(newNote));
  };
};

export const startLoadingNotes = (): AppThunk => {
  return async (dispatch, getState) => {
    const { uid } = getState().auth;

    if (!uid) throw new Error("El uid del usuario no existe");
    const notes = await loadNotes(uid);

    dispatch(setNotes(notes));
  };
};

export const startSaveNote = (): AppThunk => {
  return async (dispatch, getState) => {
    const { uid } = getState().auth;
    const { active: note } = getState().journal;
    if (!note) return;

    dispatch(setSaving());

    const { id, ...noteToFirestore } = note;

    const docRef = doc(FirebaseDB, `${uid}/journal/notes/${id}`);
    await setDoc(docRef, noteToFirestore, { merge: true });

    dispatch(updateNote(note));
  };
};

export const startUploadingFiles = (files: FileList | File[] = []): AppThunk => {
  return async (dispatch) => {
    dispatch(setSaving());

    // await fileUpload(files[0]);
    const fileUploadPromises: Promise<string | null>[] = [];
    for (const file of files) {
      fileUploadPromises.push(fileUpload(file));
    }

    // fileUpload retorna null cuando falla la subida
    const photoUrls = (await Promise.all(fileUploadPromises)).filter(
      (url) => url !== null,
    );

    dispatch(setPhotosToActiveNote(photoUrls));
  };
};

export const startDeletingNote = (): AppThunk => {
  return async (dispatch, getState) => {
    const { uid } = getState().auth;
    const { active: note } = getState().journal;
    if (!note) return;

    const docRef = doc(FirebaseDB, `${uid}/journal/notes/${note.id}`);
    await deleteDoc(docRef);

    dispatch(deleteNoteById(note.id));
  };
};
