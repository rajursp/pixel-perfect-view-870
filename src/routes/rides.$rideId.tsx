import { withSeo } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, Car, Clock, MapPin, ShieldCheck, Ticket } from "lucide-react";
import { Breadcrumbs, Disclaimer, FlowChip, PhoneMockup, Section } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { mockRides } from "@/lib/duri-data";

export const Route = createFileRoute("/rides/$rideId")({
  loader: ({ params }) => {
    const ride = mockRides.find((r) => r.id.toLowerCase() === params.rideId.toLowerCase());
    if (!ride) throw notFound();
    return { ride };
  },
  head: ({ params }) => withSeo(`/rides/${params.rideId}`, {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: `Ride ${params.rideId} — Ride Details | Duri` },
      {
        name: "description",
        content:
          "Review the route, timing, Host verification, vehicle, seat layout, cost contribution, cancellation rules and safety features before booking your Duri seat.",
      },
      { property: "og:title", content: `Duri ride ${params.rideId}` },
      {
        property: "og:description",
        content: "Trust-first ride details: Host, vehicle, seats, cost contribution and safety.",
      },
    ],
  }, { noindex: true }),
  component: RideDetails,
});

const steps = [
  "Review ride",
  "Select seats",
  "Companion details",
  "Cost contribution",
  "Terms",
  "Confirm",
];

function RideDetails() {
  const { ride } = Route.useLoaderData();
  const [seats, setSeats] = useState(1);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Find a Ride", to: "/find-a-ride" },
          { label: "Available Rides", to: "/rides" },
          { label: `Ride ${ride.id}` },
        ]}
      />
      <Section labelledBy="page-title">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <FlowChip flow="guest">Guest booking</FlowChip>
            <h1 id="page-title" className="mt-4 text-3xl font-extrabold md:text-4xl">
              {ride.from} → {ride.to}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-4" /> {ride.date} · {ride.departTime} –{" "}
                {ride.arriveTime} ({ride.durationLabel})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Ticket aria-hidden="true" className="size-4" /> Ride ID {ride.id}
              </span>
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <article className="rounded-xl border border-border bg-card p-5 shadow-card">
                <h2 className="font-semibold">Host</h2>
                <p className="mt-2 text-sm">
                  {ride.host.name} · {ride.host.ridesHosted} rides hosted
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <BadgeCheck aria-hidden="true" className="size-4" />
                  {ride.host.verified
                    ? "Verification completed for this Host"
                    : "Verification in progress"}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Acceptance mode: {ride.acceptance}
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-5 shadow-card">
                <h2 className="font-semibold">Vehicle &amp; seats</h2>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm">
                  <Car aria-hidden="true" className="size-4" /> {ride.vehicle}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {ride.seatsAvailable} of {ride.seatsTotal} seats available
                </p>
                <div className="mt-3 flex gap-2" aria-hidden="true">
                  {Array.from({ length: ride.seatsTotal }).map((_, i) => (
                    <span
                      key={i}
                      className={
                        i < ride.seatsAvailable
                          ? "size-8 rounded-md border border-guest-border bg-guest-soft"
                          : "size-8 rounded-md border border-border bg-muted"
                      }
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Highlighted seats are available for this trip.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-5 shadow-card">
                <h2 className="font-semibold">Pickup &amp; drop</h2>
                <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                  <li className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-4" /> Pickup zone in {ride.from}
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-4" /> Drop zone in {ride.to}
                  </li>
                </ul>
                <p className="mt-2 text-xs text-muted-foreground">
                  Enroute pickup and drop points appear when the Host enables them.
                </p>
              </article>

              <article className="rounded-xl border border-rides-border bg-rides-soft p-5">
                <h2 className="font-semibold">Safety on this trip</h2>
                <ul className="mt-2 space-y-2 text-sm">
                  <li className="inline-flex items-center gap-1.5">
                    <ShieldCheck aria-hidden="true" className="size-4" />
                    {ride.liveTracking
                      ? "Live tracking is available for this trip"
                      : "Live tracking is not available for this trip"}
                  </li>
                  <li>Secure in-app communication with your Host</li>
                  <li>In-Route Emergency Calling to nearby police and hospitals through supported flows</li>
                </ul>
              </article>
            </div>

            <div className="mt-8 rounded-xl border border-border bg-surface p-5">
              <h2 className="font-semibold">Cancellation, payment &amp; legal</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Cancellation windows, cost-contribution handling and trip insurance applicability are
                governed by Duri's published policies. Review them before confirming a booking.
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <Link to="/legal/cancellation" className="font-medium text-info hover:underline">
                  Cancellation Policy
                </Link>
                <Link to="/legal/terms" className="font-medium text-info hover:underline">
                  Terms &amp; Conditions
                </Link>
                <Link to="/legal/privacy" className="font-medium text-info hover:underline">
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>

          {/* Booking panel */}
          <aside aria-label="Booking" className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-guest-border bg-card p-6 shadow-raised">
              <p className="text-3xl font-bold">₹{ride.farePerSeat * seats}</p>
              <p className="text-xs text-muted-foreground">
                cost contribution for {seats} seat{seats > 1 ? "s" : ""} (₹{ride.farePerSeat} per seat)
              </p>

              <div className="mt-5">
                <span className="text-sm font-medium">Seats</span>
                <div className="mt-2 flex items-center gap-2">
                  {Array.from({ length: ride.seatsAvailable }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSeats(i + 1)}
                      aria-pressed={seats === i + 1}
                      className={
                        seats === i + 1
                          ? "size-11 rounded-md bg-guest font-semibold text-guest-foreground"
                          : "size-11 rounded-md border border-border"
                      }
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <ol className="mt-5 space-y-1.5 text-xs text-muted-foreground">
                {steps.map((s, i) => (
                  <li key={s}>
                    {i + 1}. {s}
                  </li>
                ))}
              </ol>

              <Button variant="guest" size="lg" className="mt-5 w-full" disabled>
                Book this ride
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                Booking is disabled in this preview because no booking backend is connected.
              </p>
              <Button asChild variant="outline" className="mt-3 w-full">
                <Link to="/download-app">Get app alerts for this trip</Link>
              </Button>
            </div>

            <div className="mt-6">
              <PhoneMockup
                flow="guest"
                title="After booking"
                lines={["Booking confirmed · Ride ID " + ride.id, "Chat with your Host", "Track the trip live"]}
              />
            </div>
          </aside>
        </div>

        <Disclaimer>
          Integration boundary: this ride, Host, vehicle, fare and availability are illustrative
          demonstration data only.
        </Disclaimer>
      </Section>
    </>
  );
}
