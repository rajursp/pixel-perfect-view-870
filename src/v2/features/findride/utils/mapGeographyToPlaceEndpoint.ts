import type { LocationGeography } from "@/services/location/types";
import type { PlaceEndpoint } from "../types/placeEndpoint";

/**
 * Map an autocomplete/geolocation LocationGeography into the structured
 * PlaceEndpoint stored in Redux. Returns null when coordinates are missing
 * (i.e. the user typed free text instead of picking a suggestion).
 */
export function mapGeographyToPlaceEndpoint(
  geo: LocationGeography | null,
): PlaceEndpoint | null {
  if (!geo || geo.lat == null || geo.lng == null) return null;
  const formlocation = geo.formattedAddress ?? geo.label;
  if (!formlocation) return null;

  const firstPart = formlocation.split(",")[0]?.trim() ?? "";

  return {
    formlocation,
    city: geo.city ?? geo.area ?? firstPart,
    area: geo.area ?? geo.city ?? firstPart,
    lat: geo.lat,
    lng: geo.lng,
    state: geo.state,
    ...(geo.placeId ? { placeId: geo.placeId } : {}),
    displayText: formlocation,
  };
}
