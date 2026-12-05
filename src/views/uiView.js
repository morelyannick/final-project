const dialog = document.querySelector("#settings-dialog");
const settingsForm = document.querySelector("#settings-form");
const countriesKeyInput = document.querySelector("#countries-api-key");
const weatherKeyInput = document.querySelector("#weather-api-key");
const unsplashKeyInput = document.querySelector("#unsplash-api-key");
const feedback = document.querySelector("#settings-feedback");

export function showToast(message, type = "success") {
  const region = document.querySelector("#toast-region");
  const toast = document.createElement("div");
  toast.className = `toast${type === "error" ? " is-error" : ""}`;
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

export function openSettings(config = {}) {
  countriesKeyInput.value = config.countriesKey ?? "";
  weatherKeyInput.value = config.weatherKey ?? "";
  unsplashKeyInput.value = config.unsplashKey ?? "";
  feedback.textContent = "";
  if (!dialog.open) dialog.showModal();
}

export function closeSettings() {
  if (dialog.open) dialog.close();
}

export function setSettingsFeedback(message, isError = false) {
  feedback.textContent = message;
  feedback.style.color = isError ? "#b24339" : "";
}

export function getSettingsFormValues() {
  return {
    countriesKey: countriesKeyInput.value,
    weatherKey: weatherKeyInput.value,
    unsplashKey: unsplashKeyInput.value,
  };
}

export function initializeUiView({ getConfig, saveConfig, clearConfig, onConfigChange }) {
  document.querySelector("#open-settings").addEventListener("click", () => openSettings(getConfig()));
  const navToggle = document.querySelector("#mobile-nav-toggle");
  const nav = document.querySelector("#main-nav");
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });

  settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      saveConfig(getSettingsFormValues());
      setSettingsFeedback("Keys saved in this browser.");
      showToast("Your API settings are saved.");
      onConfigChange();
    } catch (error) {
      setSettingsFeedback(error.message, true);
    }
  });

  document.querySelector("#clear-settings").addEventListener("click", () => {
    try {
      clearConfig();
      countriesKeyInput.value = "";
      weatherKeyInput.value = "";
      unsplashKeyInput.value = "";
      setSettingsFeedback("Saved keys cleared.");
      showToast("Your saved API keys were cleared.");
      onConfigChange();
    } catch (error) {
      setSettingsFeedback(error.message, true);
    }
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeSettings();
  });
}
