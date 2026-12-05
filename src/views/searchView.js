export function initializeSearchView(onSearch) {
  const input = document.querySelector("#destination-search");
  const form = document.querySelector("#search-form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    onSearch(input.value);
  });

  document.querySelectorAll("[data-search]").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.search;
      onSearch(button.dataset.search);
    });
  });
}

export function revealDestination() {
  const section = document.querySelector("#destination-section");
  section.hidden = false;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function setSearchStatus(message = "", isError = false) {
  const status = document.querySelector("#search-status");
  status.textContent = message;
  status.classList.toggle("is-error", isError);
}

export function setSearchLoading(isLoading) {
  const button = document.querySelector("#search-form button[type='submit']");
  button.disabled = isLoading;
  button.innerHTML = isLoading ? "Finding… <span aria-hidden=\"true\">↗</span>" : "Explore <span aria-hidden=\"true\">→</span>";
  document.querySelector("#destination-search").setAttribute("aria-busy", String(isLoading));
}
