import { searchCountry } from "../services/countriesAPI.js";
import { formatCountry } from "../utils/helpers.js";

export async function getCountry(query, apiKey) {
  const country = await searchCountry(query, apiKey);
  return formatCountry(country);
}
