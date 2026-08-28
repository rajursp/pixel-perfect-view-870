import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requestFareEstimate } from "./fareApi.server";
import type { FareEstimateResult } from "./fareApi.server";

export const calculateFarePerSeat = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        fromLabel: z.string().max(160).default(""),
        toLabel: z.string().max(160).default(""),
        fromLat: z.number().nullable().default(null),
        fromLng: z.number().nullable().default(null),
        toLat: z.number().nullable().default(null),
        toLng: z.number().nullable().default(null),
        seats: z.number().int().min(1).max(6).default(1),
        travelDate: z.string().max(20).default(""),
        vehicle: z.string().max(80).default(""),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<FareEstimateResult> => await requestFareEstimate(data));
