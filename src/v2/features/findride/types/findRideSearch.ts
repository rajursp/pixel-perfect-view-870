import type { PlaceEndpoint } from "./placeEndpoint";
import type { RideCardModel } from "./rideCard";

export type FindRideSearchCriteria = {
  leavingFrom: PlaceEndpoint;
  goingTo: PlaceEndpoint;
  /** YYYY-MM-DD */
  travelDate: string;
  seatsNeeded: number;
  time?: string;
};

/** Raw ride item from GET {OFFER_API_BASE}/rides (keys vary). */
export type ApiRide = Record<string, unknown>;

export type ApiSearchRidesResponse = {
  rides?: ApiRide[];
  data?: ApiRide[];
  results?: ApiRide[];
  totalRides?: number;
  TotalRides?: number;
  availableRidesCount?: number;
  errorMessage?: string;
};

export type FindRideSearchResult = {
  rides: RideCardModel[];
  totalRides: number;
  /** API-provided notice, e.g. invalid date input. */
  message: string | null;
};

export type UniversalTokenResponse = {
  accessToken?: string;
  refreshToken?: string;
  access_token?: string;
  refresh_token?: string;
};
