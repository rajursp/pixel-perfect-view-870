/**
 * Google Places API (New) autocomplete service.
 * Keys/endpoints come from src/services/config/maps.config.ts so they can be
 * replaced with production credentials without touching the UI.
 *
 * When no key is configured the service degrades gracefully to local
 * suggestions (saved locations / history), so the UI never breaks.
 */
import { MAPS_CONFIG, isMapsConfigured } from "@/services/config/maps.config";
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

export async function fetchLocationSuggestions(
  query: string,
  options: { sessionToken?: string; localPool?: string[]; signal?: AbortSignal } = {},
): Promise<LocationSuggestion[]> {
  const trimmed = query.trim();
  if (trimmed.length < MAPS_CONFIG.minQueryLength) return [];

  const local = localMatches(trimmed, options.localPool ?? []);
  if (!isMapsConfigured()) return local;

  try {
    const res = await fetch(MAPS_CONFIG.endpoints.autocomplete, {
      method: "POST",
      ...(options.signal ? { signal: options.signal } : {}),
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": MAPS_CONFIG.browserKey,
      },
      body: JSON.stringify({
        input: trimmed,
        languageCode: MAPS_CONFIG.region.languageCode,
        regionCode: MAPS_CONFIG.region.regionCode,
        includedRegionCodes: MAPS_CONFIG.region.includedRegionCodes,
        ...(options.sessionToken ? { sessionToken: options.sessionToken } : {}),
      }),
    });

    if (!res.ok) {
      console.error(`Places autocomplete failed [${res.status}]: ${await res.text()}`);
      return local;
    }

    const data = (await res.json()) as { suggestions?: GoogleSuggestion[] };
    const mapped = (data.suggestions ?? [])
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

  if (suggestion.source !== "google" || !isMapsConfigured()) return base;

  try {
    const res = await fetch(MAPS_CONFIG.endpoints.placeDetails(suggestion.placeId), {
      ...(options.signal ? { signal: options.signal } : {}),
      headers: {
        "X-Goog-Api-Key": MAPS_CONFIG.browserKey,
        "X-Goog-FieldMask": MAPS_CONFIG.fieldMasks.placeDetails,
      },
    });

    if (!res.ok) {
      console.error(`Place details failed [${res.status}]: ${await res.text()}`);
      return base;
    }

    const data = (await res.json()) as {
      displayName?: { text?: string };
      formattedAddress?: string;
      location?: { latitude?: number; longitude?: number };
      addressComponents?: AddressComponent[];
    };
    const comps = data.addressComponents ?? [];

    return {
      ...base,
      label: data.displayName?.text ?? base.label,
      formattedAddress: data.formattedAddress ?? base.formattedAddress,
      lat: data.location?.latitude ?? null,
      lng: data.location?.longitude ?? null,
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
