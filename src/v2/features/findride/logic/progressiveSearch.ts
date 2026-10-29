import { mapSearchRidesResponse } from "./responseMapper";
import { progressiveResponseSchema, type ProgressiveSearchRequest, type ProgressiveSearchResponse, type SearchProgress } from "../types/progressiveSearch";
import type { FindRideSearchResult } from "../types/findRideSearch";

export const MAX_SEARCH_ITERATIONS = 20;
type Options = {
  request: (body: ProgressiveSearchRequest) => Promise<ProgressiveSearchResponse>;
  onProgress?: (progress: SearchProgress) => void;
  wait?: () => Promise<void>;
};

/** Sequential, bounded iterations; stop immediately when actual rides become available. */
export async function runProgressiveSearch(initial: ProgressiveSearchRequest, options: Options): Promise<FindRideSearchResult> {
  const seenTokens = new Set<string>();
  let body: ProgressiveSearchRequest = { ...initial, iterationToken: null };
  const wait = options.wait ?? (() => new Promise<void>((resolve) => setTimeout(resolve, 1100)));
  for (let iteration = 1; iteration <= MAX_SEARCH_ITERATIONS; iteration++) {
    const response = progressiveResponseSchema.parse(await options.request(body));
    options.onProgress?.({ iteration, searchedRadiusKm: response.searchedRadiusKm ?? null, nextSearchableRadiusKm: response.nextSearchableRadiusKm ?? null });
    const mapped = mapSearchRidesResponse({ rides: response.results.flatMap((group) => group.resultPayload) });
    const rides = [...new Map(mapped.rides.map((ride) => [ride.id, ride])).values()];
    if (rides.length) return { rides, totalRides: rides.length, message: null };
    const token = response.nextIterationToken;
    if (response.isProgressiveEnd || !token) return { rides: [], totalRides: 0, message: null };
    if (seenTokens.has(token) || iteration === MAX_SEARCH_ITERATIONS) {
      throw new Error("The search couldn’t finish. Please try again.");
    }
    seenTokens.add(token);
    await wait();
    body = { ...initial, iterationToken: token };
  }
  throw new Error("The search couldn’t finish. Please try again.");
}