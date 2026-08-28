/**
 * OFFER A RIDE (HOST) API CONFIG — REPLACE-ABLE.
 *
 * Paths live here so the fare endpoint can be swapped without touching UI code.
 * Hosts always come from @/v2/config/apiConfig.
 */
export const OFFER_RIDE_PATHS = {
  /** Fare Engine: per-seat cost contribution estimate. */
  fareEstimate: "/api/fare/estimate",
} as const;

/**
 * Local fallback used only when the Fare Engine is unreachable, so the
 * "Calculate fare" action always returns an illustrative figure.
 */
export const FARE_FALLBACK = {
  ratePerKm: 3.2,
  baseCharge: 20,
  /** Rounded up to the nearest multiple for a clean per-seat number. */
  roundTo: 10,
} as const;

export const OFFER_RIDE_LIMITS = {
  minSeats: 1,
  maxSeats: 6,
} as const;
