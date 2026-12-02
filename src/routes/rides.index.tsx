import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, Disclaimer, Section } from "@/components/site/Bits";
import { RideCard } from "@/components/site/RideCard";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { mockRides } from "@/lib/duri-data";
import heroImage from "@/assets/hero-highway.jpg";
import { ApiRideCardList } from "@/v2/features/findride/components/ApiRideCardList";
import { useSelectSearchResults } from "@/v2/features/findride/hooks/selectors/useSelectSearchResults";

type RideSearch = {
  from?: string | undefined;
  to?: string | undefined;
  date?: string | undefined;
  seats?: string | undefined;
  mode?: string | undefined;
  phone?: string | undefined;
  rideId?: string | undefined;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : undefined);

export const Route = createFileRoute("/rides/")({
  validateSearch: (search: Record<string, unknown>): RideSearch => ({
    from: str(search["from"], 60),
    to: str(search["to"], 60),
    date: str(search["date"], 20),
    seats: str(search["seats"], 2),
    mode: str(search["mode"], 10),
    phone: str(search["phone"], 20),
    rideId: str(search["rideId"], 20),
  }),


  head: () => withSeo("/rides", {
    meta: [
      { title: "Available Rides — Shared Car Seats | Duri" },
      {
        name: "description",
        content:
          "Browse available Duri rides with seats, Host verification status, vehicle details and per-seat cost contribution. Filter by time, fare and preferences.",
      },
      { property: "og:title", content: "Available Rides on Duri" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Compare shared rides by time, seats, fare and Host verification status.",
      },
    ],
    links: [{ rel: "canonical", href: "/rides" }],
  }),
  component: AvailableRides,
});

const digits = (v: string) => v.replace(/\D/g, "");

function AvailableRides() {
  const search = Route.useSearch();
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [instantOnly, setInstantOnly] = useState(false);
  const [maxFare, setMaxFare] = useState(900);
  const [fareTouched, setFareTouched] = useState(false);
  const [rideId, setRideId] = useState(search.rideId ?? "");

  const live = useSelectSearchResults();
  const useLive = search.mode === "easy" || (live.hasSearched && !search.mode);

  const phoneQuery = search.mode === "rider" ? digits(search.phone ?? "") : "";

  const rides = mockRides.filter(
    (r) =>
      (!verifiedOnly || r.host.verified) &&
      (!instantOnly || r.acceptance === "Instant book") &&
      r.farePerSeat <= maxFare &&
      (rideId.trim() === "" || r.id.toLowerCase().includes(rideId.trim().toLowerCase())) &&
      (phoneQuery === "" || digits(r.host.phone).endsWith(phoneQuery.slice(-10))),
  );

  const liveRides = live.rides.filter(
    (r) =>
      (!fareTouched || maxFare >= 900 || r.pricePerSeat <= maxFare) &&
      (rideId.trim() === "" ||
        r.rideNumber.toLowerCase().includes(rideId.trim().toLowerCase())) &&
      (!verifiedOnly || r.verifiedLabel.toLowerCase().includes("completed")) &&
      (!instantOnly || r.tags.some((t) => t.toLowerCase().includes("instant"))),
  );

  const shownCount = useLive ? liveRides.length : rides.length;

  const heading =
    search.mode === "rider"
      ? `Rides published by ${search.phone ?? "this Host"}`
      : search.mode === "rideId"
        ? `Ride ID ${search.rideId ?? ""}`
        : `${search.from ?? "Hyderabad"} → ${search.to ?? "Vijayawada"}`;

  const modeLabel =
    search.mode === "rider"
      ? "I know my Rider"
      : search.mode === "rideId"
        ? "I have a Ride ID"
        : "Easy Mode";

  return (
    <>
      <Breadcrumbs items={[{ label: "Find a Ride", to: "/find-a-ride" }, { label: "Available Rides" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <span className="text-sm font-semibold text-guest-foreground">Searched via {modeLabel}</span>
        <h1 id="page-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
          {heading}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {search.date ? `Date: ${search.date} · ` : ""}
          {search.seats ? `${search.seats} seat(s) requested · ` : ""}
          {shownCount} ride{shownCount === 1 ? "" : "s"} match your filters
          {useLive ? ` · ${live.totalRides} found for this route` : ""}
        </p>



        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside aria-label="Filters" className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h2 className="font-semibold">Filters</h2>

            <div className="mt-5">
              <Label htmlFor="ride-id">Search by Ride ID</Label>
              <Input
                id="ride-id"
                value={rideId}
                onChange={(e) => setRideId(e.target.value)}
                placeholder="DR-48211"
                className="mt-1.5 h-11"
              />
            </div>

            <div className="mt-6">
              <Label htmlFor="fare">Maximum cost contribution: ₹{maxFare}</Label>
              <Slider
                id="fare"
                className="mt-3"
                min={300}
                max={1200}
                step={10}
                value={[maxFare]}
                onValueChange={(v) => {
                  setFareTouched(true);
                  setMaxFare(v[0] ?? 900);
                }}
              />
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-medium">Ride preferences</legend>
              <div className="mt-3 space-y-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="verified"
                    checked={verifiedOnly}
                    onCheckedChange={(v) => setVerifiedOnly(v === true)}
                  />
                  <Label htmlFor="verified" className="font-normal">
                    Verified Hosts only
                  </Label>
                </div>
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="instant"
                    checked={instantOnly}
                    onCheckedChange={(v) => setInstantOnly(v === true)}
                  />
                  <Label htmlFor="instant" className="font-normal">
                    Instant book only
                  </Label>
                </div>
              </div>
            </fieldset>

            <p className="mt-6 text-xs text-muted-foreground">
              More filters — time of day, pickup corridor, companion compatibility, reserved-seat
              preference and return ride — become available where the route supports them.
            </p>
          </aside>

          <div>
            {useLive ? (
              liveRides.length === 0 ? (
                <div className="rounded-xl border border-border bg-surface p-8 text-center">
                  <h2 className="text-lg font-semibold">No rides found</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Duri never manufactures availability. Try another date, widen your filters, or
                    save your travel details so Hosts on this corridor get notified.
                  </p>
                </div>
              ) : (
                <ApiRideCardList rides={liveRides} />
              )
            ) : rides.length === 0 ? (
              <div className="rounded-xl border border-border bg-surface p-8 text-center">
                <h2 className="text-lg font-semibold">No rides match these filters</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Duri never manufactures availability. Try widening your filters, or post a ride
                  request so Hosts on this corridor can see your travel need.
                </p>
              </div>
            ) : (
              <ul className="space-y-5">
                {rides.map((r) => (
                  <li key={r.id}>
                    <RideCard ride={r} />
                  </li>
                ))}
              </ul>
            )}
            {!useLive && (
              <Disclaimer>
                Integration boundary: these rides are illustrative demonstration data, not real
                availability, Hosts, fares or bookings.
              </Disclaimer>
            )}
          </div>

        </div>
      </Section>
    </>
  );
}
