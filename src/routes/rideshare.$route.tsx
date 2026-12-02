import { withSeo } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  FlowChip,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { RideCard } from "@/components/site/RideCard";
import { Button } from "@/components/ui/button";
import { mockRides, popularRoutes } from "@/lib/duri-data";

export const Route = createFileRoute("/rideshare/$route")({
  loader: ({ params }) => {
    const route = popularRoutes.find((r) => r.slug === params.route);
    if (!route) throw notFound();
    return { route };
  },
  head: ({ params }) => {
    const route = popularRoutes.find((r) => r.slug === params.route);
    const label = route ? `${route.from} to ${route.to}` : "Route";
    return withSeo(`/rideshare/${params.route}`, {
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title: `${label} Carpool & Ridesharing | Duri` },
        {
          name: "description",
          content: `Share a Ride between ${label}. Compare Duri rides, verified Hosts and per-seat cost contribution, or share your own in the app.`,
        },
        { property: "og:title", content: `${label} carpool on Duri` },
        {
          property: "og:description",
          content: `Find or Share a Ride on the ${label} route with Duri.`,
        },
      ],
      links: [{ rel: "canonical", href: `/rideshare/${params.route}` }],
    }, { noindex: !route });
  },
  component: RoutePage,
});

function RoutePage() {
  const { route } = Route.useLoaderData();
  const label = `${route.from} to ${route.to}`;
  const today = new Date().toISOString().slice(0, 10);
  const rides = mockRides.filter((r) => r.from === route.from && r.to === route.to);

  const faqs = [
    {
      q: `How do I find a carpool from ${route.from} to ${route.to}?`,
      a: `Search this route with your date and seat count on Duri. Available rides show the Host, vehicle, seats and per-seat cost contribution so you can compare before booking.`,
    },
    {
      q: `Can I Share a Ride from ${route.from} to ${route.to}?`,
      a: `Yes. If you are already driving this route, complete one-time Host verification in the Duri app. Then select your route, date, time and seats to Share a Ride.`,
    },
    {
      q: "Is a Duri ride on this route a taxi?",
      a: "No. Duri supports private cost sharing between co-travellers rather than commercial hire.",
    },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Find a Ride", to: "/find-a-ride" },
          { label: `${route.from} → ${route.to}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${label} ridesharing on Duri`,
          serviceType: "Intercity carpool seat sharing",
          provider: { "@type": "Organization", name: "Duri" },
          areaServed: [
            { "@type": "City", name: route.from },
            { "@type": "City", name: route.to },
          ],
        }}
      />

      <Section labelledBy="page-title">
        <FlowChip flow="guest">Route</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          {route.from} to {route.to} carpool &amp; ridesharing
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Travelling between {route.from} and {route.to}? Join a Host who is already making the
          trip, or Share a Ride on the same corridor.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-semibold">Route overview</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A frequently shared corridor on Duri, used for both one-off intercity trips and
              regular travel between {route.from} and {route.to}.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Distance, highway and typical timing are shown only where Duri has sourced data for
              this route.
            </p>
          </article>
          <article className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-semibold">Pickup &amp; drop</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Pickup and drop points are set by each Host. Enroute stops appear on the ride details
              page when the Host enables them.
            </p>
          </article>
          <article className="rounded-xl border border-rides-border bg-rides-soft p-6">
            <h2 className="font-semibold">Safety on this route</h2>
            <p className="mt-2 text-sm">
              Verification is required for applicable users, live tracking is available for
              supported trips, and in-route emergency calling to nearby police and hospitals is
              available through supported flows in the app.
            </p>
            <Link to="/safety" className="mt-3 inline-block text-sm font-medium underline">
              How Duri handles safety
            </Link>
          </article>
        </div>
      </Section>

      <Section tone="surface" labelledBy="rides-title">
        <SectionHeading
          id="rides-title"
          title={`Search results — ${label}`}
          description={`Showing rides for ${label} on ${today}, 1 seat. Edit the search to change date, seats or pickup.`}
          flow="guest"
        />
        {rides.length > 0 ? (
          <ul className="mt-8 space-y-5">
            {rides.map((r) => (
              <li key={r.id}>
                <RideCard ride={r} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-xl border border-border bg-card p-8">
            <h3 className="text-lg font-semibold">No rides are listed for this route right now</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Duri never manufactures availability. Search your specific date, or post a ride
              request so Hosts travelling this corridor can see your travel need.
            </p>
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="guest" size="lg">
            <Link
              to="/find-a-ride"
              search={{ from: route.from, to: route.to, date: today, seats: "1" }}
              hash="search"
            >
              Edit search
            </Link>
          </Button>
          <Button asChild variant="host" size="lg">
            <Link to="/host">Share a Ride on this route</Link>
          </Button>
        </div>
        <Disclaimer>
          Integration boundary: rides shown here are illustrative demonstration data, not live
          availability.
        </Disclaimer>
      </Section>

      <Section labelledBy="related-routes">
        <SectionHeading id="related-routes" title="Related routes" flow="guest" />
        <ul className="mt-6 flex flex-wrap gap-3">
          {popularRoutes
            .filter((r) => r.slug !== route.slug)
            .slice(0, 8)
            .map((r) => (
              <li key={r.slug}>
                <Link
                  to="/rideshare/$route"
                  params={{ route: r.slug }}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm hover:bg-accent"
                >
                  {r.from} → {r.to}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <FaqSection faqs={faqs} title={`${label} — FAQs`} id="route-faqs" />
    </>
  );
}
