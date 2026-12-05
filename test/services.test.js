import test from "node:test";
import assert from "node:assert/strict";
import { searchCountry } from "../src/services/countriesAPI.js";
import { getCurrentWeather } from "../src/services/weatherAPI.js";

test("country lookup reads v5 country records and authenticates with its API key", async () => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push(String(url));
    assert.equal(options.headers.Authorization, "Bearer test-country-key");
    return new Response(JSON.stringify({
      data: {
        objects: [{
          names: { common: "Portugal", official: "Portuguese Republic" },
          capitals: [{ name: "Lisbon" }],
          flag: { url_svg: "https://flags.example/pt.svg", description: "Flag of Portugal" },
          population: 10_700_000,
          currencies: [{ code: "EUR", name: "Euro", symbol: "€" }],
          languages: [{ bcp47: "pt", name: "Portuguese" }],
          region: "Europe",
          subregion: "Southern Europe",
          codes: { alpha_2: "PT", alpha_3: "PRT" },
        }],
      },
    }), { status: 200 });
  };

  try {
    const country = await searchCountry("Lisbon", "test-country-key");
    assert.equal(country.name.common, "Portugal");
    assert.equal(country.capital[0], "Lisbon");
    assert.equal(country.currencies.EUR.name, "Euro");
    assert.equal(requests.length, 1);
    assert.match(requests[0], /\/countries\/v5\?q=Lisbon/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("curated destinations return local details without a REST Countries key", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    assert.fail("A REST Countries request should not be made without a key.");
  };

  try {
    const country = await searchCountry("Lisbon");
    assert.equal(country.name.common, "Portugal");
    assert.equal(country.capital[0], "Lisbon");
    assert.equal(country.isOfflineFallback, true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("weather lookup does not make a request until a key is configured", async () => {
  const originalFetch = globalThis.fetch;
  let requested = false;
  globalThis.fetch = async () => {
    requested = true;
    return new Response("{}", { status: 200 });
  };

  try {
    const weather = await getCurrentWeather({ capital: "Tokyo", alpha2Code: "JP" }, "");
    assert.equal(weather, null);
    assert.equal(requested, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
