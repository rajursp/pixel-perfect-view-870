import { z } from "zod";
import type { ApiRide } from "./findRideSearch";

export const progressiveRequestSchema = z.object({
  requiredSeats: z.number().int().min(1).max(6),
  date: z.string().datetime(),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/),
  originLatitude: z.number().finite().min(-90).max(90),
  originLongitude: z.number().finite().min(-180).max(180),
  destinationLatitude: z.number().finite().min(-90).max(90),
  destinationLongitude: z.number().finite().min(-180).max(180),
  iterationToken: z.string().min(1).nullable(),
});

export const progressiveResponseSchema = z.object({
  results: z.array(z.object({ resultPayload: z.array(z.record(z.unknown())) })),
  nextIterationToken: z.string().nullable(),
  isProgressiveEnd: z.boolean(),
  searchedRadiusKm: z.number().finite().nonnegative().nullish(),
  nextSearchableRadiusKm: z.number().finite().nonnegative().nullish(),
});

export type ProgressiveSearchRequest = z.infer<typeof progressiveRequestSchema>;
export type ProgressiveSearchResponse = z.infer<typeof progressiveResponseSchema>;
export type SearchProgress = {
  iteration: number;
  searchedRadiusKm: number | null;
  nextSearchableRadiusKm: number | null;
};
export type ProgressiveRide = ApiRide;