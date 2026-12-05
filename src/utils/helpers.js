export function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export function formatPopulation(population) {
  if (!Number.isFinite(population) || population < 0) return "Not available";
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(population);
}

export function getCurrencyLabel(currencies = {}) {
  const entries = Object.values(currencies);
  if (!entries.length) return "Not available";
  return entries
    .map(({ name, symbol }) => (symbol ? `${name} (${symbol})` : name))
    .filter(Boolean)
    .join(", ");
}

export function getLanguageLabel(languages = {}) {
  const names = Object.values(languages).filter(Boolean);
  return names.length ? names.join(", ") : "Not available";
}

export function normalizeSearch(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

export function getWeatherEmoji(condition = "") {
  const description = condition.toLowerCase();
  if (description.includes("thunder")) return "⛈️";
  if (description.includes("rain") || description.includes("drizzle")) return "🌧️";
  if (description.includes("snow")) return "❄️";
  if (description.includes("cloud") || description.includes("overcast")) return "☁️";
  if (description.includes("mist") || description.includes("fog") || description.includes("haze")) return "🌫️";
  return "☀️";
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date);
}

export function formatCountry(country) {
  return {
    code: country.cca3,
    alpha2Code: country.cca2,
    name: country.name?.common ?? "Unknown destination",
    officialName: country.name?.official ?? country.name?.common ?? "Unknown destination",
    capital: country.capital?.[0] ?? "Capital not available",
    population: country.population,
    currencies: country.currencies ?? {},
    languages: country.languages ?? {},
    region: country.region || "Region not available",
    subregion: country.subregion || "",
    flag: country.flags?.svg || country.flags?.png || "",
    flagAlt: country.flags?.alt || `${country.name?.common ?? "Country"} flag`,
    populationIsEstimate: Boolean(country.isOfflineFallback),
  };
}

export function getDestinationPhotoSet(country) {
  const region = country.region?.toLowerCase();
  let key = "americas";
  if (region === "europe") key = "europe";
  if (region === "asia") key = "asia";
  if (region === "africa") key = "africa";
  if (region === "oceania") key = "oceania";
  if (region === "americas") key = "americas";
  return key;
}
