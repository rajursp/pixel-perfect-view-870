import { Link } from "@tanstack/react-router";
import { BadgeCheck, Car, Clock, MapPin, Repeat, ShieldCheck, Users } from "lucide-react";
import type { Ride } from "@/lib/duri-data";
import { Button } from "@/components/ui/button";
import { FlowChip } from "./Bits";

export function RideCard({ ride }: { ride: Ride }) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">
            {ride.from} <span className="text-muted-foreground">→</span> {ride.to}
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="size-4" />
              {ride.date} · {ride.departTime} – {ride.arriveTime} ({ride.durationLabel})
            </span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold">₹{ride.farePerSeat}</p>
          <p className="text-xs text-muted-foreground">cost contribution / seat</p>
        </div>
      </div>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <Users aria-hidden="true" className="size-4 text-muted-foreground" />
          <dt className="sr-only">Seats available</dt>
          <dd>
            {ride.seatsAvailable} of {ride.seatsTotal} seats available
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <Car aria-hidden="true" className="size-4 text-muted-foreground" />
          <dt className="sr-only">Vehicle</dt>
          <dd>{ride.vehicle}</dd>
        </div>
        <div className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-4 text-muted-foreground" />
          <dt className="sr-only">Host</dt>
          <dd>
            {ride.host.name} · {ride.host.ridesHosted} rides hosted
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <BadgeCheck aria-hidden="true" className="size-4 text-muted-foreground" />
          <dt className="sr-only">Verification</dt>
          <dd>{ride.host.verified ? "Host verification completed" : "Verification in progress"}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        <FlowChip flow={ride.acceptance === "Instant book" ? "guest" : "neutral"}>
          {ride.acceptance}
        </FlowChip>
        {ride.liveTracking ? (
          <FlowChip flow="rides">
            <ShieldCheck aria-hidden="true" className="size-3.5" /> Live tracking supported
          </FlowChip>
        ) : null}
        {ride.returnRide ? (
          <FlowChip flow="neutral">
            <Repeat aria-hidden="true" className="size-3.5" /> Return ride available
          </FlowChip>
        ) : null}
        {ride.preferences.map((p) => (
          <FlowChip key={p} flow="neutral">
            {p}
          </FlowChip>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button asChild variant="guest">
          <Link to="/rides/$rideId" params={{ rideId: ride.id }}>
            View ride details
          </Link>
        </Button>
        <span className="text-xs text-muted-foreground">Ride ID {ride.id}</span>
      </div>
    </article>
  );
}
