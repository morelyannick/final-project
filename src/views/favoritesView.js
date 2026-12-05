import { FALLBACK_PHOTOS } from "../utils/constants.js";
import { escapeHTML, getDestinationPhotoSet } from "../utils/helpers.js";

export function renderFavorites(favorites) {
  const container = document.querySelector("#favorites-list");
  document.querySelector("#favorite-count").textContent = String(favorites.length);
  document.querySelector("#favorites-summary").textContent = favorites.length
    ? `${favorites.length} ${favorites.length === 1 ? "place" : "places"} on your list.`
    : "Your next trip is taking shape.";

  if (!favorites.length) {
    container.innerHTML = '<div class="empty-state">Your shortlist is ready when you are. Search for a destination and save a place you love.</div>';
    return;
  }

  container.innerHTML = favorites.map((country) => {
    const photo = FALLBACK_PHOTOS[getDestinationPhotoSet(country)][0];
    return `<article class="favorite-card" style="background-image:url('${photo}')" data-country-code="${escapeHTML(country.code)}">
      <button class="favorite-remove" type="button" data-remove-favorite="${escapeHTML(country.code)}" aria-label="Remove ${escapeHTML(country.name)} from saved places">×</button>
      <h3>${escapeHTML(country.name)}</h3><p>${escapeHTML(country.capital)} · ${escapeHTML(country.region)}</p>
    </article>`;
  }).join("");

  container.querySelectorAll(".favorite-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-remove-favorite]")) return;
      const country = favorites.find((item) => item.code === card.dataset.countryCode);
      if (country) document.querySelector("#destination-search").value = country.name;
      if (country) document.querySelector("#search-form").requestSubmit();
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const country = favorites.find((item) => item.code === card.dataset.countryCode);
        if (country) document.querySelector("#destination-search").value = country.name;
        if (country) document.querySelector("#search-form").requestSubmit();
      }
    });
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Explore ${favorites.find((item) => item.code === card.dataset.countryCode)?.name}`);
  });
}

export function renderFavoriteToggle(isFavorite) {
  const button = document.querySelector("#favorite-toggle");
  button.setAttribute("aria-pressed", String(isFavorite));
  document.querySelector("#favorite-label").textContent = isFavorite ? "Saved to places" : "Save destination";
  button.querySelector(".heart-icon").textContent = isFavorite ? "♥" : "♡";
}

export function initializeFavoritesView({ onToggleCurrent, onRemove }) {
  document.querySelector("#favorite-toggle").addEventListener("click", onToggleCurrent);
  document.querySelector("#favorites-list").addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-favorite]");
    if (removeButton) onRemove(removeButton.dataset.removeFavorite);
  });
}
