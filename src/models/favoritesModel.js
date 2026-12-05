import { getFavorites, saveFavorites } from "./storageModel.js";

export function listFavorites() {
  return getFavorites();
}

export function isFavorite(countryCode) {
  return getFavorites().some((country) => country.code === countryCode);
}

export function toggleFavorite(country) {
  const favorites = getFavorites();
  const isSaved = favorites.some((item) => item.code === country.code);
  const updated = isSaved
    ? favorites.filter((item) => item.code !== country.code)
    : [{ code: country.code, name: country.name, capital: country.capital, region: country.region, flag: country.flag }, ...favorites];
  saveFavorites(updated);
  return !isSaved;
}

export function removeFavorite(countryCode) {
  saveFavorites(getFavorites().filter((country) => country.code !== countryCode));
}
