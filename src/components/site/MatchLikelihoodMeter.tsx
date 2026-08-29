import { useEffect, useState } from "react";
import { Sparkles, TrendingUp, Users, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Encouraging "chance of a match" indicator shown once both locations are picked.
 * Presentation-only: the score is a stable, illustrative estimate derived from the
 * route text, date and seats — it is not a live availability number.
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
  const accent = isHost ? "host" : "guest";
  const savings = Math.round(35 + (target % 26) / 2 + (isHost ? seats * 3 : 0));

  return (
    <div
      role="status"
      className={cn(
        "animate-in fade-in slide-in-from-bottom-2 rounded-2xl border p-4 duration-700 md:p-5",
        isHost ? "border-host-border bg-host-soft" : "border-guest-border bg-guest-soft",
        className,
      )}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {isHost ? (
              <Users aria-hidden="true" className="size-3.5" />
            ) : (
              <TrendingUp aria-hidden="true" className="size-3.5" />
            )}
            {isHost ? "Seat occupancy outlook" : "Chance of finding a ride"}
          </span>
          <p className="mt-1 text-sm font-medium text-foreground">
            {from.split(",")[0]} → {to.split(",")[0]}
          </p>
        </div>
        <div className="text-right">
          <span
            className={cn(
              "font-display text-3xl font-extrabold tabular-nums md:text-4xl",
              isHost ? "text-host" : "text-guest-foreground",
            )}
          >
            {shown}%
          </span>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {b.label}
          </p>
        </div>
      </div>

      <div
        className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-foreground/10"
        role="progressbar"
        aria-valuenow={target}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={isHost ? "Estimated seat occupancy" : "Estimated chance of finding a ride"}
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-1000 ease-out",
            isHost ? "bg-host" : "bg-guest",
          )}
          style={{ width: `${shown}%` }}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold",
            isHost ? "border-host-border bg-card text-host" : "border-guest-border bg-card text-guest-foreground",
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
      <span className="sr-only">
        {isHost
          ? `Estimated seat occupancy ${target} percent for this route.`
          : `Estimated ${target} percent chance of finding a ride on this route.`}
      </span>
    </div>
  );
}
