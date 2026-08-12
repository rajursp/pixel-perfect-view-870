/**
 * GOOGLE MAPS / PLACES SERVICE CONFIG — REPLACE-ABLE.
 *
 * All Google API URLs, query defaults and key references live here so they can
 * be swapped for production credentials without touching UI or service code.
 *
 * Server key: process.env.GOOGLE_API_KEY (secret, server-side only).
 * Gateway fallback: LOVABLE_API_KEY + GOOGLE_MAPS_API_KEY (Lovable connector).
 */

export const GOOGLE_MAPS_CONFIG = {
  /** Env var names (read server-side only). */
  keys: {
    /** Primary Google API key used for the legacy Places endpoints. */
    serverKeyEnv: "GOOGLE_API_KEY",
    /** Lovable connector gateway credentials (fallback). */
    gatewayLovableKeyEnv: "LOVABLE_API_KEY",
    gatewayConnectionKeyEnv: "GOOGLE_MAPS_API_KEY",
  },

  /** Direct Google endpoints (legacy Places API — GET, no body). */
  google: {
    base: "https://maps.googleapis.com",
    autocomplete: "https://maps.googleapis.com/maps/api/place/autocomplete/json",
    placeDetails: "https://maps.googleapis.com/maps/api/place/details/json",
    geocode: "https://maps.googleapis.com/maps/api/geocode/json",
  },

  /** App proxy routes (used by the browser). */
  proxy: {
    autocomplete: "/api/google/places/autocomplete/json",
    placeDetails: "/api/google/places/details/json",
  },

  /** Connector gateway (Places API New) — used only if the server key fails. */
  gateway: {
    base: "https://connector-gateway.lovable.dev/google_maps",
    autocomplete: "/places/v1/places:autocomplete",
    placeDetails: (placeId: string) => `/places/v1/places/${encodeURIComponent(placeId)}`,
    detailsFieldMask: "id,displayName,formattedAddress,location,addressComponents",
    geocode: "/maps/api/geocode/json",
  },

  /** Standard query params for Find Ride (India restricted). */
  params: {
    language: "en",
    region: "in",
    components: "country:IN",
    types: "establishment|geocode",
    detailFields: "place_id,name,geometry,formatted_address,address_components,types",
  },

  /** UX tuning. */
  minQueryLength: 3,
  debounceMs: 250,
  maxSuggestions: 5,
} as const;
