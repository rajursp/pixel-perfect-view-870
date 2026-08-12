/** Location suggestion shown in the pickup/drop dropdowns. */
export type LocationSuggestion = {
  /** Google place id, or a synthetic id for offline/history suggestions. */
  placeId: string;
  /** Short label, e.g. "Gachibowli". */
  primary: string;
  /** Supporting text, e.g. "Hyderabad, Telangana, India". */
  secondary?: string | undefined;
  /** Full text used to fill the input. */
  description: string;
  source: "google" | "local";
};

/**
 * Geography details captured for a chosen location. This is the payload that
 * must be passed to the Find a Ride CTA API alongside date/seats.
 */
export type LocationGeography = {
  placeId: string | null;
  label: string;
  formattedAddress: string | null;
  lat: number | null;
  lng: number | null;
  city: string | null;
  /** Locality / sublocality (never a POI name). */
  area: string | null;
  state: string | null;
  country: string | null;
  postalCode: string | null;
  source: "google" | "local" | "current-location" | "manual";
  capturedAt: string;
};

export type RideSearchGeography = {
  pickup: LocationGeography | null;
  drop: LocationGeography | null;
};
