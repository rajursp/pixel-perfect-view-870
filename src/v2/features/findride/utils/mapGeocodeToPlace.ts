import { mapNormalizedToPlaceEndpoint, type NormalizedPlace } from "./mapPlaceDetailsToPlace";
import type { PlaceEndpoint } from "../types/placeEndpoint";

/** Reverse-geocode result → PlaceEndpoint (same mapping rules as Place Details). */
export function mapGeocodeToPlace(d: NormalizedPlace): PlaceEndpoint | null {
  return mapNormalizedToPlaceEndpoint(d);
}
