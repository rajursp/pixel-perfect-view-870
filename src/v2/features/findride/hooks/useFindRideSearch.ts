import { useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAppDispatch, useAppSelector } from "@/v2/store";
import { searchRides } from "../data/FindRideRepository";
import {
  persistFindRideSearch,
  setSearchError,
  setSearchResults,
  setSearching,
} from "../store/findRideSearchSlice";
import { validateFindRideForm } from "../utils/validateFindRideForm";

/** Validate → ensure token → search rides → store results → go to Available Rides. */
export function useFindRideSearch() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const state = useAppSelector((s) => s.findRideSearch);

  const submit = useCallback(async () => {
    const error = validateFindRideForm(state);
    if (error) {
      dispatch(setSearchError(error));
      return false;
    }

    dispatch(setSearching(true));
    try {
      const result = await searchRides({
        leavingFrom: state.leavingFrom!,
        goingTo: state.goingTo!,
        travelDate: state.travelDate,
        seatsNeeded: state.seatsNeeded,
      });
      dispatch(setSearchResults(result));
      if (!result.rides.length && result.message) dispatch(setSearchError(result.message));
      persistFindRideSearch({
        ...state,
        searchResults: result.rides,
        totalRides: result.totalRides,
        hasSearched: true,
      });
      void navigate({
        to: "/rides",
        search: {
          mode: "easy",
          from: state.leavingFrom!.city || state.leavingFrom!.formlocation,
          to: state.goingTo!.city || state.goingTo!.formlocation,
          date: state.travelDate,
          seats: String(state.seatsNeeded),
        },
      });
      return true;
    } catch (err) {
      console.error("Find a Ride search failed", err);
      dispatch(
        setSearchError(
          err instanceof Error ? err.message : "We couldn't fetch rides. Please try again.",
        ),
      );
      return false;
    }
  }, [dispatch, navigate, state]);

  return { submit, isSearching: state.isSearching, searchError: state.searchError };
}
