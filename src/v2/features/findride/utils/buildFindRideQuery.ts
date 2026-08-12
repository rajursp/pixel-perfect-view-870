import { FIND_RIDE_CONTEXT, FIND_RIDE_DEFAULT_TIME } from "../constants/findRide.constants";
import type { FindRideSearchCriteria } from "../types/findRideSearch";

/** Exact query param names expected by GET {OFFER_API_BASE}/rides. */
export function buildFindRideQuery(criteria: FindRideSearchCriteria): Record<string, string> {
  const { leavingFrom: f, goingTo: t } = criteria;
  return {
    context: FIND_RIDE_CONTEXT,
    formlocation: f.formlocation,
    fromcity: f.city,
    fromarea: f.area,
    fromlat: String(f.lat),
    fromlong: String(f.lng),
    fromstate: f.state ?? "",
    tolocation: t.formlocation,
    tocity: t.city,
    toarea: t.area,
    tolat: String(t.lat),
    tolong: String(t.lng),
    tostate: t.state ?? "",
    date: criteria.travelDate,
    time: criteria.time ?? FIND_RIDE_DEFAULT_TIME,
    numberofseats: String(criteria.seatsNeeded),
  };
}
