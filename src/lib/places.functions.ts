import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";

const gatewayHeaders = () => {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const mapsKey = process.env["GOOGLE_MAPS_API_KEY"];
  if (!lovableKey || !mapsKey) throw new Error("Google Maps connector credentials are missing");
  return {
    Authorization: `Bearer ${lovableKey}`,
    "X-Connection-Api-Key": mapsKey,
  };
};

const denied = async (response: Response) => {
  const body = await response.text();
  console.error(`Google Maps gateway failed [${response.status}]: ${body}`);
  throw new Error(`Google Maps request failed [${response.status}]`);
};

export const placesAutocomplete = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        input: z.string().min(2).max(120),
        sessionToken: z.string().max(120).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const res = await fetch(`${GATEWAY_URL}/places/v1/places:autocomplete`, {
      method: "POST",
      headers: { ...gatewayHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        input: data.input,
        languageCode: "en",
        regionCode: "IN",
        includedRegionCodes: ["in"],
        ...(data.sessionToken ? { sessionToken: data.sessionToken } : {}),
      }),
    });
    if (!res.ok) await denied(res);
    return (await res.json()) as unknown;
  });

export const placeDetails = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ placeId: z.string().min(1).max(300) }).parse(data),
  )
  .handler(async ({ data }) => {
    const res = await fetch(
      `${GATEWAY_URL}/places/v1/places/${encodeURIComponent(data.placeId)}`,
      {
        headers: {
          ...gatewayHeaders(),
          "X-Goog-FieldMask": "id,displayName,formattedAddress,location,addressComponents",
        },
      },
    );
    if (!res.ok) await denied(res);
    return (await res.json()) as unknown;
  });
