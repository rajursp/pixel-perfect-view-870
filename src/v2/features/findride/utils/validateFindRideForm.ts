import { FIND_RIDE_LIMITS } from "../constants/findRide.constants";
import type { PlaceEndpoint } from "../types/placeEndpoint";

const isComplete = (p: PlaceEndpoint | null): p is PlaceEndpoint =>
  Boolean(p && p.formlocation && Number.isFinite(p.lat) && Number.isFinite(p.lng) && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180);

/** Returns an error message, or null when the form is valid. */
export function validateFindRideForm(input: {
  leavingFrom: PlaceEndpoint | null;
  goingTo: PlaceEndpoint | null;
  travelDate: string;
  seatsNeeded: number;
}): string | null {
  if (!isComplete(input.leavingFrom))
    return "Pick your “Leaving from” location from the suggestions.";
  if (!isComplete(input.goingTo)) return "Pick your “Going to” location from the suggestions.";
  if (
    input.leavingFrom.formlocation.trim().toLowerCase() ===
    input.goingTo.formlocation.trim().toLowerCase()
  )
    return "“Leaving from” and “Going to” cannot be the same location.";
  const parsed = new Date(`${input.travelDate}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.travelDate) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== input.travelDate)
    return "Choose a valid travel date.";
  if (
    !Number.isInteger(input.seatsNeeded) || input.seatsNeeded < FIND_RIDE_LIMITS.minSeats ||
    input.seatsNeeded > FIND_RIDE_LIMITS.maxSeats
  )
    return `Seats needed must be between ${FIND_RIDE_LIMITS.minSeats} and ${FIND_RIDE_LIMITS.maxSeats}.`;
  return null;
}
