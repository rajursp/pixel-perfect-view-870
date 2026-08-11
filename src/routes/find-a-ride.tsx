import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Zap, PiggyBank } from "lucide-react";
import {
  AnswerBlock,
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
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
          eyebrow="Other ways to search"
          title="Search by ride ID, Host or future travel need"
          flow="guest"
        />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            {
              q: "Search by Ride ID",
              a: "Have a ride ID from a Host or a booking confirmation? Enter it to open that ride directly.",
              shot: findRideSteps[3],
            },
            {
              q: "Search by Host",
              a: "Look up rides published by a Host you have travelled with before, using their phone number.",
              shot: findRideSteps[2],
            },
            {
              q: "Let Duri AI do it",
              a: "Describe your trip in plain language and Duri AI builds the search around your location.",
              shot: findRideSteps[1],
            },
          ].map((c, i) => (
            <div key={c.q} className="text-center">
              <PhoneScreen src={c.shot.src} alt={`Duri app — ${c.shot.title}`} className="max-w-[220px]" />
              <h3 className="mt-6 text-lg font-bold">{c.q}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.a}</p>
              <span className="sr-only">Option {i + 1}</span>
            </div>
          ))}
        </div>

        <Button asChild variant="guest" className="mt-8">
          <Link to="/rides">Browse available rides</Link>
        </Button>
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
