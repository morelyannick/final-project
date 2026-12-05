export async function getCurrentWeather(country, apiKey) {
  if (!apiKey) return null;
  const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  url.searchParams.set("q", `${country.capital},${country.alpha2Code}`);
  url.searchParams.set("appid", apiKey);
  url.searchParams.set("units", "metric");
  const response = await fetch(url);
  if (response.status === 401) throw new Error("Weather key is not valid yet. Check your OpenWeather key in API setup.");
  if (response.status === 404) throw new Error(`Weather isn't available for ${country.capital}.`);
  if (!response.ok) throw new Error(`Weather lookup failed (HTTP ${response.status}). Please try again.`);
  const weather = await response.json();
  if (!Number.isFinite(weather.main?.temp) || !weather.weather?.[0]?.description) {
    throw new Error("The weather service returned an unexpected response.");
  }
  return {
    temperature: Math.round(weather.main.temp),
    feelsLike: Math.round(weather.main.feels_like),
    description: weather.weather[0].description,
    humidity: weather.main.humidity,
    windSpeed: weather.wind?.speed,
  };
}
