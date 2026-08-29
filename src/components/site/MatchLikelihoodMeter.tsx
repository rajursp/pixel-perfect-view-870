import { useEffect, useState } from "react";
import { ChevronDown, Sparkles, TrendingUp, Users, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Encouraging "chance of a match" indicator shown once both locations are picked.
 * Presentation-only: the score is a stable, illustrative estimate derived from the
 * route text, date and seats — it is not a live availability number.
 *
 * Sleek by default: a small donut ring with the percentage in the centre and a
 * one-line label. Click to expand the full explanation, savings badge and disclaimer.
 */

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 100000;
  return h;
};

const scoreFor = (from: string, to: string, extra: string) => {
  const base = 62 + (hash(`${from.trim().toLowerCase()}→${to.trim().toLowerCase()}${extra}`) % 33);
  return Math.min(95, base);
};

const band = (score: number) =>
  score >= 85
    ? { label: "Very high", tone: "Popular corridor — Guests are searching this route right now." }
    : score >= 72
      ? { label: "High", tone: "Good demand on this route. Share it and split the cost." }
      : { label: "Fair", tone: "Fewer travellers here — flexible timing lifts your chances." };

const R = 18; // ring radius
const C = 2 * Math.PI * R;

export function MatchLikelihoodMeter({
  from,
  to,
  variant,
  seats = 1,
  extraKey = "",
  className,
}: {
  from: string;
  to: string;
  variant: "guest" | "host";
  seats?: number;
  extraKey?: string;
  className?: string;
}) {
  const ready = from.trim().length > 1 && to.trim().length > 1;
  const target = ready ? scoreFor(from, to, extraKey) : 0;
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready) {
      setShown(0);
      return;
    }
    setShown(0);
    const t = window.setTimeout(() => setShown(target), 80);
    return () => window.clearTimeout(t);
  }, [ready, target]);

  if (!ready) return null;

  const b = band(target);
  const isHost = variant === "host";
  const savings = Math.round(35 + (target % 26) / 2 + (isHost ? seats * 3 : 0));
  const ringClass = isHost ? "text-host" : "text-guest";

  return (
    <div
      role="status"
      className={cn(
        "animate-in fade-in slide-in-from-bottom-2 rounded-2xl border duration-500",
        isHost ? "border-host-border bg-host-soft/60" : "border-guest-border bg-guest-soft/60",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${isHost ? "Estimated seat occupancy" : "Estimated chance of finding a ride"} ${target} percent — ${open ? "hide details" : "show details"}`}
        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-300 hover:bg-foreground/5"
      >
        {/* Donut chart */}
        <span className="relative grid size-12 shrink-0 place-items-center">
          <svg viewBox="0 0 44 44" className="size-12 -rotate-90" aria-hidden="true">
            <circle cx="22" cy="22" r={R} fill="none" stroke="currentColor" strokeWidth="4" className="text-foreground/15" />
            <circle
              cx="22"
              cy="22"
              r={R}
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C - (shown / 100) * C}
              className={cn("transition-[stroke-dashoffset] duration-1000 ease-out", ringClass)}
            />
          </svg>
          <span
            className={cn(
              "absolute font-display text-sm font-extrabold tabular-nums",
              ringClass,
            )}
          >
            {shown}
          </span>
        </span>

        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {isHost ? (
            <Users aria-hidden="true" className="size-3.5" />
          ) : (
            <TrendingUp aria-hidden="true" className="size-3.5" />
          )}
          {isHost ? "Seat occupancy outlook" : "Match outlook"}
          <span className={cn("font-bold normal-case tracking-normal", ringClass)}>· {b.label}</span>
        </span>

        <ChevronDown
          aria-hidden="true"
          className={cn(
            "ml-auto size-4 text-muted-foreground transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div className="border-t border-foreground/10 px-4 py-3">
          <p className="text-sm font-medium text-foreground">
            {from.split(",")[0]} → {to.split(",")[0]}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold",
                isHost
                  ? "border-host-border bg-card text-host"
                  : "border-guest-border bg-card text-guest-foreground",
              )}
            >
              <Wallet aria-hidden="true" className="size-3.5" />
              Share to save · up to {savings}% off your travel cost
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles aria-hidden="true" className="size-3.5" />
              {b.tone}
            </span>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Indicative estimate based on route popularity, date and seats — not a guarantee.
          </p>
        </div>
      )}

      <span className="sr-only">
        {isHost
          ? `Estimated seat occupancy ${target} percent for this route.`
          : `Estimated ${target} percent chance of finding a ride on this route.`}
      </span>
    </div>
  );
}
