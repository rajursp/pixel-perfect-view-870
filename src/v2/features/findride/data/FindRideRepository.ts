/**
 * Orchestrates Universal Token + Search Rides and maps the payload to RideCards.
 * No React and no host strings here.
 */
import { FIND_RIDE_STORAGE_KEYS } from "../constants/findRide.constants";
import { mapSearchRidesResponse } from "../logic/responseMapper";
import { buildFindRideQuery } from "../utils/buildFindRideQuery";
import type {
  ApiSearchRidesResponse,
  FindRideSearchCriteria,
  FindRideSearchResult,
} from "../types/findRideSearch";
import { fetchUniversalToken, searchRidesRequest } from "./findRide.functions";

const readToken = () => {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(FIND_RIDE_STORAGE_KEYS.universalAccessToken);
  } catch {
    return null;
  }
};

const writeToken = (accessToken: string, refreshToken: string | null) => {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(FIND_RIDE_STORAGE_KEYS.universalAccessToken, accessToken);
    if (refreshToken)
      window.sessionStorage.setItem(FIND_RIDE_STORAGE_KEYS.universalRefreshToken, refreshToken);
  } catch {
    /* ignore */
  }
};

/** Returns a universal token, fetching + storing one when missing (or forced). */
export async function ensureUniversalToken(force = false): Promise<string> {
  if (!force) {
    const existing = readToken();
    if (existing) return existing;
  }
  const token = await fetchUniversalToken({});
  writeToken(token.accessToken, token.refreshToken);
  return token.accessToken;
}

export async function searchRides(
  criteria: FindRideSearchCriteria,
): Promise<FindRideSearchResult> {
  const query = buildFindRideQuery(criteria);

  let token = await ensureUniversalToken();
  let res = await searchRidesRequest({ data: { query, accessToken: token } });

  if (res.status === 401) {
    token = await ensureUniversalToken(true);
    res = await searchRidesRequest({ data: { query, accessToken: token } });
  }
  if (!res.json) throw new Error("Search rides was not authorised. Please try again.");

  return mapSearchRidesResponse(JSON.parse(res.json) as ApiSearchRidesResponse);
}
