import { Link } from "@tanstack/react-router";
import { ArrowRight, CarFront, History, Route as RouteIcon } from "lucide-react";
import type { PopularRoute } from "@/lib/duri-data";

/** Small decorative route-line graphic: origin → destination with a dotted path. */
function RouteGraphic({ variant }: { variant: "intercity" | "commute" }) {
  const isIntercity = variant === "intercity";
  return (
    <svg
      viewBox="0 0 220 72"
      role="img"
      aria-label={isIntercity ? "Intercity route illustration" : "Daily commute route illustration"}
      className="h-16 w-full"
    >
      <path
        d={isIntercity ? "M14 52 C 70 10, 150 64, 206 20" : "M14 30 C 60 58, 160 6, 206 42"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 6"
        strokeLinecap="round"
        className={isIntercity ? "text-guest/70" : "text-commute/70"}
      />
      <circle cx="14" cy={isIntercity ? 52 : 30} r="6" className="fill-guest" />
      <circle cx="206" cy={isIntercity ? 20 : 42} r="6" className="fill-foreground" />
      {isIntercity ? (
        <path d="M108 26l8 6-8 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-muted-foreground" />
      ) : (
        <g className="text-muted-foreground" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
          <rect x="100" y="26" width="20" height="12" rx="4" />
          <circle cx="105" cy="42" r="2.5" />
          <circle cx="115" cy="42" r="2.5" />
        </g>
      )}
    </svg>
  );
}

function RouteColumn({
  variant,
  title,
  subtitle,
  routes,
  linkSuffix,
}: {
  variant: "intercity" | "commute";
  title: string;
  subtitle: string;
  routes: PopularRoute[];
  linkSuffix: string;
}) {
  const iconCls = variant === "intercity" ? "text-guest" : "text-commute";
  const chipCls =
    variant === "intercity"
      ? "border-guest-border hover:bg-guest-soft"
      : "border-border hover:bg-commute-soft";
  const Icon = variant === "intercity" ? RouteIcon : CarFront;

  return (
    <div className="flex h-full flex-col md:rounded-3xl md:border md:border-border md:bg-card md:p-8 md:shadow-card">
      <RouteGraphic variant={variant} />
      <div className="mt-5 flex items-center gap-2.5">
        <span className={`grid size-9 place-items-center rounded-xl bg-surface ${iconCls}`}>
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold tracking-tight">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      {routes.length === 0 ? (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
          <History aria-hidden="true" className="size-8 text-muted-foreground" />
          <p className="mt-3 text-sm font-semibold">No suggested routes yet</p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground">
            As you search and book rides, your regular routes will appear here for one-tap access.
          </p>
          <Link
            to="/find-a-ride"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-guest hover:underline"
          >
            Search your first ride <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid flex-1 content-start gap-2">
          {routes.map((r) => (
            <li key={r.slug}>
              <Link
                to="/rideshare/$route"
                params={{ route: r.slug }}
                className={`block rounded-xl border bg-card px-4 py-3 text-sm font-medium shadow-card transition-all duration-300 hover:-translate-y-0.5 ${chipCls}`}
              >
                {r.from} → {r.to} {linkSuffix}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SuggestedRoutes({
  intercity,
  commute,
}: {
  intercity: PopularRoute[];
  commute: PopularRoute[];
}) {
  return (
    <div>
      <p className="mx-auto mt-3 flex max-w-xl items-start gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-xs text-muted-foreground">
        <History aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-guest" />
        <span>
          These routes are suggested from your profile — your previous rides, searches, saved
          locations and travel history. New to Duri? Routes appear here as you ride.
        </span>
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <RouteColumn
          variant="intercity"
          title="Ridesharing Rides"
          subtitle="Intercity seat sharing on popular corridors"
          routes={intercity}
          linkSuffix="carpool"
        />
        <RouteColumn
          variant="commute"
          title="Daily Commute Rides"
          subtitle="Recurring home ↔ office carpool routes"
          routes={commute}
          linkSuffix="commute"
        />
      </div>
    </div>
  );
}
