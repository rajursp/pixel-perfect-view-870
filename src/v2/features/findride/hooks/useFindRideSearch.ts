import { useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { store, useAppDispatch, useAppSelector } from "@/v2/store";
import { searchRides } from "../data/FindRideRepository";
import {
  persistFindRideSearch,
  setSearchError,
  setSearchResults,
  setSearching,
  setSearchProgress,
} from "../store/findRideSearchSlice";
import { validateFindRideForm } from "../utils/validateFindRideForm";

/** Validate → ensure token → search rides → store results → go to Available Rides. */
export function useFindRideSearch() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const state = useAppSelector((s) => s.findRideSearch);

  const submit = useCallback(async () => {
    const snapshot = store.getState().findRideSearch;
    if (snapshot.isSearching) return false;
    const error = validateFindRideForm(snapshot);
    if (error) {
      dispatch(setSearchError(error));
      return false;
    }

    const { leavingFrom, goingTo } = snapshot;
    if (!leavingFrom || !goingTo) return false;
    dispatch(setSearching(true));
    try {
      const result = await searchRides({
        leavingFrom,
        goingTo,
        travelDate: snapshot.travelDate,
        seatsNeeded: snapshot.seatsNeeded,
      }, (progress) => dispatch(setSearchProgress(progress)));
      dispatch(setSearchResults(result));
      if (!result.rides.length && result.message) dispatch(setSearchError(result.message));
      persistFindRideSearch({
        ...snapshot,
        searchResults: result.rides,
        totalRides: result.totalRides,
        hasSearched: true,
      });
      void navigate({
        to: "/rides",
        search: {
          mode: "easy",
           from: leavingFrom.city || leavingFrom.formlocation,
           to: goingTo.city || goingTo.formlocation,
           date: snapshot.travelDate,
           seats: String(snapshot.seatsNeeded),
        },
      });
      return true;
    } catch (err) {
      console.error("Find a Ride search failed", err);
      dispatch(
        setSearchError(
          err instanceof Error && !(err.name === "ZodError" || err.name === "TimeoutError" || err instanceof TypeError)
            ? err.message : "We couldn't fetch rides. Please try again.",
        ),
      );
      return false;
    } finally {
      dispatch(setSearching(false));
    }
  }, [dispatch, navigate]);

  return { submit, isSearching: state.isSearching, searchError: state.searchError, searchProgress: state.searchProgress };
}
