import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/v2/store";
import {
  setGoingTo,
  setLeavingFrom,
  setSeatsNeeded,
  setTravelDate,
} from "../store/findRideSearchSlice";
import type { PlaceEndpoint } from "../types/placeEndpoint";

/** Read + write the Find Ride form state held in Redux. */
export function useFindRideForm() {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s.findRideSearch);

  return {
    leavingFrom: state.leavingFrom,
    goingTo: state.goingTo,
    travelDate: state.travelDate,
    seatsNeeded: state.seatsNeeded,
    isSearching: state.isSearching,
    searchError: state.searchError,
    setLeavingFrom: useCallback(
      (p: PlaceEndpoint | null) => dispatch(setLeavingFrom(p)),
      [dispatch],
    ),
    setGoingTo: useCallback((p: PlaceEndpoint | null) => dispatch(setGoingTo(p)), [dispatch]),
    setTravelDate: useCallback((d: string) => dispatch(setTravelDate(d)), [dispatch]),
    setSeatsNeeded: useCallback((n: number) => dispatch(setSeatsNeeded(n)), [dispatch]),
  };
}
