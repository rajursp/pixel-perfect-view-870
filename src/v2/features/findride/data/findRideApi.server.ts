/**
 * Server-side HTTP for Find Ride (Universal Token + Search Rides).
 * Hosts always come from @/v2/config/apiConfig — never hardcoded here.
 */
import { AUTH_API_BASE, GUEST_AUTH_PHONE, OFFER_API_BASE } from "@/v2/config/apiConfig";
import { FIND_RIDE_PATHS } from "../constants/findRide.constants";
import type { ApiSearchRidesResponse, UniversalTokenResponse } from "../types/findRideSearch";

export type UniversalToken = { accessToken: string; refreshToken: string | null };

export async function requestUniversalToken(phone: string = GUEST_AUTH_PHONE) {
  const url = new URL(`${AUTH_API_BASE}${FIND_RIDE_PATHS.universalToken}`);
  url.searchParams.set("phone", phone);

  const res = await fetch(url, { headers: { accept: "*/*" } });
  if (!res.ok) throw new Error(`Universal token failed [${res.status}]`);

  const data = (await res.json()) as UniversalTokenResponse;
  const accessToken = data.accessToken ?? data.access_token;
  if (!accessToken) throw new Error("Universal token response had no access token");

  return {
    accessToken,
    refreshToken: data.refreshToken ?? data.refresh_token ?? null,
  } satisfies UniversalToken;
}

export async function requestSearchRides(
  query: Record<string, string>,
  accessToken: string,
): Promise<{ status: number; body: ApiSearchRidesResponse | null }> {
  const url = new URL(`${OFFER_API_BASE}${FIND_RIDE_PATHS.searchRides}`);
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);

  const res = await fetch(url, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
      lang: "en",
    },
  });

  if (res.status === 401) return { status: 401, body: null };
  if (!res.ok) {
    console.error(`Search rides failed [${res.status}]: ${await res.text()}`);
    throw new Error(`Search rides failed [${res.status}]`);
  }
  return { status: res.status, body: (await res.json()) as ApiSearchRidesResponse };
}
