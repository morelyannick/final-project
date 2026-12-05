const COUNTRY_DATA = [
  { name: "Portugal", official: "Portuguese Republic", capital: "Lisbon", population: 10_749_635, currency: ["EUR", "Euro", "€"], languages: ["Portuguese"], region: "Europe", subregion: "Southern Europe", alpha2: "PT", alpha3: "PRT" },
  { name: "France", official: "French Republic", capital: "Paris", population: 68_373_433, currency: ["EUR", "Euro", "€"], languages: ["French"], region: "Europe", subregion: "Western Europe", alpha2: "FR", alpha3: "FRA" },
  { name: "Italy", official: "Italian Republic", capital: "Rome", population: 59_342_867, currency: ["EUR", "Euro", "€"], languages: ["Italian"], region: "Europe", subregion: "Southern Europe", alpha2: "IT", alpha3: "ITA" },
  { name: "Spain", official: "Kingdom of Spain", capital: "Madrid", population: 47_889_958, currency: ["EUR", "Euro", "€"], languages: ["Spanish"], region: "Europe", subregion: "Southern Europe", alpha2: "ES", alpha3: "ESP" },
  { name: "Greece", official: "Hellenic Republic", capital: "Athens", population: 10_400_720, currency: ["EUR", "Euro", "€"], languages: ["Greek"], region: "Europe", subregion: "Southern Europe", alpha2: "GR", alpha3: "GRC" },
  { name: "Norway", official: "Kingdom of Norway", capital: "Oslo", population: 5_572_279, currency: ["NOK", "Norwegian krone", "kr"], languages: ["Norwegian", "Sami"], region: "Europe", subregion: "Northern Europe", alpha2: "NO", alpha3: "NOR" },
  { name: "Morocco", official: "Kingdom of Morocco", capital: "Rabat", population: 37_840_044, currency: ["MAD", "Moroccan dirham", "د.م."], languages: ["Arabic", "Amazigh"], region: "Africa", subregion: "Northern Africa", alpha2: "MA", alpha3: "MAR" },
  { name: "South Africa", official: "Republic of South Africa", capital: "Pretoria", population: 63_212_384, currency: ["ZAR", "South African rand", "R"], languages: ["Zulu", "Xhosa", "Afrikaans", "English"], region: "Africa", subregion: "Southern Africa", alpha2: "ZA", alpha3: "ZAF" },
  { name: "Kenya", official: "Republic of Kenya", capital: "Nairobi", population: 55_100_586, currency: ["KES", "Kenyan shilling", "KSh"], languages: ["English", "Swahili"], region: "Africa", subregion: "Eastern Africa", alpha2: "KE", alpha3: "KEN" },
  { name: "Egypt", official: "Arab Republic of Egypt", capital: "Cairo", population: 116_538_258, currency: ["EGP", "Egyptian pound", "E£"], languages: ["Arabic"], region: "Africa", subregion: "Northern Africa", alpha2: "EG", alpha3: "EGY" },
  { name: "Tanzania", official: "United Republic of Tanzania", capital: "Dodoma", population: 68_560_157, currency: ["TZS", "Tanzanian shilling", "TSh"], languages: ["Swahili", "English"], region: "Africa", subregion: "Eastern Africa", alpha2: "TZ", alpha3: "TZA" },
  { name: "Canada", official: "Canada", capital: "Ottawa", population: 40_097_761, currency: ["CAD", "Canadian dollar", "$"], languages: ["English", "French"], region: "Americas", subregion: "North America", alpha2: "CA", alpha3: "CAN" },
  { name: "United States", official: "United States of America", capital: "Washington, D.C.", population: 340_110_988, currency: ["USD", "United States dollar", "$"], languages: ["English"], region: "Americas", subregion: "North America", alpha2: "US", alpha3: "USA" },
  { name: "Mexico", official: "United Mexican States", capital: "Mexico City", population: 130_861_007, currency: ["MXN", "Mexican peso", "$"], languages: ["Spanish"], region: "Americas", subregion: "North America", alpha2: "MX", alpha3: "MEX" },
  { name: "Brazil", official: "Federative Republic of Brazil", capital: "Brasília", population: 212_583_750, currency: ["BRL", "Brazilian real", "R$"], languages: ["Portuguese"], region: "Americas", subregion: "South America", alpha2: "BR", alpha3: "BRA" },
  { name: "Argentina", official: "Argentine Republic", capital: "Buenos Aires", population: 45_696_159, currency: ["ARS", "Argentine peso", "$"], languages: ["Spanish"], region: "Americas", subregion: "South America", alpha2: "AR", alpha3: "ARG" },
  { name: "Peru", official: "Republic of Peru", capital: "Lima", population: 34_217_848, currency: ["PEN", "Peruvian sol", "S/"], languages: ["Spanish"], region: "Americas", subregion: "South America", alpha2: "PE", alpha3: "PER" },
  { name: "Japan", official: "Japan", capital: "Tokyo", population: 123_753_041, currency: ["JPY", "Japanese yen", "¥"], languages: ["Japanese"], region: "Asia", subregion: "Eastern Asia", alpha2: "JP", alpha3: "JPN" },
  { name: "Costa Rica", official: "Republic of Costa Rica", capital: "San José", population: 5_129_910, currency: ["CRC", "Costa Rican colón", "₡"], languages: ["Spanish"], region: "Americas", subregion: "Central America", alpha2: "CR", alpha3: "CRI" },
];

function toCountryRecord(country) {
  const [currencyCode, currencyName, currencySymbol] = country.currency;
  const flagUrl = `https://flagcdn.com/${country.alpha2.toLowerCase()}.svg`;
  return {
    name: { common: country.name, official: country.official },
    capital: [country.capital],
    population: country.population,
    currencies: { [currencyCode]: { name: currencyName, symbol: currencySymbol } },
    languages: Object.fromEntries(country.languages.map((language, index) => [`language${index + 1}`, language])),
    region: country.region,
    subregion: country.subregion,
    cca2: country.alpha2,
    cca3: country.alpha3,
    flags: { svg: flagUrl, png: flagUrl, alt: `Flag of ${country.name}` },
    isOfflineFallback: true,
  };
}

export function findFallbackCountry(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const country = COUNTRY_DATA.find((item) => (
    item.name.toLocaleLowerCase() === normalizedQuery
    || item.official.toLocaleLowerCase() === normalizedQuery
    || item.capital.toLocaleLowerCase() === normalizedQuery
  ));
  return country ? toCountryRecord(country) : null;
}
