import { FIND_RIDE_LIMITS } from "../constants/findRide.constants";
import type { PlaceEndpoint } from "../types/placeEndpoint";

const isComplete = (p: PlaceEndpoint | null): p is PlaceEndpoint =>
  Boolean(p && p.formlocation && p.lat != null && p.lng != null);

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
  if (!input.travelDate) return "Choose your travel date.";
  if (
    input.seatsNeeded < FIND_RIDE_LIMITS.minSeats ||
    input.seatsNeeded > FIND_RIDE_LIMITS.maxSeats
  )
    return `Seats needed must be between ${FIND_RIDE_LIMITS.minSeats} and ${FIND_RIDE_LIMITS.maxSeats}.`;
  return null;
}
