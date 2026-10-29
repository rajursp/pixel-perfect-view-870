export const FIND_RIDE_PATHS = {
  universalToken: "/api/test/show-token",
  searchRides: "/api/Search/progressive",
} as const;

export const FIND_RIDE_STORAGE_KEYS = {
  universalAccessToken: "universalAccessToken",
  universalRefreshToken: "universalRefreshToken",
  searchState: "findRideSearchState",
} as const;

export const FIND_RIDE_LIMITS = {
  minSeats: 1,
  maxSeats: 6,
  minAutocompleteChars: 2,
} as const;

export const FIND_RIDE_DEFAULT_TIME = "Any";
export const FIND_RIDE_CONTEXT = "findride";
