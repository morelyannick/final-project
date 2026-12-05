import { FALLBACK_PHOTOS } from "../utils/constants.js";
import { escapeHTML, formatPopulation, getCurrencyLabel, getDestinationPhotoSet, getLanguageLabel } from "../utils/helpers.js";

function safeHttpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return "";
    url.searchParams.set("utm_source", "wanderly");
    url.searchParams.set("utm_medium", "referral");
    return url.href;
  } catch {
    return "";
  }
}

function getPhotoAttribution(photo) {
  const photoLink = safeHttpsUrl(photo.photoUrl);
  const photographerLink = safeHttpsUrl(photo.photographerUrl);
  const unsplashLink = `<a href="${escapeHTML(photoLink || "https://unsplash.com/?utm_source=wanderly&utm_medium=referral")}" target="_blank" rel="noopener noreferrer">Unsplash</a>`;
  if (!photo.photographer) return `Photography via ${unsplashLink}`;
  const photographer = photographerLink
    ? `<a href="${escapeHTML(photographerLink)}" target="_blank" rel="noopener noreferrer">${escapeHTML(photo.photographer)}</a>`
    : escapeHTML(photo.photographer);
  return `Photo by ${photographer} on ${unsplashLink}`;
}

export function renderCountry(country, photos) {
  const photoMarkup = photos.slice(1, 4).map((photo) => (
    `<figure><img src="${escapeHTML(photo.url)}" alt="${escapeHTML(photo.alt)}" loading="lazy" /><figcaption>${getPhotoAttribution(photo)}</figcaption></figure>`
  )).join("");
  const heroPhoto = photos[0] ?? { url: FALLBACK_PHOTOS[getDestinationPhotoSet(country)][0], alt: `${country.name} travel inspiration` };
  const region = [country.subregion, country.region].filter(Boolean).join(" · ");

  document.querySelector("#destination-content").innerHTML = `
    <div class="destination-layout">
      <article class="destination-feature">
        <img src="${escapeHTML(heroPhoto.url)}" alt="${escapeHTML(heroPhoto.alt)}" />
        ${country.flag ? `<img class="destination-flag" src="${escapeHTML(country.flag)}" alt="${escapeHTML(country.flagAlt)}" />` : ""}
        <div class="destination-title">
          <p class="country-region">${escapeHTML(region)}</p>
          <h3>${escapeHTML(country.name)}</h3>
        </div>
      </article>
      <div class="destination-side">
        <article class="info-card">
          <p class="info-card-label">A FEW THINGS TO KNOW</p>
          <div class="info-grid">
            <div class="info-item"><span>Capital</span><strong>${escapeHTML(country.capital)}</strong></div>
            <div class="info-item"><span>${country.populationIsEstimate ? "Population estimate" : "Population"}</span><strong>${escapeHTML(formatPopulation(country.population))}</strong></div>
            <div class="info-item"><span>Currency</span><strong>${escapeHTML(getCurrencyLabel(country.currencies))}</strong></div>
            <div class="info-item"><span>Language</span><strong>${escapeHTML(getLanguageLabel(country.languages))}</strong></div>
          </div>
          <p class="destination-description">A little more about ${escapeHTML(country.name)}: in ${escapeHTML(country.region)}, with ${escapeHTML(country.capital)} as its capital. Save it to your shortlist or add a note for later.</p>
        </article>
        <article class="info-card weather-card" id="weather-panel" aria-live="polite">
          <p class="info-card-label">WEATHER IN ${escapeHTML(country.capital.toUpperCase())}</p>
          <p class="weather-empty">Checking the forecast…</p>
        </article>
      </div>
    </div>
    ${photos.length > 1 ? `<div class="destination-gallery" aria-label="More photos of ${escapeHTML(country.name)}">${photoMarkup}</div>` : ""}
    <p class="photo-attribution">${getPhotoAttribution(heroPhoto)}</p>
  `;
}
