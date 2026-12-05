import { isFavorite, listFavorites, removeFavorite, toggleFavorite } from "../models/favoritesModel.js";
import { initializeFavoritesView, renderFavoriteToggle, renderFavorites } from "../views/favoritesView.js";
import { showToast } from "../views/uiView.js";

export function createFavoritesController({ getCurrentCountry, refreshNoteDestinations }) {
  function refresh() {
    const favorites = listFavorites();
    renderFavorites(favorites);
    renderFavoriteToggle(getCurrentCountry() ? isFavorite(getCurrentCountry().code) : false);
    refreshNoteDestinations(favorites);
  }

  function toggleCurrent() {
    const country = getCurrentCountry();
    if (!country) {
      showToast("Explore a destination before saving it.", "error");
      return;
    }
    try {
      const saved = toggleFavorite(country);
      refresh();
      showToast(saved ? `${country.name} added to your saved places.` : `${country.name} removed from your saved places.`);
    } catch (error) {
      showToast(error.message, "error");
    }
  }

  function remove(code) {
    try {
      removeFavorite(code);
      refresh();
      showToast("Destination removed from your saved places.");
    } catch (error) {
      showToast(error.message, "error");
    }
  }

  initializeFavoritesView({ onToggleCurrent: toggleCurrent, onRemove: remove });
  refresh();

  return { refresh };
}
