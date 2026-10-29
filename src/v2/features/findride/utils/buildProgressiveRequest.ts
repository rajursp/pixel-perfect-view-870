import type { FindRideSearchCriteria } from "../types/findRideSearch";
import { progressiveRequestSchema } from "../types/progressiveSearch";

/** Selected calendar date + submission time five minutes ahead in the user's timezone. */
export function buildProgressiveRequest(criteria: FindRideSearchCriteria, now = new Date()) {
  const departure = new Date(now.getTime() + 5 * 60 * 1000);
  const [year, month, day] = criteria.travelDate.split("-").map(Number);
  if (!year || !month || !day) throw new Error("Choose a valid travel date.");
  const selected = new Date(year, month - 1, day, departure.getHours(), departure.getMinutes(), departure.getSeconds());
  const time = [selected.getHours(), selected.getMinutes(), selected.getSeconds()]
    .map((value) => String(value).padStart(2, "0")).join(":");
  return progressiveRequestSchema.parse({
    requiredSeats: criteria.seatsNeeded,
    date: selected.toISOString(),
    time,
    originLatitude: criteria.leavingFrom.lat,
    originLongitude: criteria.leavingFrom.lng,
    destinationLatitude: criteria.goingTo.lat,
    destinationLongitude: criteria.goingTo.lng,
    iterationToken: null,
  });
}