/**
 * Indicative demand outlook for a Host's planned route.
 * Pure and client-safe: a stable estimate derived from the route and date,
 * not live availability. Swap this for a real demand service when one exists.
 */
export type HostDemandInput = { from: string; to: string; date: string };

export type HostDemandOutlook = {
  /** Chance (%) that Guests are looking for this route on this date. */
  matchChance: number;
  /** Expected share (%) of offered seats that get filled. */
  occupancy: number;
  /** Average share (%) of the travel cost covered by co-travellers. */
  costSaving: number;
  band: "Very high" | "High" | "Fair";
};

const clean = (value: string) => value.trim().toLowerCase();

const hash = (text: string) => {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) % 100000;
  return h;
};

const isWeekend = (date: string) => {
  const day = new Date(`${date}T00:00:00`).getDay();
  return day === 0 || day === 5 || day === 6;
};

export function estimateHostDemand(input: HostDemandInput): HostDemandOutlook | null {
  const from = clean(input.from);
  const to = clean(input.to);
  if (from.length < 2 || to.length < 2 || from === to) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return null;

  const seed = hash(`${from}→${to}`);
  const dayBoost = isWeekend(input.date) ? 4 : 0;
  const matchChance = Math.min(95, 62 + (seed % 30) + dayBoost);
  const occupancy = Math.min(90, 50 + (Math.floor(seed / 7) % 32) + dayBoost);
  const costSaving = Math.min(60, 35 + (Math.floor(seed / 13) % 22));
  const band = matchChance >= 85 ? "Very high" : matchChance >= 72 ? "High" : "Fair";

  return { matchChance, occupancy, costSaving, band };
}
