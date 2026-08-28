/**
 * Server-side HTTP for the Host fare estimate (Fare Engine).
 * Hosts come from @/v2/config/apiConfig, paths from ../constants/offerRide.constants.
 */
import { FARE_ENGINE_API_BASE } from "@/v2/config/apiConfig";
import { requestUniversalToken } from "@/v2/features/findride/data/findRideApi.server";
import { FARE_FALLBACK, OFFER_RIDE_PATHS } from "../constants/offerRide.constants";

export type FareEstimateInput = {
  fromLabel: string;
  toLabel: string;
  fromLat: number | null;
  fromLng: number | null;
  toLat: number | null;
  toLng: number | null;
  seats: number;
  travelDate: string;
  vehicle: string;
};

export type FareEstimateResult = {
  farePerSeat: number;
  distanceKm: number | null;
  currency: string;
  source: "fare-engine" | "estimate";
  note: string;
};

const R = 6371;
const rad = (d: number) => (d * Math.PI) / 180;

export function haversineKm(
  aLat: number,
  aLng: number,
  bLat: number,
  bLng: number,
): number {
  const dLat = rad(bLat - aLat);
  const dLng = rad(bLng - aLng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

const numberFrom = (payload: unknown, keys: string[]): number | null => {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
      return Number(value);
    }
  }
  for (const value of Object.values(record)) {
    if (value && typeof value === "object") {
      const nested = numberFrom(value, keys);
      if (nested !== null) return nested;
    }
  }
  return null;
};

const roundUp = (value: number, step: number) => Math.max(step, Math.ceil(value / step) * step);

function localEstimate(input: FareEstimateInput): FareEstimateResult {
  const hasCoords =
    input.fromLat !== null && input.fromLng !== null && input.toLat !== null && input.toLng !== null;
  const distanceKm = hasCoords
    ? Math.round(
        haversineKm(input.fromLat!, input.fromLng!, input.toLat!, input.toLng!) * 1.18,
      )
    : null;

  const raw =
    distanceKm !== null
      ? FARE_FALLBACK.baseCharge + distanceKm * FARE_FALLBACK.ratePerKm
      : FARE_FALLBACK.baseCharge + 120 * FARE_FALLBACK.ratePerKm;

  return {
    farePerSeat: roundUp(raw, FARE_FALLBACK.roundTo),
    distanceKm,
    currency: "INR",
    source: "estimate",
    note:
      distanceKm !== null
        ? `Illustrative estimate for about ${distanceKm} km of shared travel.`
        : "Illustrative estimate — pick both locations from suggestions for a distance-based figure.",
  };
}

/** Keeps the "Calculate fare" action responsive even if the fare engine stalls. */
const FARE_TIMEOUT_MS = 8000;

async function fetchEngineFare(input: FareEstimateInput): Promise<FareEstimateResult> {
  {
    const { accessToken } = await requestUniversalToken();
    const res = await fetch(`${FARE_ENGINE_API_BASE}${OFFER_RIDE_PATHS.fareEstimate}`, {
      signal: AbortSignal.timeout(FARE_TIMEOUT_MS),
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        lang: "en",
      },
      body: JSON.stringify({
        fromLocation: input.fromLabel,
        toLocation: input.toLabel,
        fromLatitude: input.fromLat,
        fromLongitude: input.fromLng,
        toLatitude: input.toLat,
        toLongitude: input.toLng,
        seats: input.seats,
        travelDate: input.travelDate,
        vehicle: input.vehicle,
      }),
    });

    if (!res.ok) throw new Error(`Fare estimate failed [${res.status}]`);

    const payload: unknown = await res.json();
    const fare = numberFrom(payload, [
      "farePerSeat",
      "fare_per_seat",
      "perSeatFare",
      "costPerSeat",
      "amount",
      "fare",
      "totalFare",
    ]);
    if (fare === null) throw new Error("Fare estimate response had no fare value");

    return {
      farePerSeat: Math.round(fare),
      distanceKm: numberFrom(payload, ["distanceKm", "distance_km", "distance"]),
      currency: "INR",
      source: "fare-engine",
      note: "Suggested per-seat cost contribution from the Duri fare engine.",
    };
  }
}

export async function requestFareEstimate(input: FareEstimateInput): Promise<FareEstimateResult> {
  try {
    return await Promise.race([
      fetchEngineFare(input),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Fare engine timed out")), FARE_TIMEOUT_MS),
      ),
    ]);
  } catch (error) {
    console.error("Fare engine unavailable, using local estimate:", error);
    return localEstimate(input);
  }
}
