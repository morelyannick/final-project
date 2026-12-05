import { createFavoritesController } from "./controllers/favoritesController.js";
import { createNotesController } from "./controllers/notesController.js";
import { createSearchController } from "./controllers/searchController.js";
import {
  clearApiConfig,
  getApiConfig,
  getRecentSearches,
  saveApiConfig,
} from "./models/storageModel.js";
import { initializeSearchView } from "./views/searchView.js";
import { initializeUiView, showToast } from "./views/uiView.js";
import { renderRecentSearches } from "./views/recentView.js";
import { initializeFooterClock } from "./views/footerView.js";

const notesController = createNotesController();
const searchController = createSearchController({
  onCountryChange: (country) => notesController.setCurrentCountry(country),
});
const favoritesController = createFavoritesController({
  getCurrentCountry: searchController.getCurrentCountry,
  refreshNoteDestinations: notesController.updateDestinations,
});

initializeSearchView(searchController.search);
initializeUiView({
  getConfig: getApiConfig,
  saveConfig: saveApiConfig,
  clearConfig: clearApiConfig,
  onConfigChange: () => {
    favoritesController.refresh();
    searchController.refreshCurrent().catch((error) => {
      console.error("Could not refresh destination details.", error);
      showToast(error.message || "Could not refresh destination details.", "error");
    });
  },
});
renderRecentSearches(getRecentSearches());
initializeFooterClock();
