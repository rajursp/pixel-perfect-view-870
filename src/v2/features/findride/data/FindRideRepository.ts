/**
 * Orchestrates Universal Token + Search Rides and maps the payload to RideCards.
 * No React and no host strings here.
 */
import { FIND_RIDE_STORAGE_KEYS } from "../constants/findRide.constants";
import { runProgressiveSearch } from "../logic/progressiveSearch";
import { buildProgressiveRequest } from "../utils/buildProgressiveRequest";
import type {
  FindRideSearchCriteria,
  FindRideSearchResult,
} from "../types/findRideSearch";
import { fetchUniversalToken, searchRidesRequest } from "./findRide.functions";
import { progressiveResponseSchema, type SearchProgress } from "../types/progressiveSearch";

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
  const response = await fetchUniversalToken({});
  if (!response.ok) throw new Error(response.error);
  const token = response.data;
  writeToken(token.accessToken, token.refreshToken);
  return token.accessToken;
}

export async function searchRides(
  criteria: FindRideSearchCriteria,
  onProgress?: (progress: SearchProgress) => void,
): Promise<FindRideSearchResult> {
  const initial = buildProgressiveRequest(criteria);
  let token = await ensureUniversalToken();
  return runProgressiveSearch(initial, {
    ...(onProgress ? { onProgress } : {}),
    request: async (body) => {
      console.info("[ProgressiveSearch] request", body);
      let response = await searchRidesRequest({ data: { body, accessToken: token } });
      if (!response.ok) throw new Error(response.error);
      let res = response.data;
      if (res.status === 401) {
        token = await ensureUniversalToken(true);
        response = await searchRidesRequest({ data: { body, accessToken: token } });
        if (!response.ok) throw new Error(response.error);
        res = response.data;
      }
      console.info("[ProgressiveSearch] response", response);
      if (!res.json) throw new Error("Your search session expired. Please try again.");
      return progressiveResponseSchema.parse(JSON.parse(res.json));
    },
  });
}
