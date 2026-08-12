/** Structured location endpoint saved for Leaving From / Going To. */
export type PlaceEndpoint = {
  /** Full formatted address. */
  formlocation: string;
  city: string;
  area: string;
  lat: number;
  lng: number;
  state: string | null;
  placeId?: string;
  /** What the input shows. */
  displayText?: string;
};
