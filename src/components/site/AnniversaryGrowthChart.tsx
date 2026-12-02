import { FIRST_YEAR_GROWTH } from "@/lib/community-stats";
import { cn } from "@/lib/utils";

const W = 520;
const H = 210;
const PAD = { l: 22, r: 22, t: 14, b: 30 };
const innerW = W - PAD.l - PAD.r;
const innerH = H - PAD.t - PAD.b;
const last = FIRST_YEAR_GROWTH.length - 1;

const x = (i: number) => PAD.l + (innerW * i) / last;
const y = (v: number) => PAD.t + innerH * (1 - v / 100);

type Pt = readonly [number, number];

/** Smooth line through the points (Catmull-Rom converted to cubic Béziers). */
function smoothPath(pts: readonly Pt[]): string {
  const at = (i: number): Pt => pts[Math.min(pts.length - 1, Math.max(0, i))] ?? [0, 0];
  let d = `M ${at(0)[0]} ${at(0)[1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

const communityPts = FIRST_YEAR_GROWTH.map((p, i) => [x(i), y(p.community)] as const);
const ridesPts = FIRST_YEAR_GROWTH.map((p, i) => [x(i), y(p.rides)] as const);
const communityLine = smoothPath(communityPts);
const ridesLine = smoothPath(ridesPts);
const communityArea = `${communityLine} L ${x(last)} ${y(0)} L ${x(0)} ${y(0)} Z`;
const endCommunity = communityPts[last] ?? [0, 0];
const endRides = ridesPts[last] ?? [0, 0];

/** First-year Community Growth and Ride Growth trend, drawn over the anniversary photo. */
export function AnniversaryGrowthChart({ className }: { className?: string }) {
  return (
    <figure
      data-testid="anniversary-growth"
      className={cn(
        "text-footer-foreground md:glass-panel-dark md:rounded-3xl md:p-6",
        className,
      )}
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="font-display text-lg font-bold">Our first year of growth</p>
        <ul className="flex gap-4 text-xs font-semibold">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-1 w-5 rounded-full bg-host" /> Community Growth
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-1 w-5 rounded-full bg-guest" /> Ride Growth
          </li>
        </ul>
      </figcaption>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Community and ride growth from December to date: growth from December to February, a quieter March to May, a rise in June and July, a quieter August to October, and a rise from November to date."
        className="mt-4 w-full"
      >
        <defs>
          <linearGradient id="anniv-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--host)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--host)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={PAD.l}
            x2={W - PAD.r}
            y1={PAD.t + (innerH * i) / 3}
            y2={PAD.t + (innerH * i) / 3}
            strokeDasharray="3 5"
            className="stroke-footer-foreground/20"
          />
        ))}
        <path d={communityArea} fill="url(#anniv-area)" />
        <path d={communityLine} fill="none" strokeWidth="3.5" strokeLinecap="round" className="stroke-host" />
        <path d={ridesLine} fill="none" strokeWidth="3.5" strokeLinecap="round" className="stroke-guest" />
        <circle cx={endCommunity[0]} cy={endCommunity[1]} r="5.5" className="fill-host stroke-footer-foreground" strokeWidth="2" />
        <circle cx={endRides[0]} cy={endRides[1]} r="5.5" className="fill-guest stroke-footer-foreground" strokeWidth="2" />
        {FIRST_YEAR_GROWTH.map((p, i) => (
          <text
            key={p.month}
            x={x(i)}
            y={H - 8}
            textAnchor="middle"
            className={cn("fill-footer-foreground text-[13px]", i === last && "font-bold")}
          >
            {p.month}
          </text>
        ))}
      </svg>
      <p className="mt-2 text-xs text-footer-foreground/80">
        Illustrative trend across our first year, December to date — not exact counts.
      </p>
    </figure>
  );
}
