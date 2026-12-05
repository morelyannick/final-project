import test from "node:test";
import assert from "node:assert/strict";
import {
  escapeHTML,
  formatCountry,
  formatPopulation,
  getCurrencyLabel,
  getLanguageLabel,
  getWeatherEmoji,
  normalizeSearch,
} from "../src/utils/helpers.js";

test("escapes untrusted text before it is rendered as HTML", () => {
  assert.equal(escapeHTML(`<script title="x">&'`), "&lt;script title=&quot;x&quot;&gt;&amp;&#39;");
});

test("formats population and handles missing country fields", () => {
  assert.equal(formatPopulation(1_234_000), "1.2M");
  assert.equal(formatPopulation(-1), "Not available");
  assert.equal(getCurrencyLabel({}), "Not available");
  assert.equal(getLanguageLabel({}), "Not available");
});

test("normalizes whitespace in destination searches", () => {
  assert.equal(normalizeSearch("  Costa   Rica \n"), "Costa Rica");
  assert.equal(normalizeSearch(null), "");
});

test("maps country API records into the view model", () => {
  const country = formatCountry({
    name: { common: "Japan", official: "Japan" },
    capital: ["Tokyo"],
    population: 125_000_000,
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    languages: { jpn: "Japanese" },
    region: "Asia",
    flags: { svg: "https://flags.example/flag.svg" },
    cca2: "JP",
    cca3: "JPN",
  });

  assert.equal(country.name, "Japan");
  assert.equal(country.capital, "Tokyo");
  assert.equal(country.flag, "https://flags.example/flag.svg");
  assert.equal(country.code, "JPN");
});

test("chooses a useful weather icon from the condition description", () => {
  assert.equal(getWeatherEmoji("light rain"), "🌧️");
  assert.equal(getWeatherEmoji("clear sky"), "☀️");
});
