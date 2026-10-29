import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requestSearchRides, requestUniversalToken } from "./findRideApi.server";
import { progressiveRequestSchema } from "../types/progressiveSearch";

export const fetchUniversalToken = createServerFn({ method: "POST" }).handler(
  async (): Promise<{ accessToken: string; refreshToken: string | null }> =>
    await requestUniversalToken(),
);

/** Returns the raw JSON payload as a string so response keys stay flexible. */
export const searchRidesRequest = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        body: progressiveRequestSchema,
        accessToken: z.string().min(10),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<{ status: number; json: string | null }> => {
    const res = await requestSearchRides(data.body, data.accessToken);
    return { status: res.status, json: res.body ? JSON.stringify(res.body) : null };
  });
