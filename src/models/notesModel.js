import { NOTE_MAX_LENGTH } from "../utils/constants.js";
import { getNotes, saveNotes } from "./storageModel.js";

export function listNotes() {
  return getNotes().sort((first, second) => second.createdAt.localeCompare(first.createdAt));
}

export function addNote(country, text) {
  const noteText = text.trim();
  if (!country?.code || !noteText) throw new Error("Choose a destination and write a note before saving.");
  if (noteText.length > NOTE_MAX_LENGTH) throw new Error(`Notes must be ${NOTE_MAX_LENGTH} characters or fewer.`);
  const notes = getNotes();
  const note = {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    countryCode: country.code,
    countryName: country.name,
    text: noteText,
    createdAt: new Date().toISOString(),
  };
  saveNotes([note, ...notes]);
  return note;
}

export function deleteNote(noteId) {
  saveNotes(getNotes().filter((note) => note.id !== noteId));
}
