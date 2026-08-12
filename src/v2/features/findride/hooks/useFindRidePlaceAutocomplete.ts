import { useCallback } from "react";
import { placeDetails } from "@/lib/places.functions";
import { useAppDispatch } from "@/v2/store";
import { setGoingTo, setLeavingFrom } from "../store/findRideSearchSlice";
import { mapNormalizedToPlaceEndpoint } from "../utils/mapPlaceDetailsToPlace";
import type { PlaceEndpoint } from "../types/placeEndpoint";

export type FindRideEndpointField = "leavingFrom" | "goingTo";

/**
 * Resolves a chosen autocomplete suggestion (place id) into a PlaceEndpoint and
 * REPLACES the stored endpoint. Also handles clearing an endpoint.
 */
export function useFindRidePlaceAutocomplete() {
  const dispatch = useAppDispatch();

  const setEndpoint = useCallback(
    (field: FindRideEndpointField, place: PlaceEndpoint | null) => {
      dispatch(field === "leavingFrom" ? setLeavingFrom(place) : setGoingTo(place));
    },
    [dispatch],
  );

  const selectPlaceId = useCallback(
    async (field: FindRideEndpointField, placeId: string, fallbackLabel = "") => {
      try {
        const details = await placeDetails({ data: { placeId } });
        const place = mapNormalizedToPlaceEndpoint(details, fallbackLabel);
        setEndpoint(field, place);
        return place;
      } catch (err) {
        console.error("Place details failed", err);
        setEndpoint(field, null);
        return null;
      }
    },
    [setEndpoint],
  );

  const clearEndpoint = useCallback(
    (field: FindRideEndpointField) => setEndpoint(field, null),
    [setEndpoint],
  );

  return { selectPlaceId, setEndpoint, clearEndpoint };
}
