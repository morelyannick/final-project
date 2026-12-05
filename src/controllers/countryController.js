import { getCountry } from "../models/countryModel.js";
import { renderCountry } from "../views/countryView.js";

export async function findDestination(query, apiKey) {
  return getCountry(query, apiKey);
}

export function displayDestination(country, photos) {
  renderCountry(country, photos);
}
