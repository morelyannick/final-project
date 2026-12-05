import { RECENT_SEARCH_LIMIT, STORAGE_KEYS } from "../utils/constants.js";
import { readStorage, removeStorage, writeStorage } from "../utils/storage.js";

export function getApiConfig() {
  return readStorage(STORAGE_KEYS.config, { countriesKey: "", weatherKey: "", unsplashKey: "" });
}

export function saveApiConfig(config) {
  writeStorage(STORAGE_KEYS.config, {
    countriesKey: config.countriesKey.trim(),
    weatherKey: config.weatherKey.trim(),
    unsplashKey: config.unsplashKey.trim(),
  });
}

export function clearApiConfig() {
  removeStorage(STORAGE_KEYS.config);
}

export function getFavorites() {
  const favorites = readStorage(STORAGE_KEYS.favorites, []);
  return Array.isArray(favorites) ? favorites : [];
}

export function saveFavorites(favorites) {
  writeStorage(STORAGE_KEYS.favorites, favorites);
}

export function getNotes() {
  const notes = readStorage(STORAGE_KEYS.notes, []);
  return Array.isArray(notes) ? notes : [];
}

export function saveNotes(notes) {
  writeStorage(STORAGE_KEYS.notes, notes);
}

export function getRecentSearches() {
  const recent = readStorage(STORAGE_KEYS.recent, []);
  return Array.isArray(recent) ? recent : [];
}

export function saveRecentSearch(country) {
  const recent = getRecentSearches().filter((item) => item.code !== country.code);
  recent.unshift({ code: country.code, name: country.name, capital: country.capital });
  writeStorage(STORAGE_KEYS.recent, recent.slice(0, RECENT_SEARCH_LIMIT));
}
