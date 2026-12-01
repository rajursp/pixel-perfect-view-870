import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Zap, PiggyBank } from "lucide-react";
import {
  Breadcrumbs,
  Disclaimer,
  FlowChip,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { RideSearchModes } from "@/components/site/RideSearchModes";
import { AppWalkthrough } from "@/components/site/AppWalkthrough";
import { GreenMobilityAside } from "@/components/site/GreenMobilityAside";
import { SuggestedRoutes } from "@/components/site/SuggestedRoutes";
import faqHelpIllustration from "@/assets/faq-help-illustration.jpg";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { intercityRoutes, commuteRoutes } from "@/lib/duri-data";
import { topFindRideFaqs } from "@/lib/find-ride-faqs";

type FindSearch = {
  from?: string | undefined;
  to?: string | undefined;
  date?: string | undefined;
  seats?: string | undefined;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : undefined);

export const Route = createFileRoute("/find-a-ride")({
  validateSearch: (search: Record<string, unknown>): FindSearch => ({
    from: str(search["from"], 60),
    to: str(search["to"], 60),
    date: str(search["date"], 20),
    seats: str(search["seats"], 2),
  }),
  head: () => ({
    meta: [
      { title: "Find a Community Ride & Share to Save | Duri" },
      {
        name: "description",
        content:
          "Find trusted community rides and unlock empty seats already travelling your route. Compare Hosts, vehicles and shared costs with Duri.",
      },
      { property: "og:title", content: "Find a Community Ride on Duri" },
      {
        property: "og:description",
        content:
          "Join trusted rides already moving on your route. Unlock an empty seat and share to save.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/find-a-ride" }],
  }),
  component: FindARide,
});

function FindARide() {
  const search = Route.useSearch();
  return (
    <>
      <Breadcrumbs items={[{ label: "Find a Ride" }]} />
      <Section labelledBy="page-title" className="max-md:pt-8! max-md:pb-12!">
        <div className="max-w-2xl">
          <h1 id="page-title" className="text-4xl font-extrabold tracking-tight md:text-5xl">
            Find a Ride
          </h1>
          <p className="mt-3 text-base text-muted-foreground md:mt-4 md:text-lg">
            Connect with your trusted community mobility network. Unlock an empty seat on a journey
            already moving, then share to save.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 md:mt-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-stretch">
          <RideSearchModes
            id="search"
            {...(search.from ? { defaultPickup: search.from } : {})}
            {...(search.to ? { defaultDrop: search.to } : {})}
            {...(search.date ? { defaultDate: search.date } : {})}
            {...(search.seats ? { defaultSeats: search.seats } : {})}
          />
          <GreenMobilityAside className="hidden lg:flex" />
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-3 md:gap-5">
          {[
            {
              icon: ShieldCheck,
              title: "Trust & Safety",
              body: "Verification is required for applicable users, and tracking is available for supported trips.",
            },
            {
              icon: Zap,
              title: "Quick booking",
              body: "Instant-book rides confirm immediately. Others are confirmed by Host approval.",
            },
            {
              icon: PiggyBank,
              title: "Share to save",
              body: "Join unused capacity and share the travel cost instead of moving another vehicle.",
            },
          ].map((c) => (
            <article
              key={c.title}
              className="flex gap-4 rounded-xl border border-guest-border bg-guest-soft p-4 md:block md:p-6"
            >
              <c.icon aria-hidden="true" className="size-6 shrink-0" />
              <div className="min-w-0">
                <h2 className="font-semibold md:mt-3">{c.title}</h2>
                <p className="mt-1 text-sm text-guest-foreground md:mt-2">{c.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="surface" labelledBy="other-ways">
        <SectionHeading
          id="other-ways"
          eyebrow="Ride matching"
          title="Trusted matches for the way you travel."
          flow="guest"
        />

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="h-full md:rounded-3xl md:border md:border-border md:bg-card md:p-8 md:shadow-card">
              <span className="hidden md:inline">
                <FlowChip flow="guest">Ride matching</FlowChip>
              </span>
              <h3 className="text-2xl md:mt-4 font-extrabold tracking-tight md:text-3xl">
                Matched by companion &amp; ride preferences
              </h3>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Duri reads what matters to you — who you travel with and how you like to travel —
                and ranks every ride around it.
              </p>
              <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { t: "Exact match", d: "Same route, same date, seats available." },
                  { t: "Suggested rides", d: "Close timings or nearby pickup points." },
                  { t: "En-route rides", d: "Hosts passing through your corridor." },
                ].map((o) => (
                  <div
                    key={o.t}
                    className="rounded-xl border border-guest-border bg-guest-soft p-4 transition-transform duration-500 hover:-translate-y-1"
                  >
                    <dt className="text-sm font-bold">{o.t}</dt>
                    <dd className="mt-1 text-xs text-guest-foreground">{o.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-foreground p-6 text-background shadow-raised md:p-8">
              <div>
                <span className="font-display text-xs font-bold tracking-[0.24em] opacity-70">
                  NO MATCH YET?
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">
                  Save your route. Let the community answer.
                </h3>
                <p className="mt-3 text-sm opacity-80">
                  Can't find a ride yet? Save your travel details. Duri alerts Hosts already moving
                  through that corridor and notifies you when trusted capacity becomes available.
                </p>
              </div>
              <Button asChild variant="secondary" className="mt-8 w-fit">
                <Link to="/rides">Browse available rides</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <Disclaimer>
          Ride availability shown in this preview is illustrative demonstration data and does not
          represent real rides, Hosts or bookings.
        </Disclaimer>
      </Section>

      <AppWalkthrough />

      <Section tone="surface" labelledBy="routes-title" className="border-t border-border">
        <SectionHeading
          id="routes-title"
          eyebrow="Your routes"
          title="Ridesharing & Daily Commute routes, picked for you"
          flow="guest"
        />
        <SuggestedRoutes intercity={intercityRoutes} commute={commuteRoutes} />
      </Section>

      <Section labelledBy="find-faqs-title" id="find-faqs" className="border-t border-border">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHeading
              id="find-faqs-title"
              eyebrow="Help centre"
              title="Questions? We've got answers"
            />
            <Accordion type="single" collapsible className="mt-8">
              {topFindRideFaqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Button asChild variant="guest" className="mt-8">
              <Link to="/find-a-ride-faqs">View all Find a Ride FAQs</Link>
            </Button>
          </div>
          <Reveal delay={120}>
            <div className="mx-auto w-full max-w-md md:rounded-3xl md:border md:border-border md:bg-card md:p-4 md:shadow-card">
              <img
                src={faqHelpIllustration}
                alt="Help and FAQs illustration showing a phone with questions, chat bubbles, a shield and a location pin"
                width={1024}
                height={1024}
                loading="lazy"
                className="rounded-2xl"
              />
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              From searching and booking to safety, cancellations and commute rides — everything you
              need to know is answered on the dedicated FAQs page.
            </p>
          </Reveal>
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: topFindRideFaqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      </Section>
    </>
  );
}
