import { addNote, deleteNote, listNotes } from "../models/notesModel.js";
import { getRecentSearches } from "../models/storageModel.js";
import { initializeNotesView, renderNoteDestinations, renderNotes, resetNoteForm } from "../views/notesView.js";
import { showToast } from "../views/uiView.js";

export function createNotesController() {
  let currentCountry = null;
  let knownFavorites = [];
  let knownCountries = [];

  function updateDestinations(favorites = knownFavorites, selectedCode = currentCountry?.code ?? "") {
    knownFavorites = favorites;
    knownCountries = [
      ...(currentCountry ? [currentCountry] : []),
      ...knownFavorites,
      ...getRecentSearches(),
    ];
    renderNoteDestinations(knownCountries, selectedCode);
  }

  function onAdd({ countryCode, text }) {
    const country = knownCountries.find((item) => item.code === countryCode);
    try {
      addNote(country, text);
      renderNotes(listNotes());
      resetNoteForm();
      updateDestinations();
      showToast("Travel note saved.");
    } catch (error) {
      showToast(error.message, "error");
    }
  }

  function onDelete(noteId) {
    try {
      deleteNote(noteId);
      renderNotes(listNotes());
      showToast("Travel note deleted.");
    } catch (error) {
      showToast(error.message, "error");
    }
  }

  initializeNotesView({ onAdd, onDelete });
  renderNotes(listNotes());
  updateDestinations();

  return {
    setCurrentCountry(country) {
      currentCountry = country;
      updateDestinations(knownFavorites, country.code);
    },
    updateDestinations,
  };
}
