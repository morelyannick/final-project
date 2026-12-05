import { getWeather } from "../models/weatherModel.js";
import { getWeatherEmoji } from "../utils/helpers.js";
import { renderWeather, renderWeatherError } from "../views/weatherView.js";

export async function findWeather(country, apiKey) {
  return getWeather(country, apiKey);
}

export function displayWeather(country, weather) {
  renderWeather(country, weather ? { ...weather, emoji: getWeatherEmoji(weather.description) } : null);
}

export function displayWeatherError(country, message) {
  renderWeatherError(country, message);
}
