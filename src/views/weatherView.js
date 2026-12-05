import { escapeHTML } from "../utils/helpers.js";

function openSettingsFromWeather() {
  document.querySelector("#open-settings").click();
}

export function renderWeather(country, weather) {
  const panel = document.querySelector("#weather-panel");
  if (!panel) return;
  if (!weather) {
    panel.innerHTML = `
      <p class="info-card-label">WEATHER IN ${escapeHTML(country.capital.toUpperCase())}</p>
      <p class="weather-empty">Add an OpenWeather key to see the current conditions for ${escapeHTML(country.capital)}.
        <br /><button type="button" class="weather-settings-link">Set up weather →</button></p>`;
    panel.querySelector(".weather-settings-link").addEventListener("click", openSettingsFromWeather);
    return;
  }
  panel.innerHTML = `
    <p class="info-card-label">WEATHER IN ${escapeHTML(country.capital.toUpperCase())}</p>
    <div class="weather-top"><span class="weather-temp">${weather.temperature}°</span><span class="weather-icon" aria-hidden="true">${weather.emoji}</span></div>
    <p class="weather-description">${escapeHTML(weather.description)} · feels like ${weather.feelsLike}°C</p>
    <div class="weather-meta"><span>Humidity ${weather.humidity}%</span><span>Wind ${weather.windSpeed} m/s</span></div>`;
}

export function renderWeatherError(country, message) {
  const panel = document.querySelector("#weather-panel");
  if (!panel) return;
  panel.innerHTML = `
    <p class="info-card-label">WEATHER IN ${escapeHTML(country.capital.toUpperCase())}</p>
    <p class="weather-empty">${escapeHTML(message)}<br /><button type="button" class="weather-settings-link">Review API setup →</button></p>`;
  panel.querySelector(".weather-settings-link").addEventListener("click", openSettingsFromWeather);
}
