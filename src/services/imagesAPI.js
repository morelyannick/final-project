import { FALLBACK_PHOTOS } from "../utils/constants.js";
import { getDestinationPhotoSet } from "../utils/helpers.js";

export async function getDestinationImages(country, accessKey) {
  if (accessKey) {
    const url = new URL("https://api.unsplash.com/search/photos");
    url.searchParams.set("query", `${country.name} ${country.region} travel`);
    url.searchParams.set("per_page", "4");
    url.searchParams.set("orientation", "landscape");
    url.searchParams.set("client_id", accessKey);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Photo search failed (HTTP ${response.status}). Check your Unsplash access key in API setup.`);
    const result = await response.json();
    const photos = result.results?.map((photo) => ({
      url: photo.urls?.regular,
      alt: photo.alt_description || `Travel photography in ${country.name}`,
      photographer: photo.user?.name || "",
      photographerUrl: photo.user?.links?.html || "",
      photoUrl: photo.links?.html || "",
    })).filter((photo) => photo.url);
    if (photos?.length) return photos;
  }

  const photoSet = FALLBACK_PHOTOS[getDestinationPhotoSet(country)];
  return photoSet.map((url, index) => ({
    url,
    alt: `Travel inspiration for ${country.name} (${index + 1})`,
    photographer: "",
    photographerUrl: "",
    photoUrl: "https://unsplash.com/?utm_source=wanderly&utm_medium=referral",
  }));
}
