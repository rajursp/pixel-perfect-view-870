import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  autocompleteViaGateway,
  placeDetailsViaGateway,
  type AutocompleteResponse,
  type PlaceDetailsResponse,
} from "./places.server";

export const placesAutocomplete = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        input: z.string().min(2).max(120),
        sessionToken: z.string().max(120).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<AutocompleteResponse> => {
    return await autocompleteViaGateway(data.input, data.sessionToken);
  });

export const placeDetails = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ placeId: z.string().min(1).max(300) }).parse(data))
  .handler(async ({ data }): Promise<PlaceDetailsResponse> => {
    return await placeDetailsViaGateway(data.placeId);
  });
