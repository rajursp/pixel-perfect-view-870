import { describe, expect, test } from "bun:test";
import { runProgressiveSearch, MAX_SEARCH_ITERATIONS } from "../../src/v2/features/findride/logic/progressiveSearch";
import { buildProgressiveRequest } from "../../src/v2/features/findride/utils/buildProgressiveRequest";
import { validateFindRideForm } from "../../src/v2/features/findride/utils/validateFindRideForm";
import type { ProgressiveSearchResponse } from "../../src/v2/features/findride/types/progressiveSearch";

const criteria = {
  leavingFrom: { formlocation: "Origin", city: "", area: "", state: null, lat: 17.4435, lng: 78.3772 },
  goingTo: { formlocation: "Destination", city: "", area: "", state: null, lat: 17.4156, lng: 78.4354 },
  travelDate: "2026-10-29", seatsNeeded: 2,
};
const initial = buildProgressiveRequest(criteria, new Date(2026, 9, 29, 10, 0, 0));
const page = (token: string | null, end = false): ProgressiveSearchResponse => ({ results: [], nextIterationToken: token, isProgressiveEnd: end, searchedRadiusKm: 2, nextSearchableRadiusKm: 5 });
const wait = async () => {};

describe("Progressive Find Ride", () => {
  test("uses selected seats, actual coordinates, null initial token, and current time plus five minutes", () => {
    expect(initial).toEqual({ requiredSeats: 2, date: new Date(2026, 9, 29, 10, 5, 0).toISOString(), time: "10:05:00", originLatitude: 17.4435, originLongitude: 78.3772, destinationLatitude: 17.4156, destinationLongitude: 78.4354, iterationToken: null });
  });
  test("retains selected calendar date for future travel", () => {
    const result = buildProgressiveRequest({ ...criteria, travelDate: "2026-11-02" }, new Date(2026, 9, 29, 10, 0, 0));
    expect(result.date).toBe(new Date(2026, 10, 2, 10, 5, 0).toISOString());
  });
  test("continues empty iterations, only updates token, deduplicates rides and stops immediately on matches", async () => {
    const requests: typeof initial[] = [];
    const result = await runProgressiveSearch(initial, { wait, request: async (body) => {
      requests.push(body);
      return requests.length === 1 ? page("next") : { ...page("unused"), results: [{ resultPayload: [{ rideNumber: "R1" }, { rideNumber: "R1" }] }] };
    } });
    expect(requests).toEqual([initial, { ...initial, iterationToken: "next" }]);
    expect(result.rides.map((ride) => ride.id)).toEqual(["R1"]);
  });
  test("stops on end flag even when a next token exists", async () => {
    let count = 0;
    const result = await runProgressiveSearch(initial, { wait, request: async () => { count++; return page("next", true); } });
    expect(count).toBe(1);
    expect(result.totalRides).toBe(0);
  });
  test("stops on null next token", async () => {
    let count = 0;
    await runProgressiveSearch(initial, { wait, request: async () => { count++; return page(null); } });
    expect(count).toBe(1);
  });
  test("rejects repeated tokens", async () => {
    let count = 0;
    await expect(runProgressiveSearch(initial, { wait, request: async () => { count++; return page("same"); } })).rejects.toThrow();
    expect(count).toBe(2);
  });
  test("bounds unique-token iterations", async () => {
    let count = 0;
    await expect(runProgressiveSearch(initial, { wait, request: async () => page(String(++count)) })).rejects.toThrow();
    expect(count).toBe(MAX_SEARCH_ITERATIONS);
  });
  test("propagates failures without further iterations", async () => {
    let count = 0;
    await expect(runProgressiveSearch(initial, { wait, request: async () => { count++; throw new Error("offline"); } })).rejects.toThrow("offline");
    expect(count).toBe(1);
  });
  test("reports backend radius progress", async () => {
    const updates: unknown[] = [];
    await runProgressiveSearch(initial, { wait, request: async () => page(null), onProgress: (update) => updates.push(update) });
    expect(updates).toEqual([{ iteration: 1, searchedRadiusKm: 2, nextSearchableRadiusKm: 5 }]);
  });
  test("rejects nonfinite and out-of-range coordinates", () => {
    expect(validateFindRideForm({ ...criteria, leavingFrom: { ...criteria.leavingFrom, lat: NaN } })).not.toBeNull();
    expect(validateFindRideForm({ ...criteria, goingTo: { ...criteria.goingTo, lng: 181 } })).not.toBeNull();
  });
  test("rejects invalid dates and fractional seats", () => {
    expect(validateFindRideForm({ ...criteria, travelDate: "2026-02-30" })).not.toBeNull();
    expect(validateFindRideForm({ ...criteria, seatsNeeded: 1.5 })).not.toBeNull();
    expect(validateFindRideForm(criteria)).toBeNull();
  });
});