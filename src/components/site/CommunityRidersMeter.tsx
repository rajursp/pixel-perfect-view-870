import { COMMUNITY_RIDERS, gaugeFraction } from "@/lib/community-stats";
import { cn } from "@/lib/utils";

const R = 20;
const CX = 26;
const CY = 26;
const ARC = Math.PI * R;

/** Speedometer-style gauge of community riders for the header. */
export function CommunityRidersMeter({ className }: { className?: string }) {
  const { count, milestone } = COMMUNITY_RIDERS;
  const fraction = gaugeFraction(count, milestone);
  const angle = -90 + fraction * 180;
  const formatted = count.toLocaleString("en-IN");

  return (
    <div
      data-testid="community-riders-meter"
      role="img"
      aria-label={`${formatted} community riders`}
      className={cn("flex shrink-0 items-center gap-2", className)}
    >
      <svg viewBox="0 0 52 32" aria-hidden="true" className="h-9 w-14">
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          className="stroke-border"
        />
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${ARC * fraction} ${ARC}`}
          className="stroke-host"
        />
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const a = Math.PI * (1 - t);
          return (
            <line
              key={t}
              x1={CX + Math.cos(a) * (R - 6)}
              y1={CY - Math.sin(a) * (R - 6)}
              x2={CX + Math.cos(a) * (R - 4)}
              y2={CY - Math.sin(a) * (R - 4)}
              strokeWidth="1"
              className="stroke-muted-foreground"
            />
          );
        })}
        <g
          className="meter-needle"
          style={{ transformOrigin: `${CX}px ${CY}px`, transform: `rotate(${angle}deg)` }}
        >
          <line
            x1={CX}
            y1={CY}
            x2={CX}
            y2={CY - R + 5}
            strokeWidth="2"
            strokeLinecap="round"
            className="stroke-foreground"
          />
        </g>
        <circle cx={CX} cy={CY} r="3" className="fill-foreground" />
      </svg>
      <div className="leading-tight">
        <p className="font-display text-sm font-bold tabular-nums text-foreground">{formatted}</p>
        <p className="flex items-center gap-1 text-[0.65rem] font-medium uppercase tracking-wide text-muted-foreground">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-host opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex size-1.5 rounded-full bg-host" />
          </span>
          Community Riders
        </p>
      </div>
    </div>
  );
}
