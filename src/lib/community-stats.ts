/**
 * Community figures shown on the site. Client-safe and kept in one place so a
 * later swap to a live count service changes only this file.
 * PLACEHOLDER values: not real Duri counts until the team supplies them.
 */
export const COMMUNITY_RIDERS = {
  count: 12480,
  /** Next milestone; the header gauge fills towards it. */
  milestone: 15000,
} as const;

/** Share of the gauge to fill, clamped to 0..1. */
export function gaugeFraction(count: number, milestone: number): number {
  if (!Number.isFinite(count) || !Number.isFinite(milestone) || milestone <= 0) return 0;
  return Math.min(1, Math.max(0, count / milestone));
}

export type GrowthPoint = { month: string; community: number; rides: number };

/**
 * First-year trend, Dec to date, as a relative index (0-100), not counts.
 * Shape supplied by the Duri team: Dec-Feb growth, Mar-May low, Jun-Jul up,
 * Aug-Oct low, Nov to date up. Community is cumulative, so "low" is a plateau.
 */
export const FIRST_YEAR_GROWTH: readonly GrowthPoint[] = [
  { month: "Dec", community: 10, rides: 20 },
  { month: "Jan", community: 22, rides: 38 },
  { month: "Feb", community: 34, rides: 52 },
  { month: "Mar", community: 37, rides: 40 },
  { month: "Apr", community: 39, rides: 34 },
  { month: "May", community: 41, rides: 32 },
  { month: "Jun", community: 52, rides: 50 },
  { month: "Jul", community: 63, rides: 66 },
  { month: "Aug", community: 66, rides: 52 },
  { month: "Sep", community: 68, rides: 46 },
  { month: "Oct", community: 70, rides: 44 },
  { month: "Nov", community: 82, rides: 70 },
  { month: "Now", community: 94, rides: 88 },
];
