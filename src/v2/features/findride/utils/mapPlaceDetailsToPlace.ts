import type { PlaceEndpoint } from "../types/placeEndpoint";

/** Normalized place details returned by the Google server functions. */
export type NormalizedPlace = {
  placeId: string | null;
  name: string | null;
  formattedAddress: string | null;
  lat: number | null;
  lng: number | null;
  area: string | null;
  city: string | null;
  state: string | null;
};

/**
 * Map normalized Google details/geocode data into a PlaceEndpoint.
 * `area` never falls back to a POI/establishment title.
 */
export function mapNormalizedToPlaceEndpoint(
  d: NormalizedPlace,
  fallbackLabel = "",
): PlaceEndpoint | null {
  const formlocation = d.formattedAddress ?? fallbackLabel;
  if (!formlocation || d.lat == null || d.lng == null) return null;

  const firstPart = formlocation.split(",")[0]?.trim() ?? "";

  return {
    formlocation,
    city: d.city ?? d.area ?? firstPart,
    area: d.area ?? d.city ?? firstPart,
    lat: d.lat,
    lng: d.lng,
    state: d.state ?? null,
    ...(d.placeId ? { placeId: d.placeId } : {}),
    displayText: formlocation,
  };
}
