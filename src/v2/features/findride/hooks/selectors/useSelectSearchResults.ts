import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/v2/store";
import {
  hydrateFindRideSearch,
  readPersistedFindRideSearch,
} from "../../store/findRideSearchSlice";

/**
 * Results for Available Rides. Hydrates from sessionStorage once so a reload
 * (or direct link) still shows the last search instead of dropping to empty.
 */
export function useSelectSearchResults() {
  const dispatch = useAppDispatch();
  const { searchResults, totalRides, hasSearched, isSearching, searchError } = useAppSelector(
    (s) => s.findRideSearch,
  );

  useEffect(() => {
    if (hasSearched) return;
    const persisted = readPersistedFindRideSearch();
    if (persisted?.hasSearched) dispatch(hydrateFindRideSearch(persisted));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    rides: searchResults,
    totalRides,
    hasSearched,
    isSearching,
    searchError,
    isEmpty: hasSearched && (searchResults.length === 0 || totalRides < 1),
  };
}
