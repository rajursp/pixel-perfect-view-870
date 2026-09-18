import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  CalendarDays,
  Car,
  Circle,
  Clock,
  Coins,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { LocationAutocompleteInput } from "@/components/site/LocationAutocompleteInput";
import { MatchLikelihoodMeter } from "@/components/site/MatchLikelihoodMeter";
import type { LocationGeography } from "@/services/location/types";
import { calculateFarePerSeat } from "@/v2/features/offerride/data/offerRide.functions";
import { OFFER_RIDE_LIMITS } from "@/v2/features/offerride/constants/offerRide.constants";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const today = () => iso(new Date());
const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return iso(d);
};

const fieldClass =
  "mt-2 h-12 rounded-xl border-border bg-surface text-base transition-all duration-300 focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-host/15";
const labelClass = "text-xs font-semibold uppercase tracking-wider text-muted-foreground";
const chipClass =
  "inline-flex min-h-9 items-center rounded-full border border-host-border bg-host-soft px-3 py-1 text-xs font-semibold text-host transition-all duration-300 hover:-translate-y-0.5";

type FareState = {
  farePerSeat: number;
  distanceKm: number | null;
  note: string;
} | null;

export function OfferRideForm({
  id = "publish",
  fromSuggestions = ["Hyderabad", "Gachibowli", "Tirupati", "Bengaluru"],
  toSuggestions = ["Vijayawada", "Kanipakam", "Warangal", "Chennai"],
}: {
  id?: string;
  fromSuggestions?: string[];
  toSuggestions?: string[];
}) {
  const calculate = useServerFn(calculateFarePerSeat);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fromGeo, setFromGeo] = useState<LocationGeography | null>(null);
  const [toGeo, setToGeo] = useState<LocationGeography | null>(null);
  const [date, setDate] = useState(today());
  const [time, setTime] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [seats, setSeats] = useState(2);
  const [fare, setFare] = useState("");
  const [fareInfo, setFareInfo] = useState<FareState>(null);
  const [calculating, setCalculating] = useState(false);
  const [fareError, setFareError] = useState<string | null>(null);

  const setSeatCount = (value: number) =>
    setSeats(Math.min(OFFER_RIDE_LIMITS.maxSeats, Math.max(OFFER_RIDE_LIMITS.minSeats, value)));

  const dateChoices = [
    { label: "Today", value: today() },
    { label: "Tomorrow", value: tomorrow() },
  ];

  const onCalculateFare = async () => {
    if (!from.trim() || !to.trim()) {
      setFareError("Add both your starting point and destination first.");
      return;
    }
    setFareError(null);
    setCalculating(true);
    try {
      const result = await calculate({
        data: {
          fromLabel: from,
          toLabel: to,
          fromLat: fromGeo?.lat ?? null,
          fromLng: fromGeo?.lng ?? null,
          toLat: toGeo?.lat ?? null,
          toLng: toGeo?.lng ?? null,
          seats,
          travelDate: date,
          vehicle,
        },
      });
      setFare(String(result.farePerSeat));
      setFareInfo({
        farePerSeat: result.farePerSeat,
        distanceKm: result.distanceKm,
        note: result.note,
      });
    } catch {
      setFareError("We couldn't calculate a fare just now. Please try again.");
    } finally {
      setCalculating(false);
    }
  };

  return (
    <form
      id={id}
      aria-label="Publish a ride"
      onSubmit={(e) => e.preventDefault()}
      className="rounded-3xl border border-border bg-card p-5 shadow-card md:p-8"
    >
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Route with dotted path */}
        <div className="relative rounded-2xl border border-border bg-surface p-4">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[1.85rem] top-[3.4rem] h-[calc(100%-6.6rem)] border-l-2 border-dotted border-host/50"
          />
          <div className="grid gap-4">
            <div className="flex items-start gap-3">
              <span className="mt-9 grid size-6 shrink-0 place-items-center rounded-full bg-host/15 text-host">
                <Circle aria-hidden="true" className="size-2.5 fill-current" />
              </span>
              <div className="min-w-0 flex-1">
                <Label htmlFor="host-from" className={labelClass}>
                  Starting from
                </Label>
                <LocationAutocompleteInput
                  id="host-from"
                  value={from}
                  onValueChange={setFrom}
                  onGeographyChange={setFromGeo}
                  localPool={fromSuggestions}
                  placeholder="City or area"
                  required
                  className={cn(fieldClass, "bg-card")}
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {fromSuggestions.slice(0, 4).map((s) => (
                    <button key={s} type="button" onClick={() => setFrom(s)} className={chipClass}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-9 grid size-6 shrink-0 place-items-center rounded-full bg-host/20 text-host">
                <MapPin aria-hidden="true" className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <Label htmlFor="host-to" className={labelClass}>
                  Heading to
                </Label>
                <LocationAutocompleteInput
                  id="host-to"
                  value={to}
                  onValueChange={setTo}
                  onGeographyChange={setToGeo}
                  localPool={toSuggestions}
                  placeholder="City or area"
                  required
                  className={cn(fieldClass, "bg-card")}
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {toSuggestions.slice(0, 4).map((s) => (
                    <button key={s} type="button" onClick={() => setTo(s)} className={chipClass}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 pl-9 text-xs text-muted-foreground">
            Unlock seats on the route you're already driving — trusted Guests join along the way.
          </p>

          <div className="mt-4 grid gap-4 pl-9 sm:grid-cols-2">
            <div>
              <Label htmlFor="host-vehicle" className={cn(labelClass, "flex items-center gap-1.5")}>
                <Car aria-hidden="true" className="size-3.5" /> Vehicle
              </Label>
              <Input
                id="host-vehicle"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="Maruti Ciaz"
                className={cn(fieldClass, "bg-card")}
              />
            </div>
            <div>
              <Label htmlFor="host-time" className={cn(labelClass, "flex items-center gap-1.5")}>
                <Clock aria-hidden="true" className="size-3.5" /> Departure time
              </Label>
              <Input
                id="host-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={cn(fieldClass, "bg-card")}
              />
            </div>
          </div>

          <MatchLikelihoodMeter
            from={from}
            to={to}
            variant="host"
            seats={seats}
            extraKey={date}
            className="mt-4"
          />
        </div>

        {/* Date, seats, fare */}
        <div className="rounded-2xl border border-border bg-surface p-4">
          <span className={labelClass}>When are you driving?</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {dateChoices.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setDate(c.value)}
                aria-pressed={date === c.value}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-xs font-bold transition-all duration-300",
                  date === c.value
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card hover:-translate-y-0.5",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
          <Label htmlFor="host-date" className={cn(labelClass, "mt-4 flex items-center gap-1.5")}>
            <CalendarDays aria-hidden="true" className="size-3.5" /> Travel Date
          </Label>
          <Input
            id="host-date"
            type="date"
            value={date}
            min={today()}
            onChange={(e) => setDate(e.target.value)}
            className={cn(fieldClass, "bg-card")}
          />

          <span className={cn(labelClass, "mt-5 block")}>Seats you can share</span>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              aria-label="Share one seat fewer"
              onClick={() => setSeatCount(seats - 1)}
              className="grid size-11 place-items-center rounded-full border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              <Minus aria-hidden="true" className="size-4" />
            </button>
            <span
              aria-live="polite"
              className="w-10 text-center text-xl font-extrabold tabular-nums"
            >
              {seats}
            </span>
            <button
              type="button"
              aria-label="Share one more seat"
              onClick={() => setSeatCount(seats + 1)}
              className="grid size-11 place-items-center rounded-full border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              <Plus aria-hidden="true" className="size-4" />
            </button>
            <span className="text-xs text-muted-foreground">Max {OFFER_RIDE_LIMITS.maxSeats}</span>
          </div>

          <Label htmlFor="host-fare" className={cn(labelClass, "mt-5 flex items-center gap-1.5")}>
            <Coins aria-hidden="true" className="size-3.5" /> Cost contribution per seat (₹)
          </Label>
          <div className="mt-2 flex flex-wrap gap-2 sm:flex-nowrap">
            <Input
              id="host-fare"
              type="number"
              min={0}
              value={fare}
              onChange={(e) => setFare(e.target.value)}
              placeholder="Calculate or enter"
              className={cn(fieldClass, "mt-0 min-w-0 flex-1 bg-card")}
            />
            <Button
              type="button"
              variant="host"
              onClick={() => void onCalculateFare()}
              disabled={calculating}
              aria-busy={calculating}
              className="h-12 shrink-0 rounded-xl"
            >
              {calculating ? (
                <Loader2 aria-hidden="true" className="animate-spin" />
              ) : (
                <Sparkles aria-hidden="true" />
              )}
              {calculating ? "Calculating…" : "Calculate fare"}
            </Button>
          </div>
          {fareInfo && (
            <div
              role="status"
              className="mt-3 rounded-xl border border-host-border bg-host-soft p-3 text-xs text-foreground"
            >
              <span className="font-bold">
                ₹{fareInfo.farePerSeat} per seat
                {fareInfo.distanceKm ? ` · ~${fareInfo.distanceKm} km` : ""}
              </span>
              <p className="mt-1 text-host">{fareInfo.note} You can edit the amount.</p>
            </div>
          )}
          {fareError && (
            <p role="alert" className="mt-2 text-xs font-medium text-destructive">
              {fareError}
            </p>
          )}

          <Label htmlFor="host-notes" className={cn(labelClass, "mt-5 block")}>
            Notes for Guests
          </Label>
          <Textarea
            id="host-notes"
            rows={3}
            placeholder="Pickup near ORR exit 12, short break at midpoint, no smoking."
            className="mt-2 rounded-xl bg-card"
          />

          <Button
            type="submit"
            variant="host"
            size="lg"
            disabled
            className="mt-5 h-12 w-full rounded-xl"
          >
            Share empty seats
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">
            Your community ride goes live in the Duri app once Host verification is complete.
          </p>
        </div>
      </div>
    </form>
  );
}
