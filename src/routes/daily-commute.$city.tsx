import { withSeo } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Breadcrumbs, Disclaimer, FaqSection, FlowChip, JsonLd, Section, SectionHeading } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { commuteCities } from "@/lib/duri-data";

export const Route = createFileRoute("/daily-commute/$city")({
  loader: ({ params }) => {
    const city = commuteCities.find((c) => c.slug === params.city);
    if (!city) throw notFound();
    return { city };
  },
  head: ({ params }) => {
    const city = commuteCities.find((c) => c.slug === params.city);
    const name = city?.name ?? "City";
    return withSeo(`/daily-commute/${params.city}`, {
      meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
        { title: `${name} Daily Commute Carpool — Office Ride Sharing | Duri` },
        {
          name: "description",
          content: `Share your ${name} office commute with verified colleagues and commuters on the same corridor. Set a weekly schedule once and let Duri match recurring trips.`,
        },
        { property: "og:title", content: `${name} daily commute carpool on Duri` },
        {
          property: "og:description",
          content: `Recurring ${name} office carpool matching for Guests and Hosts.`,
        },
      ],
      links: [{ rel: "canonical", href: `/daily-commute/${params.city}` }],
    }, { noindex: !city });
  },
  component: CityCommute,
});

function CityCommute() {
  const { city } = Route.useLoaderData();
  const faqs = [
    {
      q: `How does a ${city.name} commute carpool work on Duri?`,
      a: `Set your home and office locations in ${city.name}, your departure and return times and the days you travel. Duri matches recurring trips with commuters on the same corridor.`,
    },
    {
      q: `Which ${city.name} corridors does Duri cover?`,
      a: `Commute matching is offered where commuter demand exists, including ${city.corridors.join(", ")}. Availability depends on real commuters on your route.`,
    },
    {
      q: "Can my employer set this up for the whole office?",
      a: "Yes — the free* (Limited time only) Corporate Carpool program helps HR and workplace teams roll out verified colleague carpools.",
    },
  ];

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Daily Commute", to: "/daily-commute" }, { label: city.name }]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Duri daily commute carpool in ${city.name}`,
          serviceType: "Commute carpool matching",
          areaServed: { "@type": "City", name: city.name },
          provider: { "@type": "Organization", name: "Duri" },
        }}
      />
      <Section labelledBy="page-title">
        <FlowChip flow="commute">Daily Commute · {city.name}</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          {city.name} daily commute carpool
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Share the office commute you already make in {city.name}. Set your schedule once and travel
          with a recurring group of verified commuters on your corridor.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-semibold">Corridors with commuter demand</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {city.corridors.map((c: string) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-semibold">What you set up</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              <li>Home and office locations</li>
              <li>Departure and return times</li>
              <li>Weekly or partial-week days</li>
              <li>Preferred Hosts or Guests</li>
            </ul>
          </article>
          <article className="rounded-xl border border-rides-border bg-commute-soft p-6">
            <h2 className="font-semibold">What the app adds</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>Delay alerts and pickup reminders</li>
              <li>In-ride chat with your group</li>
              <li>Weekly schedule changes</li>
            </ul>
          </article>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="commute" size="lg">
            <Link to="/download-app">Set up my commute in the app</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/commute-calculator">Estimate my commute cost</Link>
          </Button>
        </div>

        <Disclaimer>
          Duri does not publish commuter counts or guaranteed matches for {city.name}. Matching
          depends on real commuters travelling your corridor at your times.
        </Disclaimer>
      </Section>

      <Section tone="surface" labelledBy="related">
        <SectionHeading id="related" title="Other commute cities" flow="commute" />
        <ul className="mt-6 flex flex-wrap gap-3">
          {commuteCities
            .filter((c) => c.slug !== city.slug)
            .map((c) => (
              <li key={c.slug}>
                <Link
                  to="/daily-commute/$city"
                  params={{ city: c.slug }}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm hover:bg-accent"
                >
                  {c.name}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <FaqSection faqs={faqs} title={`${city.name} commute — FAQs`} id="city-faqs" />
    </>
  );
}
