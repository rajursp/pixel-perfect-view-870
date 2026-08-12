/**
 * In-memory (with optional localStorage mirror) store of the location geography
 * selected by the user. The Find a Ride CTA API consumes `getSearchGeography()`.
 */
import type { LocationGeography, RideSearchGeography } from "./types";

const STORAGE_KEY = "duri.search.geography.v1";

let memory: RideSearchGeography = { pickup: null, drop: null };
let loaded = false;

const persist = () => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
  } catch {
    /* storage unavailable — memory copy still works */
  }
};

const hydrate = () => {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<RideSearchGeography>;
      memory = { pickup: parsed.pickup ?? null, drop: parsed.drop ?? null };
    }
  } catch {
    /* ignore malformed cache */
  }
};

export const setLocationGeography = (field: "pickup" | "drop", geo: LocationGeography | null) => {
  hydrate();
  memory = { ...memory, [field]: geo };
  persist();
};

export const getSearchGeography = (): RideSearchGeography => {
  hydrate();
  return memory;
};

export const clearSearchGeography = () => {
  memory = { pickup: null, drop: null };
  persist();
};

/** Flat, API-friendly payload for the Find a Ride CTA request. */
export const toRideSearchPayload = (input: {
  date: string;
  seats: number;
}): Record<string, unknown> => {
  const { pickup, drop } = getSearchGeography();
  return {
    date: input.date,
    seats: input.seats,
    pickup: pickup
      ? {
          placeId: pickup.placeId,
          label: pickup.label,
          address: pickup.formattedAddress,
          lat: pickup.lat,
          lng: pickup.lng,
          city: pickup.city,
          state: pickup.state,
          country: pickup.country,
        }
      : null,
    drop: drop
      ? {
          placeId: drop.placeId,
          label: drop.label,
          address: drop.formattedAddress,
          lat: drop.lat,
          lng: drop.lng,
          city: drop.city,
          state: drop.state,
          country: drop.country,
        }
      : null,
  };
};
