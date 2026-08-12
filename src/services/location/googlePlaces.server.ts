/**
 * Server-side Google Places access (legacy Autocomplete + Place Details).
 * Never imported by client code — only through src/lib/places.functions.ts.
 */
import { GOOGLE_MAPS_CONFIG as CFG } from "@/services/config/googleMaps";

export type NormalizedSuggestion = {
  placeId: string;
  primary: string;
  secondary?: string;
  description: string;
};

export type NormalizedPlaceDetails = {
  placeId: string | null;
  name: string | null;
  formattedAddress: string | null;
  lat: number | null;
  lng: number | null;
  area: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  postalCode: string | null;
};

type LegacyAutocomplete = {
  status?: string;
  error_message?: string;
  predictions?: Array<{
    description?: string;
    place_id?: string;
    structured_formatting?: { main_text?: string; secondary_text?: string };
  }>;
};

type LegacyComponent = { long_name?: string; short_name?: string; types?: string[] };

type LegacyDetails = {
  status?: string;
  error_message?: string;
  result?: {
    place_id?: string;
    name?: string;
    formatted_address?: string;
    geometry?: { location?: { lat?: number; lng?: number } };
    address_components?: LegacyComponent[];
  };
};

const serverKey = () => process.env[CFG.keys.serverKeyEnv]?.trim();

const pick = (comps: LegacyComponent[], ...types: string[]) => {
  for (const t of types) {
    const hit = comps.find((c) => c.types?.includes(t))?.long_name;
    if (hit) return hit;
  }
  return null;
};

export async function autocompleteSuggestions(
  input: string,
  sessionToken?: string,
): Promise<NormalizedSuggestion[]> {
  const key = serverKey();
  if (!key) return await gatewayAutocomplete(input, sessionToken);

  const url = new URL(CFG.google.autocomplete);
  url.searchParams.set("input", input);
  url.searchParams.set("key", key);
  url.searchParams.set("language", CFG.params.language);
  url.searchParams.set("types", CFG.params.types);
  url.searchParams.set("components", CFG.params.components);
  url.searchParams.set("region", CFG.params.region);
  if (sessionToken) url.searchParams.set("sessiontoken", sessionToken);

  const res = await fetch(url, { headers: { accept: "*/*" } });
  if (!res.ok) {
    console.error(`Places autocomplete failed [${res.status}]: ${await res.text()}`);
    return await gatewayAutocomplete(input, sessionToken);
  }
  const data = (await res.json()) as LegacyAutocomplete;
  if (data.status === "ZERO_RESULTS") return [];
  if (data.status !== "OK") {
    console.error(`Places autocomplete status ${data.status}: ${data.error_message ?? ""}`);
    return await gatewayAutocomplete(input, sessionToken);
  }
  return (data.predictions ?? [])
    .filter((p) => p.place_id)
    .slice(0, CFG.maxSuggestions)
    .map((p) => ({
      placeId: p.place_id as string,
      primary: p.structured_formatting?.main_text ?? p.description ?? "",
      ...(p.structured_formatting?.secondary_text
        ? { secondary: p.structured_formatting.secondary_text }
        : {}),
      description: p.description ?? p.structured_formatting?.main_text ?? "",
    }));
}

export async function placeDetailsById(placeId: string): Promise<NormalizedPlaceDetails> {
  const key = serverKey();
  if (!key) return await gatewayDetails(placeId);

  const url = new URL(CFG.google.placeDetails);
  url.searchParams.set("place_id", placeId);
  url.searchParams.set("fields", CFG.params.detailFields);
  url.searchParams.set("key", key);
  url.searchParams.set("language", CFG.params.language);

  const res = await fetch(url, { headers: { accept: "*/*" } });
  if (!res.ok) {
    console.error(`Place details failed [${res.status}]: ${await res.text()}`);
    return await gatewayDetails(placeId);
  }
  const data = (await res.json()) as LegacyDetails;
  if (data.status !== "OK" || !data.result) {
    console.error(`Place details status ${data.status}: ${data.error_message ?? ""}`);
    return await gatewayDetails(placeId);
  }
  const r = data.result;
  const comps = r.address_components ?? [];
  return {
    placeId: r.place_id ?? placeId,
    name: r.name ?? null,
    formattedAddress: r.formatted_address ?? null,
    lat: r.geometry?.location?.lat ?? null,
    lng: r.geometry?.location?.lng ?? null,
    area: pick(comps, "sublocality_level_1", "sublocality", "neighborhood"),
    city: pick(comps, "locality", "administrative_area_level_2"),
    state: pick(comps, "administrative_area_level_1"),
    country: pick(comps, "country"),
    postalCode: pick(comps, "postal_code"),
  };
}

/* ---------- Connector gateway fallback (Places API New) ---------- */

const gatewayHeaders = () => {
  const lovableKey = process.env[CFG.keys.gatewayLovableKeyEnv];
  const connKey = process.env[CFG.keys.gatewayConnectionKeyEnv];
  if (!lovableKey || !connKey) throw new Error("Google Places credentials are not configured");
  return { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": connKey };
};

async function gatewayAutocomplete(
  input: string,
  sessionToken?: string,
): Promise<NormalizedSuggestion[]> {
  const res = await fetch(`${CFG.gateway.base}${CFG.gateway.autocomplete}`, {
    method: "POST",
    headers: { ...gatewayHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify({
      input,
      languageCode: CFG.params.language,
      regionCode: "IN",
      includedRegionCodes: ["in"],
      ...(sessionToken ? { sessionToken } : {}),
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`Gateway autocomplete failed [${res.status}]: ${body}`);
    throw new Error(`Places autocomplete failed [${res.status}]`);
  }
  const data = (await res.json()) as {
    suggestions?: Array<{
      placePrediction?: {
        placeId?: string;
        text?: { text?: string };
        structuredFormat?: { mainText?: { text?: string }; secondaryText?: { text?: string } };
      };
    }>;
  };
  return (data.suggestions ?? [])
    .map((s) => s.placePrediction)
    .filter((p): p is NonNullable<typeof p> => Boolean(p?.placeId))
    .slice(0, CFG.maxSuggestions)
    .map((p) => ({
      placeId: p.placeId as string,
      primary: p.structuredFormat?.mainText?.text ?? p.text?.text ?? "",
      ...(p.structuredFormat?.secondaryText?.text
        ? { secondary: p.structuredFormat.secondaryText.text }
        : {}),
      description: p.text?.text ?? p.structuredFormat?.mainText?.text ?? "",
    }));
}

async function gatewayDetails(placeId: string): Promise<NormalizedPlaceDetails> {
  const res = await fetch(`${CFG.gateway.base}${CFG.gateway.placeDetails(placeId)}`, {
    headers: { ...gatewayHeaders(), "X-Goog-FieldMask": CFG.gateway.detailsFieldMask },
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`Gateway place details failed [${res.status}]: ${body}`);
    throw new Error(`Place details failed [${res.status}]`);
  }
  const data = (await res.json()) as {
    displayName?: { text?: string };
    formattedAddress?: string;
    location?: { latitude?: number; longitude?: number };
    addressComponents?: Array<{ longText?: string; types?: string[] }>;
  };
  const comps: LegacyComponent[] = (data.addressComponents ?? []).map((c) => ({
    ...(c.longText ? { long_name: c.longText } : {}),
    ...(c.types ? { types: c.types } : {}),
  }));
  return {
    placeId,
    name: data.displayName?.text ?? null,
    formattedAddress: data.formattedAddress ?? null,
    lat: data.location?.latitude ?? null,
    lng: data.location?.longitude ?? null,
    area: pick(comps, "sublocality_level_1", "sublocality", "neighborhood"),
    city: pick(comps, "locality", "administrative_area_level_2"),
    state: pick(comps, "administrative_area_level_1"),
    country: pick(comps, "country"),
    postalCode: pick(comps, "postal_code"),
  };
}

/* ---------- Reverse geocoding (lat/lng -> address) ---------- */

const normalizeGeocodeResult = (
  r: NonNullable<LegacyDetails["result"]> & { place_id?: string },
  lat: number,
  lng: number,
): NormalizedPlaceDetails => {
  const comps = r.address_components ?? [];
  const area = pick(comps, "sublocality_level_1", "sublocality", "neighborhood");
  const city = pick(comps, "locality", "administrative_area_level_2");
  return {
    placeId: r.place_id ?? null,
    name: area ?? city ?? r.formatted_address ?? "Current location",
    formattedAddress: r.formatted_address ?? null,
    lat: r.geometry?.location?.lat ?? lat,
    lng: r.geometry?.location?.lng ?? lng,
    area,
    city,
    state: pick(comps, "administrative_area_level_1"),
    country: pick(comps, "country"),
    postalCode: pick(comps, "postal_code"),
  };
};

export async function reverseGeocode(lat: number, lng: number): Promise<NormalizedPlaceDetails> {
  const key = serverKey();
  const latlng = `${lat},${lng}`;

  if (key) {
    const url = new URL(CFG.google.geocode);
    url.searchParams.set("latlng", latlng);
    url.searchParams.set("key", key);
    url.searchParams.set("language", CFG.params.language);
    const res = await fetch(url, { headers: { accept: "*/*" } });
    if (res.ok) {
      const data = (await res.json()) as LegacyDetails & {
        results?: NonNullable<LegacyDetails["result"]>[];
      };
      const first = data.results?.[0];
      if (data.status === "OK" && first) return normalizeGeocodeResult(first, lat, lng);
      console.error(`Reverse geocode status ${data.status}: ${data.error_message ?? ""}`);
    } else {
      console.error(`Reverse geocode failed [${res.status}]: ${await res.text()}`);
    }
  }

  const res = await fetch(
    `${CFG.gateway.base}${CFG.gateway.geocode}?latlng=${encodeURIComponent(latlng)}&language=${CFG.params.language}`,
    { headers: gatewayHeaders() },
  );
  if (!res.ok) {
    const body = await res.text();
    console.error(`Gateway reverse geocode failed [${res.status}]: ${body}`);
    throw new Error(`Reverse geocode failed [${res.status}]`);
  }
  const data = (await res.json()) as {
    status?: string;
    results?: NonNullable<LegacyDetails["result"]>[];
  };
  const first = data.results?.[0];
  if (!first) throw new Error("Reverse geocode returned no results");
  return normalizeGeocodeResult(first, lat, lng);
}
