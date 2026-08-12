/**
 * Location autocomplete service (Google Places API New).
 *
 * Requests are proxied through server functions in src/lib/places.functions.ts
 * so the API credentials never reach the browser. Keys/endpoints for a direct
 * browser-key setup still live in src/services/config/maps.config.ts and are
 * used as a fallback when a VITE key is provided.
 */
import { MAPS_CONFIG } from "@/services/config/maps.config";
import { placeDetails, placesAutocomplete } from "@/lib/places.functions";
import type { LocationGeography, LocationSuggestion } from "./types";

type GoogleSuggestion = {
  placePrediction?: {
    placeId?: string;
    text?: { text?: string };
    structuredFormat?: { mainText?: { text?: string }; secondaryText?: { text?: string } };
  };
};

const localMatches = (query: string, pool: string[]): LocationSuggestion[] => {
  const q = query.trim().toLowerCase();
  return pool
    .filter((p) => p.toLowerCase().includes(q))
    .slice(0, MAPS_CONFIG.maxSuggestions)
    .map((p) => ({
      placeId: `local:${p}`,
      primary: p,
      description: p,
      source: "local" as const,
    }));
};

const mapSuggestions = (suggestions: GoogleSuggestion[]): LocationSuggestion[] =>
  suggestions
    .map((s) => s.placePrediction)
    .filter((p): p is NonNullable<GoogleSuggestion["placePrediction"]> => Boolean(p?.placeId))
    .slice(0, MAPS_CONFIG.maxSuggestions)
    .map((p) => ({
      placeId: p.placeId as string,
      primary: p.structuredFormat?.mainText?.text ?? p.text?.text ?? "",
      ...(p.structuredFormat?.secondaryText?.text
        ? { secondary: p.structuredFormat.secondaryText.text }
        : {}),
      description: p.text?.text ?? p.structuredFormat?.mainText?.text ?? "",
      source: "google" as const,
    }));

export async function fetchLocationSuggestions(
  query: string,
  options: { sessionToken?: string; localPool?: string[]; signal?: AbortSignal } = {},
): Promise<LocationSuggestion[]> {
  const trimmed = query.trim();
  if (trimmed.length < MAPS_CONFIG.minQueryLength) return [];

  const local = localMatches(trimmed, options.localPool ?? []);

  try {
    const data = await placesAutocomplete({
      data: {
        input: trimmed,
        ...(options.sessionToken ? { sessionToken: options.sessionToken } : {}),
      },
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const mapped = mapSuggestions((data?.suggestions ?? []) as GoogleSuggestion[]);
    return mapped.length ? mapped : local;
  } catch (err) {
    if ((err as Error)?.name === "AbortError") return [];
    console.error("Places autocomplete error", err);
    return local;
  }
}

type AddressComponent = { longText?: string; shortText?: string; types?: string[] };

const pick = (components: AddressComponent[], type: string) =>
  components.find((c) => c.types?.includes(type))?.longText ?? null;

/** Resolve full geography for a chosen suggestion (lat/lng, city, state, etc). */
export async function fetchLocationGeography(
  suggestion: LocationSuggestion,
  options: { signal?: AbortSignal } = {},
): Promise<LocationGeography> {
  const base: LocationGeography = {
    placeId: suggestion.source === "google" ? suggestion.placeId : null,
    label: suggestion.primary || suggestion.description,
    formattedAddress: suggestion.secondary
      ? `${suggestion.primary}, ${suggestion.secondary}`
      : suggestion.description,
    lat: null,
    lng: null,
    city: null,
    state: null,
    country: null,
    postalCode: null,
    source: suggestion.source,
    capturedAt: new Date().toISOString(),
  };

  if (suggestion.source !== "google") return base;

  try {
    const data = await placeDetails({
      data: { placeId: suggestion.placeId },
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const comps = (data?.addressComponents ?? []) as AddressComponent[];

    return {
      ...base,
      label: data?.displayName?.text ?? base.label,
      formattedAddress: data?.formattedAddress ?? base.formattedAddress,
      lat: data?.location?.latitude ?? null,
      lng: data?.location?.longitude ?? null,
      city: pick(comps, "locality") ?? pick(comps, "administrative_area_level_2"),
      state: pick(comps, "administrative_area_level_1"),
      country: pick(comps, "country"),
      postalCode: pick(comps, "postal_code"),
    };
  } catch (err) {
    if ((err as Error)?.name !== "AbortError") console.error("Place details error", err);
    return base;
  }
}

/** Geography for the "Current location" chip, using the browser geolocation API. */
export async function fetchCurrentLocationGeography(): Promise<LocationGeography | null> {
  if (typeof navigator === "undefined" || !navigator.geolocation) return null;
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          placeId: null,
          label: "Current location",
          formattedAddress: null,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          city: null,
          state: null,
          country: null,
          postalCode: null,
          source: "current-location",
          capturedAt: new Date().toISOString(),
        }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 8000 },
    );
  });
}
