import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  autocompleteSuggestions,
  placeDetailsById,
  reverseGeocode,
  type NormalizedPlaceDetails,
  type NormalizedSuggestion,
} from "@/services/location/googlePlaces.server";

export const placesAutocomplete = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        input: z.string().min(2).max(120),
        sessionToken: z.string().max(120).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<NormalizedSuggestion[]> => {
    return await autocompleteSuggestions(data.input, data.sessionToken);
  });

export const placeDetails = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ placeId: z.string().min(1).max(300) }).parse(data))
  .handler(async ({ data }): Promise<NormalizedPlaceDetails> => {
    return await placeDetailsById(data.placeId);
  });

export const reverseGeocodeLocation = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) }).parse(data),
  )
  .handler(async ({ data }): Promise<NormalizedPlaceDetails> => {
    return await reverseGeocode(data.lat, data.lng);
  });
