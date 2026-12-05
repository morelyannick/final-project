import { getCurrentWeather } from "../services/weatherAPI.js";

export async function getWeather(country, apiKey) {
  return getCurrentWeather(country, apiKey);
}
