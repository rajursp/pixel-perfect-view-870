import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Zap, PiggyBank } from "lucide-react";
import {
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  FlowChip,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { RideSearchForm } from "@/components/site/RideSearchForm";
import { AppWalkthrough, PhoneScreen, findRideSteps } from "@/components/site/AppWalkthrough";
import { Button } from "@/components/ui/button";
import { popularRoutes } from "@/lib/duri-data";
import sketch from "@/assets/sketch-journey.webp.asset.json";


export const Route = createFileRoute("/find-a-ride")({
  head: () => ({
    meta: [
      { title: "Find a Ride — Intercity Carpool & Shared Rides | Duri" },
      {
        name: "description",
        content:
          "Search verified shared rides by pickup, drop, date and seats. Compare Hosts, vehicles and per-seat cost contribution, then book your seat on Duri.",
      },
      { property: "og:title", content: "Find a Ride on Duri" },
      {
        property: "og:description",
        content: "Search intercity and city rides by route, date and seats. Book a seat on the web.",
      },
    ],
    links: [{ rel: "canonical", href: "/find-a-ride" }],
  }),
  component: FindARide,
});

const faqs = [
  {
    q: "Do I need the Duri app to find a ride?",
    a: "No. Searching rides, opening ride details and completing a web-supported booking all work in the browser. The app adds push notifications and live trip communication.",
  },
  {
    q: "What does the fare on a ride mean?",
    a: "It is a per-seat cost contribution towards the Host's travel costs, such as fuel and tolls. Duri supports private cost sharing, not commercial hire.",
  },
  {
    q: "What if there is no ride on my route?",
    a: "Create a ride request with your route, date, time window and seats so Hosts travelling that corridor can see the demand.",
  },
];

function FindARide() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Find a Ride" }]} />
      <Section labelledBy="page-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="text-sm font-semibold text-guest-foreground">Guest flow</span>
            <h1 id="page-title" className="mt-2 max-w-3xl text-4xl font-extrabold md:text-5xl">
              Find a ride on the route you already travel
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Tell us where you're going and when. Duri shows shared seats in private cars from Hosts
              making the same journey.
            </p>
          </div>
          <img
            src={sketch.url}
            alt="Sketch of a shared journey between two pickup points"
            width={1400}
            height={700}
            className="w-full opacity-80 mix-blend-multiply dark:opacity-60"
          />
        </div>
        <div className="mt-8">
          <RideSearchForm />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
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
              title: "Save together",
              body: "Guests contribute to travel costs rather than paying for an entire vehicle.",
            },
          ].map((c) => (
            <article key={c.title} className="rounded-xl border border-guest-border bg-guest-soft p-6">
              <c.icon aria-hidden="true" className="size-6" />
              <h2 className="mt-3 font-semibold">{c.title}</h2>
              <p className="mt-2 text-sm text-guest-foreground">{c.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <AppWalkthrough />

      <Section tone="surface" labelledBy="other-ways">
        <SectionHeading
          id="other-ways"
          eyebrow="Ways to search"
          title="Four ways to search. One perfect match."
          flow="guest"
        />
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Start however you like — Duri matches you on companion and ride preferences, then shows
          exact matches, suggested rides and en-route options.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              t: "Easy Mode",
              d: "Set pickup, drop, travel date and seats. The classic search, built for speed.",
            },
            {
              n: "02",
              t: "AI Mode",
              d: "Describe your trip in plain language and Duri AI builds the search around you.",
            },
            {
              n: "03",
              t: "I know my Rider",
              d: "Enter a Host's phone number to see the upcoming rides they have published.",
            },
            {
              n: "04",
              t: "I have a Ride ID",
              d: "Got a ride ID from a Host or a confirmation? Open that exact ride instantly.",
            },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 90}>
              <article className="group h-full rounded-2xl border border-guest-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-raised">
                <span className="font-display text-xs font-bold tracking-[0.24em] text-muted-foreground">
                  {c.n}
                </span>
                <h3 className="mt-3 text-xl font-extrabold tracking-tight">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="h-full rounded-3xl border border-border bg-card p-8 shadow-card">
              <FlowChip flow="guest">Ride matching</FlowChip>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">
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
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-foreground p-8 text-background shadow-raised">
              <div>
                <span className="font-display text-xs font-bold tracking-[0.24em] opacity-70">
                  NO MATCH YET?
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">
                  Save the ride. Let Duri find it.
                </h3>
                <p className="mt-3 text-sm opacity-80">
                  Can't find a ride? Just save your travel details. Duri notifies Hosts travelling
                  that corridor — and the moment one matches, you get notified on WhatsApp and SMS.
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


      <Section labelledBy="routes-title">
        <SectionHeading id="routes-title" title="Popular Duri routes" flow="guest" />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {popularRoutes.map((r) => (
            <li key={r.slug}>
              <Link
                to="/rideshare/$route"
                params={{ route: r.slug }}
                className="block rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium shadow-card hover:bg-accent"
              >
                {r.from} → {r.to} carpool
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FaqSection faqs={faqs} title="Finding a ride — FAQs" id="find-faqs" />
    </>
  );
}
