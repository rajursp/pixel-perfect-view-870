import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs, Disclaimer, FlowChip, Section, SectionHeading } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/news")({
  head: () => withSeo("/news", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "News — Carpooling and Community Mobility | Duri" },
      {
        name: "description",
        content:
          "Press coverage on carpooling and commuting in Hyderabad's IT corridor, and what it means for shared mobility with Duri.",
      },
      { property: "og:title", content: "Duri News" },
      {
        property: "og:description",
        content: "Carpooling and community mobility in the news.",
      },
    ],
    links: [{ rel: "canonical", href: "/news" }],
  }),
  component: NewsPage,
});

const coverage: { source: string; headline: string; summary: string; href: string }[] = [
  {
    source: "The Hindu",
    headline: "Only 2% commuters in Cyberabad’s IT hub take public transport",
    summary:
      "82% of commuters in the IT hub travel by personal vehicle, and Cyberabad Police are asking corporates to promote carpooling.",
    href: "https://www.thehindu.com/news/cities/Hyderabad/it-hubs-see-82-commute-by-personal-vehicles-just-2-use-public-transport/article71686991.ece",
  },
  {
    source: "Telangana Today",
    headline: "Cyberabad Police urge carpooling in the IT corridor",
    summary:
      "About 65% of JNTU–IKEA corridor commuters arrive within the same 60–90 minute window, concentrating traffic at peak time.",
    href: "https://telanganatoday.com/jntu-ikea-traffic-piles-up-within-90-minutes",
  },
  {
    source: "The Hans India",
    headline: "Cyberabad CP urges public transport and carpooling",
    summary: "The Commissioner’s appeal to citizens: “Hi Bolo, Dil Kholo, No Solo, Saath Chalo!”",
    href: "https://www.thehansindia.com/news/cities/hyderabad/cyberabad-cp-urges-citizens-to-use-public-transport-and-carpooling-1144844",
  },
];

function NewsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "News" }]} />
      <Section labelledBy="page-title">
        <FlowChip flow="neutral">News</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          Carpooling in the news
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          What the press is reporting about commuting and carpooling in the cities Duri serves.
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {coverage.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card hover:bg-accent"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-guest">
                  {c.source}
                </span>
                <h2 className="mt-3 text-lg font-semibold">{c.headline}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{c.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium">
                  Read the article <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Disclaimer>
          Articles belong to their publishers and open on their sites. Duri is an independent
          platform and is not affiliated with or endorsed by Cyberabad Police or the Society for
          Cyberabad Security Council.
        </Disclaimer>
      </Section>

      <Section tone="surface" labelledBy="act-title">
        <SectionHeading
          id="act-title"
          title="What this means for your company"
          description="Duri's free* (Limited time only) Corporate Carpool program helps employers launch carpooling among their own colleagues."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="guest">
            <Link to="/corporate-carpool">Explore Corporate Carpool</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/daily-commute">See Daily Commute</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
