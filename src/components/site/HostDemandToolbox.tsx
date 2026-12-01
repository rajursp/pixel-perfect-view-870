import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Leaf,
  Search,
  Smartphone,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LocationAutocompleteInput } from "@/components/site/LocationAutocompleteInput";
import { HOST_ACTION_DESTINATIONS } from "@/lib/host-actions";
import { estimateHostDemand } from "@/lib/host-demand";
import type { HostDemandInput } from "@/lib/host-demand";
import { cn } from "@/lib/utils";

/**
 * Host toolbox: "who is looking for rides on my route?"
 * Presentation-only. Figures come from the indicative estimator in host-demand.ts.
 */

const communityStats = [
  { icon: Wallet, value: "Up to 60%", label: "of travel cost shared by co-travellers" },
  { icon: Users, value: "3 of 4", label: "seats filled on popular corridors" },
  { icon: Leaf, value: "~2.4 kg CO₂", label: "avoided for every shared seat" },
];

const R = 30;
const C = 2 * Math.PI * R;

function Donut({ value, label, hint }: { value: number; label: string; hint: string }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    setShown(0);
    const t = window.setTimeout(() => setShown(value), 80);
    return () => window.clearTimeout(t);
  }, [value]);

  return (
    <li className="flex flex-col items-center text-center">
      <span className="relative grid size-20 place-items-center">
        <svg viewBox="0 0 72 72" className="size-20 -rotate-90" aria-hidden="true">
          <circle
            cx="36"
            cy="36"
            r={R}
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            className="text-foreground/10"
          />
          <circle
            cx="36"
            cy="36"
            r={R}
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C - (shown / 100) * C}
            className="text-host transition-[stroke-dashoffset] duration-1000 ease-out"
          />
        </svg>
        <span className="absolute font-display text-lg font-extrabold tabular-nums text-host">
          {value}%
        </span>
      </span>
      <span className="mt-2 text-sm font-semibold">{label}</span>
      <span className="mt-0.5 text-xs text-muted-foreground">{hint}</span>
    </li>
  );
}

export function HostDemandToolbox({ className }: { className?: string }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  const [checked, setChecked] = useState<HostDemandInput | null>(null);
  const [error, setError] = useState("");

  // Local date is only known in the browser; set it after mount to keep SSR stable.
  useEffect(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    setToday(local);
    setDate((d) => d || local);
  }, []);

  const outlook = checked ? estimateHostDemand(checked) : null;
  const reset = () => {
    setChecked(null);
    setError("");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = { from, to, date };
    if (!estimateHostDemand(input)) {
      setChecked(null);
      setError("Add where you’re leaving from, where you’re going and your travel date.");
      return;
    }
    setError("");
    setChecked(input);
  };

  return (
    <div
      className={cn(
        "rounded-3xl border border-host-border bg-card p-5 text-left shadow-card sm:p-6",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-host">
        <TrendingUp className="size-4" aria-hidden="true" /> Host toolbox
      </div>
      <h2 className="mt-2 text-2xl tracking-normal">Who’s looking for a ride your way?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Tell us your plan and see the outlook before you share.
      </p>

      <form onSubmit={onSubmit} aria-label="Check ride demand" className="mt-5 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="demand-from">Leaving from</Label>
            <LocationAutocompleteInput
              id="demand-from"
              value={from}
              onValueChange={(v) => {
                setFrom(v);
                reset();
              }}
              onGeographyChange={() => {}}
              placeholder="e.g. Hyderabad"
              className="mt-1.5 h-11"
            />
          </div>
          <div>
            <Label htmlFor="demand-to">Going to</Label>
            <LocationAutocompleteInput
              id="demand-to"
              value={to}
              onValueChange={(v) => {
                setTo(v);
                reset();
              }}
              onGeographyChange={() => {}}
              placeholder="e.g. Vijayawada"
              className="mt-1.5 h-11"
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div>
            <Label htmlFor="demand-date" className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden="true" /> Travel date
            </Label>
            <Input
              id="demand-date"
              type="date"
              value={date}
              min={today || undefined}
              onChange={(e) => {
                setDate(e.target.value);
                reset();
              }}
              className="mt-1.5 h-11"
            />
          </div>
          <Button type="submit" variant="host" className="h-11">
            <Search aria-hidden="true" /> Check demand
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>

      <div className="mt-5 border-t border-host-border pt-5" aria-live="polite">
        {outlook && checked ? (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <p className="text-sm font-semibold">
              {checked.from.split(",")[0]} → {checked.to.split(",")[0]}
              <span className="font-normal text-muted-foreground"> · Demand: </span>
              <span className="text-host">{outlook.band}</span>
            </p>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              <Donut
                value={outlook.matchChance}
                label="Guests looking"
                hint="Chance of finding co-travellers"
              />
              <Donut
                value={outlook.occupancy}
                label="Seat occupancy"
                hint="Of the seats you share"
              />
              <Donut
                value={outlook.costSaving}
                label="Cost saving"
                hint="Average of your travel cost"
              />
            </ul>
            <Button asChild variant="host" size="lg" className="mt-5 w-full">
              <Link to={HOST_ACTION_DESTINATIONS.share}>
                <Smartphone aria-hidden="true" /> Share this ride in the app
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <p className="mt-3 text-[11px] text-muted-foreground">
              Indicative estimate based on route and date — not a guarantee.
            </p>
          </div>
        ) : (
          <div>
            <p className="text-sm font-semibold">How Hosts benefit when they share</p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {communityStats.map(({ icon: Icon, value, label }) => (
                <li key={value} className="rounded-2xl bg-host-soft p-3">
                  <Icon className="size-4 text-host" aria-hidden="true" />
                  <p className="mt-2 font-display text-xl font-extrabold tracking-tight">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] text-muted-foreground">
              Illustrative figures showing how a trusted community can share to save.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
