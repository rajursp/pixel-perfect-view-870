import { BadgeCheck, CalendarClock, Car, Users } from "lucide-react";
import type { RideCardModel } from "../types/rideCard";

function ApiRideCard({ ride }: { ride: RideCardModel }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-0.5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-lg font-extrabold tracking-tight">{ride.routeLabel}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarClock aria-hidden="true" className="size-4" /> {ride.scheduleLabel}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-extrabold tabular-nums">
            {ride.currency === "INR" ? "₹" : `${ride.currency} `}
            {ride.pricePerSeat}
          </p>
          <p className="text-xs text-muted-foreground">{ride.priceLabel}</p>
        </div>
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-guest-border bg-guest-soft p-3">
          <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
            <Users aria-hidden="true" className="size-3.5" /> Seats
          </dt>
          <dd className="mt-1 text-xs text-guest-foreground">{ride.seatsLabel}</dd>
        </div>
        <div className="rounded-xl border border-border bg-surface p-3">
          <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
            <Car aria-hidden="true" className="size-3.5" /> Vehicle
          </dt>
          <dd className="mt-1 text-xs text-muted-foreground">{ride.vehicleLabel}</dd>
        </div>
        <div className="rounded-xl border border-border bg-surface p-3">
          <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
            <BadgeCheck aria-hidden="true" className="size-3.5" /> Host
          </dt>
          <dd className="mt-1 text-xs text-muted-foreground">
            {ride.hostLabel} · {ride.verifiedLabel}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {ride.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border bg-surface px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider"
          >
            {t}
          </span>
        ))}
        <span className="ml-auto text-xs font-semibold text-muted-foreground">
          {ride.rideIdLabel}
        </span>
      </div>
    </article>
  );
}

export function ApiRideCardList({ rides }: { rides: RideCardModel[] }) {
  return (
    <ul className="space-y-5">
      {rides.map((r) => (
        <li key={r.id}>
          <ApiRideCard ride={r} />
        </li>
      ))}
    </ul>
  );
}
