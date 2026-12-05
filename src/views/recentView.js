import { escapeHTML } from "../utils/helpers.js";

export function renderRecentSearches(recent) {
  const container = document.querySelector("#recent-list");
  if (!recent.length) {
    container.innerHTML = '<span class="section-aside">Your recently explored places will appear here.</span>';
    return;
  }
  container.innerHTML = recent.map((country) => `
    <button class="recent-chip" type="button" data-search="${escapeHTML(country.name)}">${escapeHTML(country.name)}</button>
  `).join("");
  container.querySelectorAll("[data-search]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("#destination-search").value = button.dataset.search;
      document.querySelector("#search-form").requestSubmit();
    });
  });
}
