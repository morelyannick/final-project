import { getApiConfig, getRecentSearches, saveRecentSearch } from "../models/storageModel.js";
import { isFavorite } from "../models/favoritesModel.js";
import { getDestinationImages } from "../services/imagesAPI.js";
import { FALLBACK_PHOTOS } from "../utils/constants.js";
import { normalizeSearch, getDestinationPhotoSet } from "../utils/helpers.js";
import { displayDestination, findDestination } from "./countryController.js";
import { displayWeather, displayWeatherError, findWeather } from "./weatherController.js";
import { renderFavoriteToggle } from "../views/favoritesView.js";
import { renderRecentSearches } from "../views/recentView.js";
import { revealDestination, setSearchLoading, setSearchStatus } from "../views/searchView.js";
import { showToast } from "../views/uiView.js";

export function createSearchController({ onCountryChange }) {
  let currentCountry = null;
  let activeRequest = 0;

  function getFallbackPhotos(country) {
    return FALLBACK_PHOTOS[getDestinationPhotoSet(country)].map((url, index) => ({
      url,
      alt: `Travel inspiration for ${country.name} (${index + 1})`,
      photographer: "",
      photographerUrl: "",
      photoUrl: "https://unsplash.com/?utm_source=wanderly&utm_medium=referral",
    }));
  }

  async function loadDestinationDetails(country, requestId) {
    const config = getApiConfig();
    const [weatherResult, photosResult] = await Promise.allSettled([
      findWeather(country, config.weatherKey),
      getDestinationImages(country, config.unsplashKey),
    ]);
    if (requestId !== activeRequest) return;

    const photos = photosResult.status === "fulfilled" ? photosResult.value : getFallbackPhotos(country);
    if (photosResult.status === "rejected") {
      console.error("Could not load destination photos.", photosResult.reason);
      showToast(photosResult.reason.message || "Destination photos could not be loaded.", "error");
    }

    displayDestination(country, photos);
    if (weatherResult.status === "fulfilled") {
      displayWeather(country, weatherResult.value);
    } else {
      console.error("Could not load destination weather.", weatherResult.reason);
      displayWeatherError(country, weatherResult.reason.message || "Weather could not be loaded.");
      showToast(weatherResult.reason.message || "Weather could not be loaded.", "error");
    }
  }

  async function search(query, { record = true } = {}) {
    const normalizedQuery = normalizeSearch(query);
    if (!normalizedQuery) {
      setSearchStatus("Enter a country or capital city to start exploring.", true);
      return;
    }

    const requestId = ++activeRequest;
    revealDestination();
    setSearchLoading(true);
    setSearchStatus(`Looking up ${normalizedQuery}…`);
    try {
      const country = await findDestination(normalizedQuery, getApiConfig().countriesKey);
      if (requestId !== activeRequest) return;
      currentCountry = country;
      displayDestination(country, getFallbackPhotos(country));
      renderFavoriteToggle(isFavorite(country.code));
      onCountryChange(country);
      setSearchStatus(country.populationIsEstimate
        ? `Showing saved details for ${country.name}. Add a REST Countries key for live searches.`
        : `A little inspiration for ${country.name}.`);

      if (record) {
        try {
          saveRecentSearch(country);
          renderRecentSearches(getRecentSearches());
        } catch (error) {
          console.error("Could not save recent search.", error);
          showToast(error.message, "error");
        }
      }

      void loadDestinationDetails(country, requestId).catch((error) => {
        console.error("Could not load destination details.", error);
        showToast(error.message || "Some destination details could not be loaded.", "error");
      });
    } catch (error) {
      if (requestId !== activeRequest) return;
      console.error("Destination search failed.", error);
      setSearchStatus(error.message || "We couldn't find that destination. Please try again.", true);
    } finally {
      if (requestId === activeRequest) setSearchLoading(false);
    }
  }

  async function refreshCurrent() {
    if (!currentCountry) return;
    const requestId = ++activeRequest;
    setSearchStatus("Refreshing photos and weather…");
    await loadDestinationDetails(currentCountry, requestId);
    if (requestId === activeRequest) setSearchStatus(`A little inspiration for ${currentCountry.name}.`);
  }

  return {
    search,
    refreshCurrent,
    getCurrentCountry: () => currentCountry,
  };
}
