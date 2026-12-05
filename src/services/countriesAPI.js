import { COUNTRIES_FIELDS } from "../utils/constants.js";
import { findFallbackCountry } from "../data/fallbackCountries.js";

const API_ROOT = import.meta.env?.DEV
  ? "/api/countries/countries/v5"
  : "https://api.restcountries.com/countries/v5";
async function requestCountries(path, apiKey) {
  const response = await fetch(`${API_ROOT}${path}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!response.ok) {
    if (response.status === 401) throw new Error("Your REST Countries API key is missing or invalid. Check API setup.");
    if (response.status === 403) throw new Error("REST Countries rejected this API key. Check that your page's hostname is allowed for the key.");
    throw new Error(`Country search failed (HTTP ${response.status}). Please try again.`);
  }
  const responseData = await response.json();
  if (responseData.errors?.length) {
    throw new Error(responseData.errors[0].message || "The country service returned an error.");
  }
  const countries = responseData.data?.objects;
  if (!Array.isArray(countries)) throw new Error("The country service returned an unexpected response.");
  return countries;
}

function toCountryRecord(country) {
  const currencies = Object.fromEntries((country.currencies ?? [])
    .filter((currency) => currency.code && currency.name)
    .map((currency) => [currency.code, { name: currency.name, symbol: currency.symbol }]));
  const languages = Object.fromEntries((country.languages ?? [])
    .filter((language) => language.name)
    .map((language, index) => [language.bcp47 || `language${index + 1}`, language.name]));

  return {
    name: country.names,
    capital: (country.capitals ?? []).map((capital) => capital.name).filter(Boolean),
    flags: {
      svg: country.flag?.url_svg,
      png: country.flag?.url_png,
      alt: country.flag?.description,
    },
    population: country.population,
    currencies,
    languages,
    region: country.region,
    subregion: country.subregion,
    cca2: country.codes?.alpha_2,
    cca3: country.codes?.alpha_3,
  };
}

async function searchRemoteCountry(query, apiKey) {
  const params = new URLSearchParams({
    q: query,
    limit: "25",
    response_fields: COUNTRIES_FIELDS,
  });
  const countries = await requestCountries(`?${params}`, apiKey);
  if (!countries.length) return null;
  const normalizedQuery = query.toLocaleLowerCase();
  const match = countries.find((country) => (
    country.names?.common?.toLocaleLowerCase() === normalizedQuery
    || country.names?.official?.toLocaleLowerCase() === normalizedQuery
    || country.capitals?.some((capital) => capital.name?.toLocaleLowerCase() === normalizedQuery)
  )) ?? countries[0];
  return toCountryRecord(match);
}

export async function searchCountry(query, apiKey) {
  const fallback = findFallbackCountry(query);
  if (!apiKey) {
    if (fallback) return fallback;
    throw new Error("Add a REST Countries API key in API setup to search outside the saved destinations.");
  }
  try {
    const country = await searchRemoteCountry(query, apiKey);
    if (country) return country;
  } catch (error) {
    if (fallback) {
      console.warn(`Using saved country details for "${query}" because the country service is unavailable.`, error);
      return fallback;
    }
    if (error instanceof TypeError) {
      throw new Error("The country service could not be reached. Check your connection and try again.");
    }
    throw error;
  }
  if (fallback) return fallback;
  throw new Error(`We couldn't find “${query}”. Try a country name or its capital city.`);
}
