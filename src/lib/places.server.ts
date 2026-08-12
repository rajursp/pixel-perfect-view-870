export type AutocompleteResponse = {
  suggestions?: Array<{
    placePrediction?: {
      placeId?: string;
      text?: { text?: string };
      structuredFormat?: { mainText?: { text?: string }; secondaryText?: { text?: string } };
    };
  }>;
};

export type PlaceDetailsResponse = {
  displayName?: { text?: string };
  formattedAddress?: string;
  location?: { latitude?: number; longitude?: number };
  addressComponents?: Array<{ longText?: string; shortText?: string; types?: string[] }>;
};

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

const failed = async (response: Response): Promise<never> => {
  const body = await response.text();
  console.error(`Google Maps gateway failed [${response.status}]: ${body}`);
  throw new Error(`Google Maps request failed [${response.status}]: ${body}`);
};

export async function autocompleteViaGateway(
  input: string,
  sessionToken?: string,
): Promise<AutocompleteResponse> {
  const res = await fetch(`${GATEWAY_URL}/places/v1/places:autocomplete`, {
    method: "POST",
    headers: { ...gatewayHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify({
      input,
      languageCode: "en",
      regionCode: "IN",
      includedRegionCodes: ["in"],
      ...(sessionToken ? { sessionToken } : {}),
    }),
  });
  if (!res.ok) await failed(res);
  return (await res.json()) as AutocompleteResponse;
}

export async function placeDetailsViaGateway(placeId: string): Promise<PlaceDetailsResponse> {
  const res = await fetch(`${GATEWAY_URL}/places/v1/places/${encodeURIComponent(placeId)}`, {
    headers: {
      ...gatewayHeaders(),
      "X-Goog-FieldMask": "id,displayName,formattedAddress,location,addressComponents",
    },
  });
  if (!res.ok) await failed(res);
  return (await res.json()) as PlaceDetailsResponse;
}
