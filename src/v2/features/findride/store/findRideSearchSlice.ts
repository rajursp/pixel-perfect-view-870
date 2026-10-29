import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PlaceEndpoint } from "../types/placeEndpoint";
import type { RideCardModel } from "../types/rideCard";
import { FIND_RIDE_LIMITS, FIND_RIDE_STORAGE_KEYS } from "../constants/findRide.constants";
import type { SearchProgress } from "../types/progressiveSearch";

export type FindRideSearchState = {
  leavingFrom: PlaceEndpoint | null;
  goingTo: PlaceEndpoint | null;
  travelDate: string;
  seatsNeeded: number;
  isDetectingLocation: boolean;
  locationError: string | null;
  isSearching: boolean;
  searchError: string | null;
  searchResults: RideCardModel[];
  totalRides: number;
  hasSearched: boolean;
  searchProgress: SearchProgress | null;
};

const todayIso = () => new Date().toISOString().slice(0, 10);

const initialState: FindRideSearchState = {
  leavingFrom: null,
  goingTo: null,
  travelDate: todayIso(),
  seatsNeeded: 1,
  isDetectingLocation: false,
  locationError: null,
  isSearching: false,
  searchError: null,
  searchResults: [],
  totalRides: 0,
  hasSearched: false,
  searchProgress: null,
};

export const findRideSearchSlice = createSlice({
  name: "findRideSearch",
  initialState,
  reducers: {
    setLeavingFrom(state, action: PayloadAction<PlaceEndpoint | null>) {
      state.leavingFrom = action.payload;
    },
    setGoingTo(state, action: PayloadAction<PlaceEndpoint | null>) {
      state.goingTo = action.payload;
    },
    setTravelDate(state, action: PayloadAction<string>) {
      state.travelDate = action.payload;
    },
    setSeatsNeeded(state, action: PayloadAction<number>) {
      const { minSeats, maxSeats } = FIND_RIDE_LIMITS;
      state.seatsNeeded = Math.min(maxSeats, Math.max(minSeats, action.payload));
    },
    setDetectingLocation(state, action: PayloadAction<boolean>) {
      state.isDetectingLocation = action.payload;
      if (action.payload) state.locationError = null;
    },
    setLocationError(state, action: PayloadAction<string | null>) {
      state.locationError = action.payload;
    },
    setSearching(state, action: PayloadAction<boolean>) {
      state.isSearching = action.payload;
      if (action.payload) {
        state.searchError = null;
        state.searchProgress = null;
        state.searchResults = [];
        state.totalRides = 0;
        state.hasSearched = true;
      }
    },
    setSearchProgress(state, action: PayloadAction<SearchProgress>) {
      state.searchProgress = action.payload;
    },
    setSearchError(state, action: PayloadAction<string | null>) {
      state.searchError = action.payload;
      state.isSearching = false;
    },
    setSearchResults(
      state,
      action: PayloadAction<{ rides: RideCardModel[]; totalRides: number }>,
    ) {
      state.searchResults = action.payload.rides;
      state.totalRides = action.payload.totalRides;
      state.isSearching = false;
      state.searchError = null;
      state.hasSearched = true;
    },
    hydrateFindRideSearch(state, action: PayloadAction<Partial<FindRideSearchState>>) {
      Object.assign(state, action.payload, { isSearching: false, isDetectingLocation: false });
    },
  },
});

export const {
  setLeavingFrom,
  setGoingTo,
  setTravelDate,
  setSeatsNeeded,
  setDetectingLocation,
  setLocationError,
  setSearching,
  setSearchProgress,
  setSearchError,
  setSearchResults,
  hydrateFindRideSearch,
} = findRideSearchSlice.actions;

export const findRideSearchReducer = findRideSearchSlice.reducer;

/** Persist search snapshot so Available Rides survives a reload. */
export function persistFindRideSearch(state: FindRideSearchState) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      FIND_RIDE_STORAGE_KEYS.searchState,
      JSON.stringify({
        leavingFrom: state.leavingFrom,
        goingTo: state.goingTo,
        travelDate: state.travelDate,
        seatsNeeded: state.seatsNeeded,
        searchResults: state.searchResults,
        totalRides: state.totalRides,
        hasSearched: state.hasSearched,
      }),
    );
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

export function readPersistedFindRideSearch(): Partial<FindRideSearchState> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(FIND_RIDE_STORAGE_KEYS.searchState);
    return raw ? (JSON.parse(raw) as Partial<FindRideSearchState>) : null;
  } catch {
    return null;
  }
}
