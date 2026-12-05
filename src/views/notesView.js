import { escapeHTML, formatDate } from "../utils/helpers.js";

export function renderNoteDestinations(countries, selectedCode = "") {
  const select = document.querySelector("#note-destination");
  const uniqueCountries = [...new Map(countries.map((country) => [country.code, country])).values()];
  select.innerHTML = '<option value="">Choose a destination</option>' + uniqueCountries.map((country) => (
    `<option value="${escapeHTML(country.code)}">${escapeHTML(country.name)}${country.capital ? ` · ${escapeHTML(country.capital)}` : ""}</option>`
  )).join("");
  if (uniqueCountries.some((country) => country.code === selectedCode)) select.value = selectedCode;
}

export function renderNotes(notes) {
  const container = document.querySelector("#notes-list");
  document.querySelector("#notes-count").textContent = `${notes.length} ${notes.length === 1 ? "NOTE" : "NOTES"}`;
  if (!notes.length) {
    container.innerHTML = '<div class="empty-state">Your saved travel notes will show up here.</div>';
    return;
  }
  container.innerHTML = notes.map((note) => `
    <article class="note-item">
      <h3>${escapeHTML(note.countryName)} <span aria-label="added ${escapeHTML(formatDate(note.createdAt))}">· ${escapeHTML(formatDate(note.createdAt))}</span></h3>
      <p>${escapeHTML(note.text)}</p>
      <button class="note-delete" type="button" data-delete-note="${escapeHTML(note.id)}" aria-label="Delete note for ${escapeHTML(note.countryName)}">×</button>
    </article>`).join("");
}

export function getNoteFormValues() {
  return {
    countryCode: document.querySelector("#note-destination").value,
    text: document.querySelector("#note-text").value,
  };
}

export function resetNoteForm() {
  document.querySelector("#note-form").reset();
}

export function initializeNotesView({ onAdd, onDelete }) {
  document.querySelector("#note-form").addEventListener("submit", (event) => {
    event.preventDefault();
    onAdd(getNoteFormValues());
  });
  document.querySelector("#notes-list").addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-note]");
    if (deleteButton) onDelete(deleteButton.dataset.deleteNote);
  });
}
