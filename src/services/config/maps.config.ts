/**
 * MAPS / LOCATION API CONFIG — REPLACE-ABLE.
 *
 * All Google Maps Platform references and keys live here so they can be
 * swapped for production credentials without touching UI code.
 *
 * Provide the key at build time as VITE_GOOGLE_MAPS_API_KEY (or paste it into
 * FALLBACK_BROWSER_KEY below for local testing only).
 */

const FALLBACK_BROWSER_KEY = "";

export const MAPS_CONFIG = {
  /** Browser (referrer-restricted) key used for Places Autocomplete calls. */
  browserKey:
    (import.meta.env["VITE_GOOGLE_MAPS_API_KEY"] as string | undefined) ||
    (import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"] as string | undefined) ||
    FALLBACK_BROWSER_KEY,

  /** API references — Places API (New). */
  endpoints: {
    autocomplete: "https://places.googleapis.com/v1/places:autocomplete",
    placeDetails: (placeId: string) => `https://places.googleapis.com/v1/places/${placeId}`,
  },

  /** Field masks requested from Places API (New). */
  fieldMasks: {
    placeDetails: "id,displayName,formattedAddress,location,addressComponents",
  },

  /** Bias suggestions to Duri's operating geography. */
  region: {
    languageCode: "en",
    regionCode: "IN",
    includedRegionCodes: ["in"],
  },

  /** UX tuning. */
  minQueryLength: 3,
  debounceMs: 250,
  maxSuggestions: 5,
} as const;

export const isMapsConfigured = () => MAPS_CONFIG.browserKey.length > 0;
