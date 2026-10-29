/**
 * Server-side HTTP for Find Ride (Universal Token + Search Rides).
 * Hosts always come from @/v2/config/apiConfig — never hardcoded here.
 */
import { AUTH_API_BASE, GUEST_AUTH_PHONE, SEARCH_API_BASE } from "@/v2/config/apiConfig";
import { FIND_RIDE_PATHS } from "../constants/findRide.constants";
import type { UniversalTokenResponse } from "../types/findRideSearch";
import { progressiveResponseSchema, type ProgressiveSearchRequest, type ProgressiveSearchResponse } from "../types/progressiveSearch";

export type UniversalToken = { accessToken: string; refreshToken: string | null };

export async function requestUniversalToken(phone: string = GUEST_AUTH_PHONE) {
  const url = new URL(`${AUTH_API_BASE}${FIND_RIDE_PATHS.universalToken}`);
  url.searchParams.set("phone", phone);

  const res = await fetch(url, { headers: { accept: "*/*" }, signal: AbortSignal.timeout(15000) }).catch(() => {
    throw new Error("We couldn’t connect to the ride service. Please try again.");
  });
  if (!res.ok) throw new Error("We couldn’t start your search. Please try again.");

  const data = (await res.json()) as UniversalTokenResponse;
  const accessToken = data.accessToken ?? data.access_token;
  if (!accessToken) throw new Error("We couldn’t start your search. Please try again.");

  return {
    accessToken,
    refreshToken: data.refreshToken ?? data.refresh_token ?? null,
  } satisfies UniversalToken;
}

export async function requestSearchRides(
  body: ProgressiveSearchRequest,
  accessToken: string,
): Promise<{ status: number; body: ProgressiveSearchResponse | null }> {
  const url = new URL(`${SEARCH_API_BASE}${FIND_RIDE_PATHS.searchRides}`);
  const startedAt = Date.now();
  console.info("[ProgressiveSearch] → REQUEST", JSON.stringify({ url: url.toString(), method: "POST", auth: `Bearer …${accessToken.slice(-6)}`, body }));

  const res = await fetch(url, {
    method: "POST",
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      lang: "en",
    },
  }).catch((err: unknown) => {
    console.error("[ProgressiveSearch] ✕ NETWORK ERROR", url.toString(), err instanceof Error ? `${err.name}: ${err.message}` : err);
    throw new Error("We couldn’t connect to the ride service. Please try again.");
  });

  const rawText = await res.text();
  console.info("[ProgressiveSearch] ← RESPONSE", JSON.stringify({ status: res.status, ms: Date.now() - startedAt, body: rawText.slice(0, 4000) }));

  if (res.status === 401) return { status: 401, body: null };
  if (!res.ok) {
    console.error(`Progressive search failed [${res.status}]`);
    throw new Error(res.status === 400 ? "Please check your travel details and try again." : "Rides are temporarily unavailable. Please try again.");
  }
  let json: unknown;
  try {
    json = JSON.parse(rawText);
  } catch {
    console.error("[ProgressiveSearch] ✕ Response is not valid JSON");
    throw new Error("Rides are temporarily unavailable. Please try again.");
  }
  const parsed = progressiveResponseSchema.safeParse(json);
  if (!parsed.success) {
    console.error("[ProgressiveSearch] ✕ Response shape mismatch", JSON.stringify(parsed.error.issues));
    throw new Error("Rides are temporarily unavailable. Please try again.");
  }
  return { status: res.status, body: parsed.data };
}
