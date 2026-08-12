import type { ApiRide, ApiSearchRidesResponse } from "../types/findRideSearch";
import type { RideCardModel } from "../types/rideCard";

const str = (v: unknown): string | null =>
  typeof v === "string" && v.trim() !== "" ? v.trim() : null;

const num = (v: unknown): number | null => {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return Number(v);
  return null;
};

const pickStr = (ride: ApiRide, keys: string[]): string | null => {
  for (const k of keys) {
    const v = str(ride[k]);
    if (v) return v;
  }
  return null;
};

const pickNum = (ride: ApiRide, keys: string[]): number | null => {
  for (const k of keys) {
    const v = num(ride[k]);
    if (v != null) return v;
  }
  return null;
};

const listOf = (payload: ApiSearchRidesResponse): ApiRide[] => {
  const raw = payload.rides ?? payload.data ?? payload.results ?? [];
  return Array.isArray(raw) ? raw : [];
};

/** Skips API placeholder/group rows that carry no real ride. */
const isRealRide = (ride: ApiRide) =>
  Boolean(pickStr(ride, ["rideNumber", "RideNumber"]) || pickNum(ride, ["rideId", "RideId"]));

export function mapApiRideToCard(ride: ApiRide): RideCardModel {
  const rideNumber =
    pickStr(ride, ["rideNumber", "RideNumber"]) ??
    (pickNum(ride, ["rideId", "RideId"]) ?? 0).toString();

  const from = pickStr(ride, ["from", "fromCity", "fromLocation"]) ?? "—";
  const to = pickStr(ride, ["to", "toCity", "toLocation"]) ?? "—";
  const fromDetail = pickStr(ride, ["fromLocation", "fromLocality", "fromarea"]);
  const toDetail = pickStr(ride, ["toLocation", "toLocality", "toarea"]);

  const startDate = pickStr(ride, ["startDate", "date"]);
  const startTime = pickStr(ride, ["startTime"]);
  const endTime = pickStr(ride, ["endTime"]);
  const duration = pickStr(ride, ["estimatedTravelTime", "travelTime"]);

  const schedule = [
    startDate,
    startTime && endTime ? `${startTime} – ${endTime}` : startTime,
    duration ? `~${duration}` : null,
  ].filter(Boolean) as string[];

  const seats = pickNum(ride, ["seatsAvailability", "seatsAvailable", "availableSeats"]);
  const totalSeats = pickNum(ride, ["totalSeats", "noOfSeats"]);

  const vehicle = [
    pickStr(ride, ["vehicleMake"]),
    pickStr(ride, ["vehicleModel"]),
    pickStr(ride, ["vehicleType", "rideType"]),
  ].filter(Boolean) as string[];

  const hostName = pickStr(ride, ["riderName", "hostName"]) ?? "Duri Host";
  const hosted = pickNum(ride, ["noOfTimesBooked", "ridesHosted"]);
  const verified = ride["isVerifiedHost"] === true || ride["isVerified"] === true;

  const tags = Array.isArray(ride["tags"])
    ? (ride["tags"] as unknown[]).filter((t): t is string => typeof t === "string")
    : [];
  if (!tags.length) {
    if (ride["autoApproval"] === true) tags.push("Instant book");
    const group = pickStr(ride, ["searchTimeGroup"]);
    if (group) tags.push(group);
    if (ride["isDailyCommuteRide"] === true) tags.push("Daily commute");
    if (ride["canReachOnTime"] === true) tags.push("Reachable on time");
  }

  return {
    id: rideNumber,
    routeLabel: `${from}${fromDetail && fromDetail !== from ? ` (${fromDetail})` : ""} → ${to}${
      toDetail && toDetail !== to ? ` (${toDetail})` : ""
    }`,
    pricePerSeat: pickNum(ride, ["ridePrice", "pricePerSeat", "farePerSeat"]) ?? 0,
    currency: pickStr(ride, ["priceCurrency", "currency"]) ?? "INR",
    priceLabel: "cost contribution / seat",
    scheduleLabel: schedule.length ? schedule.join(" · ") : "Schedule shared by the Host",
    seatsLabel:
      seats != null
        ? totalSeats != null
          ? `${seats} of ${totalSeats} seats available`
          : `${seats} seat${seats === 1 ? "" : "s"} available`
        : "Seat availability shared by the Host",
    vehicleLabel: vehicle.length ? vehicle.join(" · ") : "Vehicle details on the ride page",
    hostLabel: hosted != null ? `${hostName} · ${hosted} rides hosted` : hostName,
    verifiedLabel: verified ? "Host verification completed" : "Verification in progress",
    tags,
    rideIdLabel: `Ride ID ${rideNumber}`,
    rideNumber,
  };
}

export function mapSearchRidesResponse(payload: ApiSearchRidesResponse): {
  rides: RideCardModel[];
  totalRides: number;
  message: string | null;
} {
  const rides = listOf(payload).filter(isRealRide).map(mapApiRideToCard);
  const total =
    num(payload.totalRides) ?? num(payload.TotalRides) ?? num(payload.availableRidesCount) ?? rides.length;
  return {
    rides,
    totalRides: rides.length ? Math.max(total, rides.length) : 0,
    message: str(payload.errorMessage),
  };
}
