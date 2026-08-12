import { useCallback, useEffect, useRef } from "react";
import { reverseGeocodeLocation } from "@/lib/places.functions";
import { useAppDispatch, useAppSelector } from "@/v2/store";
import {
  setDetectingLocation,
  setLeavingFrom,
  setLocationError,
} from "../store/findRideSearchSlice";
import { mapGeocodeToPlace } from "../utils/mapGeocodeToPlace";

const GEO_ERROR =
  "We couldn't get your location. Allow location access or type where you're leaving from.";

/**
 * GPS → reverse geocode → PlaceEndpoint → Redux leavingFrom.
 * `autoDetectOnce` runs the flow a single time on mount (page load).
 */
export function useFindRideCurrentLocation(options: { autoDetectOnce?: boolean } = {}) {
  const dispatch = useAppDispatch();
  const isDetecting = useAppSelector((s) => s.findRideSearch.isDetectingLocation);
  const locationError = useAppSelector((s) => s.findRideSearch.locationError);
  const hasLeavingFrom = useAppSelector((s) => Boolean(s.findRideSearch.leavingFrom));
  const ranRef = useRef(false);

  const detect = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      dispatch(setLocationError(GEO_ERROR));
      return null;
    }
    dispatch(setDetectingLocation(true));

    const coords = await new Promise<{ lat: number; lng: number } | null>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => resolve(null),
        { enableHighAccuracy: false, timeout: 10000 },
      );
    });

    if (!coords) {
      dispatch(setDetectingLocation(false));
      dispatch(setLocationError(GEO_ERROR));
      return null;
    }

    try {
      const details = await reverseGeocodeLocation({ data: coords });
      const place = mapGeocodeToPlace(details);
      dispatch(setDetectingLocation(false));
      if (!place) {
        dispatch(setLocationError(GEO_ERROR));
        return null;
      }
      dispatch(setLeavingFrom(place));
      return place;
    } catch (err) {
      console.error("Reverse geocode failed", err);
      dispatch(setDetectingLocation(false));
      dispatch(setLocationError(GEO_ERROR));
      return null;
    }
  }, [dispatch]);

  useEffect(() => {
    if (!options.autoDetectOnce || ranRef.current || hasLeavingFrom) return;
    ranRef.current = true;
    void detect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.autoDetectOnce]);

  return { detect, isDetecting, locationError };
}
