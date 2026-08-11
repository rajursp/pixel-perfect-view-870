import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LocateFixed, Search, Sparkles, Phone, Ticket, Smartphone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Mode = "easy" | "ai" | "rider" | "rideId";

const modes: { key: Mode; n: string; label: string; blurb: string; icon: typeof Search }[] = [
  { key: "easy", n: "01", label: "Easy Mode", blurb: "Pickup, drop, date and seats.", icon: Zap },
  { key: "ai", n: "02", label: "AI Mode", blurb: "Describe your trip in plain language.", icon: Sparkles },
  { key: "rider", n: "03", label: "I know my Rider", blurb: "Search by a Host's phone number.", icon: Phone },
  { key: "rideId", n: "04", label: "I have a Ride ID", blurb: "Open one exact ride instantly.", icon: Ticket },
];

const fieldClass =
  "mt-2 h-12 rounded-xl border-border bg-surface text-base transition-all duration-300 focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-host/15";
const labelClass = "text-xs font-semibold uppercase tracking-wider text-muted-foreground";

export function RideSearchModes({
  id = "search",
  defaultPickup = "Hyderabad",
  defaultDrop = "Vijayawada",
  defaultDate = "",
  defaultSeats = "1",
}: {
  id?: string;
  defaultPickup?: string;
  defaultDrop?: string;
  defaultDate?: string;
  defaultSeats?: string;
}) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("easy");

  const [pickup, setPickup] = useState(defaultPickup);
  const [drop, setDrop] = useState(defaultDrop);
  const [date, setDate] = useState(defaultDate);
  const [seats, setSeats] = useState(defaultSeats);
  const [phone, setPhone] = useState("");
  const [rideId, setRideId] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "rider") {
      void navigate({ to: "/rides", search: { mode: "rider", phone, seats } });
      return;
    }
    if (mode === "rideId") {
      void navigate({ to: "/rides", search: { mode: "rideId", rideId } });
      return;
    }
    void navigate({ to: "/rides", search: { mode: "easy", from: pickup, to: drop, date, seats } });
  };

  return (
    <div id={id} className="rounded-3xl border border-border bg-card p-4 shadow-card md:p-6">
      <div
        role="tablist"
        aria-label="Ways to search for a ride"
        className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {modes.map((m) => {
          const on = mode === m.key;
          return (
            <button
              key={m.key}
              role="tab"
              type="button"
              aria-selected={on}
              onClick={() => setMode(m.key)}
              className={cn(
                "group rounded-2xl border p-4 text-left transition-all duration-500",
                on
                  ? "border-foreground bg-foreground text-background shadow-raised"
                  : "border-border bg-surface hover:-translate-y-0.5 hover:shadow-card",
              )}
            >
              <span className="flex items-center gap-2">
                <m.icon aria-hidden="true" className="size-4" />
                <span className="font-display text-[0.65rem] font-bold tracking-[0.24em] opacity-70">
                  {m.n}
                </span>
              </span>
              <span className="mt-2 block text-sm font-extrabold tracking-tight">{m.label}</span>
              <span className={cn("mt-1 block text-xs", on ? "opacity-80" : "text-muted-foreground")}>
                {m.blurb}
              </span>
            </button>
          );
        })}
      </div>

      <form onSubmit={submit} aria-label="Search rides" className="mt-5">
        {mode === "easy" && (
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto_auto_auto]">
            <div>
              <Label htmlFor="pickup" className={labelClass}>
                Pickup
              </Label>
              <Input
                id="pickup"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="City or area"
                required
                className={fieldClass}
              />
            </div>
            <div>
              <Label htmlFor="drop" className={labelClass}>
                Drop
              </Label>
              <Input
                id="drop"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                placeholder="City or area"
                required
                className={fieldClass}
              />
            </div>
            <div>
              <Label htmlFor="date" className={labelClass}>
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <Label htmlFor="seats" className={labelClass}>
                Seats
              </Label>
              <Input
                id="seats"
                type="number"
                min={1}
                max={6}
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                className={cn(fieldClass, "w-full lg:w-24")}
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" variant="guest" size="lg" className="h-12 w-full rounded-xl">
                <Search aria-hidden="true" /> Find a Ride
              </Button>
            </div>
          </div>
        )}

        {mode === "ai" && (
          <div className="rounded-2xl border border-guest-border bg-guest-soft p-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-guest-foreground">
              <Smartphone aria-hidden="true" className="size-4" /> Mobile app only
            </span>
            <h3 className="mt-3 text-xl font-extrabold tracking-tight">
              AI Mode lives in the Duri app
            </h3>
            <p className="mt-2 max-w-xl text-sm text-guest-foreground">
              Describe your trip in plain language — “Tirupati to Kanipakam tomorrow morning, 2
              seats” — and Duri AI builds the search for you. This conversational flow is available
              only on the mobile app. On the web, Easy Mode gets you the same results.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild variant="guest" size="lg" className="h-12 rounded-xl">
                <a href="/download-app">Get the app</a>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="h-12 rounded-xl"
                onClick={() => setMode("easy")}
              >
                Use Easy Mode instead
              </Button>
            </div>
          </div>
        )}

        {mode === "rider" && (
          <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto]">
            <div>
              <Label htmlFor="host-phone" className={labelClass}>
                Host phone number
              </Label>
              <Input
                id="host-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98490 11223"
                required
                className={fieldClass}
              />
            </div>
            <div>
              <Label htmlFor="rider-seats" className={labelClass}>
                Seats
              </Label>
              <Input
                id="rider-seats"
                type="number"
                min={1}
                max={6}
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                className={cn(fieldClass, "w-full sm:w-24")}
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" variant="guest" size="lg" className="h-12 w-full rounded-xl">
                <Phone aria-hidden="true" /> Show their rides
              </Button>
            </div>
          </div>
        )}

        {mode === "rideId" && (
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <div>
              <Label htmlFor="ride-id-input" className={labelClass}>
                Ride ID
              </Label>
              <Input
                id="ride-id-input"
                value={rideId}
                onChange={(e) => setRideId(e.target.value)}
                placeholder="DR-48211"
                required
                className={fieldClass}
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" variant="guest" size="lg" className="h-12 w-full rounded-xl">
                <Ticket aria-hidden="true" /> Open this ride
              </Button>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
          {mode === "easy" && (
            <button
              type="button"
              onClick={() => setPickup("Current location")}
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-host transition-colors hover:text-foreground"
            >
              <LocateFixed aria-hidden="true" className="size-4" /> Use current location
            </button>
          )}
          <span className="text-muted-foreground">
            Every way to search lands on the same results page — no app download needed to search and
            book a supported ride.
          </span>
        </div>
      </form>
    </div>
  );
}
