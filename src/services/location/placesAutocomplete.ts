/**
 * Location autocomplete service (Google Places).
 *
 * All URLs, query defaults and key references live in
 * src/services/config/googleMaps.ts. Requests are proxied through server
 * functions (src/lib/places.functions.ts) so the API key never reaches
 * the browser.
 */
import { GOOGLE_MAPS_CONFIG as CFG } from "@/services/config/googleMaps";
import {
  placeDetails,
  placesAutocomplete,
  reverseGeocodeLocation,
} from "@/lib/places.functions";
import type { LocationGeography, LocationSuggestion } from "./types";

const localMatches = (query: string, pool: string[]): LocationSuggestion[] => {
  const q = query.trim().toLowerCase();
  return pool
    .filter((p) => p.toLowerCase().includes(q))
    .slice(0, CFG.maxSuggestions)
    .map((p) => ({
      placeId: `local:${p}`,
      primary: p,
      description: p,
      source: "local" as const,
    }));
};

export async function fetchLocationSuggestions(
  query: string,
  options: { sessionToken?: string; localPool?: string[]; signal?: AbortSignal } = {},
): Promise<LocationSuggestion[]> {
  const trimmed = query.trim();
  if (trimmed.length < CFG.minQueryLength) return [];

  const local = localMatches(trimmed, options.localPool ?? []);

  try {
    const results = await placesAutocomplete({
      data: {
        input: trimmed,
        ...(options.sessionToken ? { sessionToken: options.sessionToken } : {}),
      },
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const mapped: LocationSuggestion[] = (results ?? []).map((s) => ({
      placeId: s.placeId,
      primary: s.primary,
      ...(s.secondary ? { secondary: s.secondary } : {}),
      description: s.description,
      source: "google" as const,
    }));
    return mapped.length ? mapped : local;
  } catch (err) {
    if ((err as Error)?.name === "AbortError") return [];
    console.error("Places autocomplete error", err);
    return local;
  }
}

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
    area: null,
    state: null,
    country: null,
    postalCode: null,
    source: suggestion.source,
    capturedAt: new Date().toISOString(),
  };

  if (suggestion.source !== "google") return base;

  try {
    const d = await placeDetails({
      data: { placeId: suggestion.placeId },
      ...(options.signal ? { signal: options.signal } : {}),
    });

    return {
      ...base,
      label: d.name ?? base.label,
      formattedAddress: d.formattedAddress ?? base.formattedAddress,
      lat: d.lat,
      lng: d.lng,
      city: d.city ?? d.area,
      area: d.area ?? d.city,
      state: d.state,
      country: d.country,
      postalCode: d.postalCode,
    };
  } catch (err) {
    if ((err as Error)?.name !== "AbortError") console.error("Place details error", err);
    return base;
  }
}

/** Geography for the "Current location" chip, using the browser geolocation API. */
export async function fetchCurrentLocationGeography(): Promise<LocationGeography | null> {
  if (typeof navigator === "undefined" || !navigator.geolocation) return null;

  const coords = await new Promise<{ lat: number; lng: number } | null>((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 8000 },
    );
  });
  if (!coords) return null;

  const base: LocationGeography = {
    placeId: null,
    label: "Current location",
    formattedAddress: null,
    lat: coords.lat,
    lng: coords.lng,
    city: null,
    area: null,
    state: null,
    country: null,
    postalCode: null,
    source: "current-location",
    capturedAt: new Date().toISOString(),
  };

  try {
    const d = await reverseGeocodeLocation({ data: { lat: coords.lat, lng: coords.lng } });
    return {
      ...base,
      placeId: d.placeId,
      label: d.name ?? d.city ?? base.label,
      formattedAddress: d.formattedAddress,
      lat: d.lat ?? coords.lat,
      lng: d.lng ?? coords.lng,
      city: d.city ?? d.area,
      area: d.area ?? d.city,
      state: d.state,
      country: d.country,
      postalCode: d.postalCode,
    };
  } catch (err) {
    console.error("Reverse geocode error", err);
    return base;
  }
}

