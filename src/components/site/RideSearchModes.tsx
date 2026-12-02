import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  LocateFixed,
  Search,
  Sparkles,
  Phone,
  Ticket,
  Smartphone,
  Minus,
  Plus,
  CalendarDays,
  MapPin,
  Circle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { LocationAutocompleteInput } from "@/components/site/LocationAutocompleteInput";
import { MatchLikelihoodMeter } from "@/components/site/MatchLikelihoodMeter";
import { setLocationGeography } from "@/services/location/locationMemory";
import {
  fetchLocationGeography,
  fetchLocationSuggestions,
} from "@/services/location/placesAutocomplete";
import type { LocationGeography } from "@/services/location/types";
import { useFindRideForm } from "@/v2/features/findride/hooks/useFindRideForm";
import { useFindRideCurrentLocation } from "@/v2/features/findride/hooks/useFindRideCurrentLocation";
import { useFindRidePlaceAutocomplete } from "@/v2/features/findride/hooks/useFindRidePlaceAutocomplete";
import { useFindRideSearch } from "@/v2/features/findride/hooks/useFindRideSearch";
import { mapGeographyToPlaceEndpoint } from "@/v2/features/findride/utils/mapGeographyToPlaceEndpoint";

type OtherMode = "ai" | "rider" | "rideId";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const today = () => iso(new Date());
const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return iso(d);
};

const otherModes: {
  key: OtherMode;
  n: string;
  label: string;
  blurb: string;
  icon: typeof Search;
  tag: string;
}[] = [
  {
    key: "ai",
    n: "02",
    label: "AI Mode",
    blurb: "Describe your trip in plain language and Duri AI builds the search.",
    icon: Sparkles,
    tag: "Mobile app only",
  },
  {
    key: "rider",
    n: "03",
    label: "I know my Rider",
    blurb: "See the upcoming rides published by a Host's phone number.",
    icon: Phone,
    tag: "Web & app",
  },
  {
    key: "rideId",
    n: "04",
    label: "I have a Ride ID",
    blurb: "Open one exact ride instantly using its Ride ID.",
    icon: Ticket,
    tag: "Web & app",
  },
];

const fieldClass =
  "mt-2 h-12 rounded-xl border-border bg-surface text-base transition-all duration-300 focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-host/15";
const labelClass = "text-xs font-semibold uppercase tracking-wider text-muted-foreground";
/** One swipeable line on phones, wrapping from tablet up. */
const chipRowClass =
  "mt-2 flex gap-2 overflow-x-auto [scrollbar-width:none] md:flex-wrap md:overflow-visible";
const chipClass =
  "inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-full border border-guest-border bg-guest-soft px-3 py-1 text-xs font-semibold text-guest-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent";

export function RideSearchModes({
  id = "search",
  defaultPickup = "",
  defaultDrop = "",
  defaultDate = "",
  defaultSeats = "1",
  pickupSuggestions = ["Current location", "Hyderabad", "Gachibowli", "Tirupati", "Bengaluru"],
  dropSuggestions = ["Vijayawada", "Kanipakam", "Warangal", "Hitec City", "Chennai"],
}: {
  id?: string;
  defaultPickup?: string;
  defaultDrop?: string;
  defaultDate?: string;
  defaultSeats?: string;
  pickupSuggestions?: string[];
  dropSuggestions?: string[];
}) {
  const navigate = useNavigate();
  const [open, setOpen] = useState<OtherMode | null>(null);

  const form = useFindRideForm();
  const { setEndpoint } = useFindRidePlaceAutocomplete();
  const { detect, isDetecting, locationError } = useFindRideCurrentLocation({
    autoDetectOnce: !defaultPickup,
  });
  const { submit, isSearching, searchError, searchProgress } = useFindRideSearch();

  const [pickup, setPickup] = useState(defaultPickup);
  const [drop, setDrop] = useState(defaultDrop);
  const date = form.travelDate;
  const seats = form.seatsNeeded;
  const [phone, setPhone] = useState("");
  const [rideId, setRideId] = useState("");
  const [resolving, setResolving] = useState<"pickup" | "drop" | null>(null);

  // Seed the store date/seats from route defaults (route-specific searches).
  useEffect(() => {
    if (defaultDate) form.setTravelDate(defaultDate);
    const s = Number(defaultSeats);
    if (Number.isFinite(s) && s > 0) form.setSeatsNeeded(s);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultDate, defaultSeats]);

  // Resolve route-prefilled labels into structured endpoints.
  useEffect(() => {
    if (defaultPickup) void resolveLabel("pickup", defaultPickup);
    if (defaultDrop) void resolveLabel("drop", defaultDrop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultPickup, defaultDrop]);

  // Reflect a GPS-detected pickup back into the visible input.
  useEffect(() => {
    if (form.leavingFrom?.displayText) setPickup(form.leavingFrom.displayText);
  }, [form.leavingFrom]);

  const applyGeography = (field: "pickup" | "drop", geo: LocationGeography | null) => {
    setLocationGeography(field, geo);
    setEndpoint(field === "pickup" ? "leavingFrom" : "goingTo", mapGeographyToPlaceEndpoint(geo));
  };

  /** Turn a plain label (chip / prefilled route) into a full structured endpoint. */
  const resolveLabel = async (field: "pickup" | "drop", label: string) => {
    if (field === "pickup") setPickup(label);
    else setDrop(label);
    setResolving(field);
    const [best] = await fetchLocationSuggestions(label, { localPool: [] });
    if (!best || best.source !== "google") {
      setResolving(null);
      applyGeography(field, null);
      return;
    }
    const geo = await fetchLocationGeography(best);
    setResolving(null);
    applyGeography(field, geo);
    const shown = geo.formattedAddress ?? geo.label;
    if (field === "pickup") setPickup(shown);
    else setDrop(shown);
  };

  const selectLocal = (field: "pickup" | "drop", label: string) => {
    void resolveLabel(field, label);
  };

  const useCurrentLocation = async () => {
    setPickup("Locating…");
    const place = await detect();
    if (!place) {
      setPickup("");
      return;
    }
    setPickup(place.displayText ?? place.formlocation);
  };

  const submitEasy = (e: React.FormEvent) => {
    e.preventDefault();
    void submit();
  };

  const setDate = (value: string) => form.setTravelDate(value);
  const setSeats = (value: number) => form.setSeatsNeeded(value);
  const locating = isDetecting;

  const dateChoices = [
    { label: "Today", value: today() },
    { label: "Tomorrow", value: tomorrow() },
  ];

  return (
    <div id={id} className="min-w-0 space-y-8 md:space-y-4">
      {/* Easy Mode — primary */}
      <form
        onSubmit={submitEasy}
        aria-label="Find a ride — Easy Mode"
        className="md:rounded-3xl md:border md:border-border md:bg-card md:p-8 md:shadow-card"
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* Route with dotted path */}
          <div className="md:rounded-2xl md:border md:border-border md:bg-surface md:p-4">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
              <div className="relative flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-13 left-[0.7rem] top-[3.9rem] hidden border-l-2 border-dotted border-host/50 md:block"
                />
                <span className="mt-9 hidden size-6 shrink-0 place-items-center rounded-full bg-host/15 text-host md:grid">
                  <Circle aria-hidden="true" className="size-2.5 fill-current" />
                </span>
                <div className="min-w-0 flex-1">
                  <Label htmlFor="pickup" className={cn(labelClass, "flex items-center gap-1.5")}>
                    <Circle aria-hidden="true" className="size-3 fill-current text-host md:hidden" />
                    Leaving from
                  </Label>
                  <LocationAutocompleteInput
                    id="pickup"
                    value={pickup}
                    onValueChange={setPickup}
                    onGeographyChange={(geo) => applyGeography("pickup", geo)}
                    localPool={pickupSuggestions}
                    placeholder="City or area"
                    required
                    className={cn(fieldClass, "bg-card")}
                  />
                  <div className={chipRowClass}>
                    <button
                      type="button"
                      onClick={() => void useCurrentLocation()}
                      disabled={locating}
                      aria-busy={locating}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-host/30 bg-host/10 px-3 py-1 text-xs font-semibold text-host transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60"
                    >
                      <LocateFixed
                        aria-hidden="true"
                        className={cn("size-3.5", locating && "animate-spin")}
                      />
                      {locating ? "Locating…" : "Current location"}
                    </button>
                    {pickupSuggestions
                      .filter((s) => s !== "Current location")
                      .slice(0, 4)
                      .map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => selectLocal("pickup", s)}
                          className={chipClass}
                        >
                          {s}
                        </button>
                      ))}
                  </div>
                  {locationError && (
                    <p role="status" className="mt-2 text-xs font-medium text-destructive">
                      {locationError}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-9 hidden size-6 shrink-0 place-items-center rounded-full bg-guest/20 text-guest-foreground md:grid">
                  <MapPin aria-hidden="true" className="size-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <Label htmlFor="drop" className={cn(labelClass, "flex items-center gap-1.5")}>
                    <MapPin aria-hidden="true" className="size-3.5 text-guest md:hidden" />
                    Going to
                  </Label>
                  <LocationAutocompleteInput
                    id="drop"
                    value={drop}
                    onValueChange={setDrop}
                    onGeographyChange={(geo) => applyGeography("drop", geo)}
                    localPool={dropSuggestions}
                    placeholder="City or area"
                    required
                    className={cn(fieldClass, "bg-card")}
                  />
                  <div className={chipRowClass}>
                    {dropSuggestions.slice(0, 4).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => selectLocal("drop", s)}
                        className={chipClass}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 hidden pl-9 text-xs text-muted-foreground md:block">
              Suggestions come from your saved locations, travel history and recent searches.
            </p>
            <MatchLikelihoodMeter
              from={pickup}
              to={drop}
              variant="guest"
              seats={seats}
              extraKey={date}
              className="mt-4"
            />
          </div>

          {/* Date + seats + submit */}
          <div className="max-md:border-t max-md:border-border max-md:pt-6 md:rounded-2xl md:border md:border-border md:bg-surface md:p-4">
            <span className={labelClass}>When are you travelling?</span>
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
            <Label
              htmlFor="date"
              className={cn(labelClass, "mt-4 flex items-center gap-1.5 max-md:sr-only")}
            >
              <CalendarDays aria-hidden="true" className="size-3.5" /> Travel Date
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              min={today()}
              onChange={(e) => setDate(e.target.value)}
              className={cn(fieldClass, "bg-card")}
            />

            <div className="mt-5 flex items-center justify-between gap-3 md:block">
              <span className={cn(labelClass, "block")}>
                Seats Needed
                <span className="block pt-1 font-normal normal-case tracking-normal md:hidden">
                  Max 6 per booking
                </span>
              </span>
              <div className="flex items-center gap-3 md:mt-2">
                <button
                  type="button"
                  aria-label="Remove a seat"
                  onClick={() => setSeats(seats - 1)}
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
                  aria-label="Add a seat"
                  onClick={() => setSeats(seats + 1)}
                  className="grid size-11 place-items-center rounded-full border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
                >
                  <Plus aria-hidden="true" className="size-4" />
                </button>
                <span className="hidden text-xs text-muted-foreground md:inline">
                  Max 6 per booking
                </span>
              </div>
            </div>

            <Button
              type="submit"
              variant="guest"
              size="lg"
              disabled={isSearching || resolving !== null}
              aria-busy={isSearching || resolving !== null}
              className="mt-6 h-13 w-full rounded-xl text-base md:mt-5 md:h-12 md:text-sm"
            >
              {isSearching ? (
                <Loader2 aria-hidden="true" className="animate-spin" />
              ) : (
                <Search aria-hidden="true" />
              )}
              {isSearching
                ? "Searching rides…"
                : resolving
                  ? "Checking location…"
                  : "Find a Ride · Share to Save"}
            </Button>
            {isSearching && (
              <p role="status" aria-live="polite" className="mt-3 text-xs text-muted-foreground">
                {searchProgress
                  ? `Searching nearby rides · Step ${searchProgress.iteration}${searchProgress.searchedRadiusKm != null ? ` · ${searchProgress.searchedRadiusKm} km searched` : ""}${searchProgress.nextSearchableRadiusKm != null ? ` · Next: ${searchProgress.nextSearchableRadiusKm} km` : ""}`
                  : "Looking for rides on your route…"}
              </p>
            )}
            {searchError && (
              <p role="alert" className="mt-3 text-xs font-medium text-destructive">
                {searchError}
              </p>
            )}
          </div>
        </div>
      </form>

      {/* Other 3 ways */}
      <div className="max-md:border-t max-md:border-border max-md:pt-6 md:rounded-3xl md:border md:border-border md:bg-card md:p-7 md:shadow-card">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          Other ways to search
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Every way lands on the same results page — ranked by your companion and ride preferences.
        </p>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {otherModes.map((m) => {
            const on = open === m.key;
            return (
              <button
                key={m.key}
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : m.key)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all duration-500 md:p-5",
                  on
                    ? "border-foreground bg-foreground text-background shadow-raised"
                    : "border-border bg-surface hover:-translate-y-1 hover:shadow-card",
                )}
              >
                <span className="flex items-center gap-2">
                  <m.icon aria-hidden="true" className="size-4" />
                  <span className="font-display text-[0.65rem] font-bold tracking-[0.24em] opacity-70">
                    {m.n}
                  </span>
                </span>
                <span className="mt-2 block text-base font-extrabold tracking-tight">
                  {m.label}
                </span>
                <span
                  className={cn("mt-1 block text-xs", on ? "opacity-80" : "text-muted-foreground")}
                >
                  {m.blurb}
                </span>
                <span
                  className={cn(
                    "mt-3 inline-block rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider",
                    on
                      ? "bg-background/15"
                      : "border border-guest-border bg-guest-soft text-guest-foreground",
                  )}
                >
                  {m.tag}
                </span>
              </button>
            );
          })}
        </div>

        {open === "ai" && (
          <div className="mt-5 rounded-2xl border border-guest-border bg-guest-soft p-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-guest-foreground">
              <Smartphone aria-hidden="true" className="size-4" /> Mobile app only
            </span>
            <h3 className="mt-3 text-xl font-extrabold tracking-tight">
              AI Mode lives in the Duri app
            </h3>
            <p className="mt-2 max-w-xl text-sm text-guest-foreground">
              Describe your trip in plain language — “Tirupati to Kanipakam tomorrow morning, 2
              seats” — and Duri AI builds the search for you. On the web, Easy Mode gets you the
              same results.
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
                onClick={() => setOpen(null)}
              >
                Use Easy Mode instead
              </Button>
            </div>
          </div>
        )}

        {open === "rider" && (
          <form
            aria-label="Search by Host phone number"
            onSubmit={(e) => {
              e.preventDefault();
              void navigate({
                to: "/rides",
                search: { mode: "rider", phone, seats: String(seats) },
              });
            }}
            className="mt-5 grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-[1fr_auto]"
          >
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
                className={cn(fieldClass, "bg-card")}
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" variant="guest" size="lg" className="h-12 w-full rounded-xl">
                <Phone aria-hidden="true" /> Show their rides
              </Button>
            </div>
          </form>
        )}

        {open === "rideId" && (
          <form
            aria-label="Search by Ride ID"
            onSubmit={(e) => {
              e.preventDefault();
              void navigate({ to: "/rides", search: { mode: "rideId", rideId } });
            }}
            className="mt-5 grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-[1fr_auto]"
          >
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
                className={cn(fieldClass, "bg-card")}
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" variant="guest" size="lg" className="h-12 w-full rounded-xl">
                <Ticket aria-hidden="true" /> Open this ride
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
