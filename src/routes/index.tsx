import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  Car,
  Leaf,
  MapPinned,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AnswerBlock,
  AppPromo,
  Disclaimer,
  FaqSection,
  FlowChip,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { RideSearchForm } from "@/components/site/RideSearchForm";
import { homeFaqs, popularRoutes, commuteCities } from "@/lib/duri-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Duri — Share the Ride. Save Money. Travel Together." },
      {
        name: "description",
        content:
          "Trusted intercity ridesharing and daily commute carpooling for Guests and Hosts. Search rides, share empty car seats and plan a recurring office commute with Duri.",
      },
      { property: "og:title", content: "Duri — Intercity Ridesharing & Daily Commute Carpool" },
      {
        property: "og:description",
        content:
          "Share empty seats in private cars. Find affordable rides on routes you already travel, or share the cost of journeys you already make.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const guestSteps = [
  "Search your route, date and seats.",
  "Compare rides, Hosts, vehicles and cost contribution.",
  "Book a seat and get your ride ID.",
  "Use the app for alerts and trip communication.",
];

const hostSteps = [
  "Publish your journey with route, date and seats.",
  "Set a per-seat cost contribution.",
  "Choose instant booking or approve each Guest.",
  "Travel together and share travel costs.",
];

function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Duri",
          alternateName: "DuriApp",
          description:
            "Duri is a green mobility platform for private-car seat sharing across intercity travel, intracity ridesharing and recurring daily commutes.",
          areaServed: "IN",
        }}
      />

      {/* HERO */}
      <section aria-labelledby="hero-title" className="border-b border-border bg-surface">
        <div className="container-duri grid gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <FlowChip flow="host">
              <Leaf aria-hidden="true" className="size-3.5" /> Green mobility · Seat sharing
            </FlowChip>
            <h1 id="hero-title" className="mt-5 text-4xl font-extrabold md:text-6xl">
              Share the Ride. Save Money. Travel Together.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Trusted intercity ridesharing and daily commute carpooling for Guests and Hosts. Share
              empty seats in private cars on routes you already travel.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="guest" size="lg">
                <Link to="/find-a-ride">
                  Find a Ride <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="host" size="lg">
                <Link to="/host">Offer a Ride</Link>
              </Button>
              <Button asChild variant="ridesOutline" size="lg">
                <Link to="/daily-commute">Plan My Daily Commute</Link>
              </Button>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Duri supports private cost sharing between co-travellers — not commercial hire.
            </p>
          </div>

          <div>
            <RideSearchForm layout="stack" />
          </div>
        </div>
      </section>

      {/* GUEST VS HOST */}
      <Section labelledBy="roles-title">
        <SectionHeading
          id="roles-title"
          eyebrow="Who is Duri for?"
          title="Two roles, one shared journey"
          description="Duri connects people who need a seat with people who already have empty ones."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-guest-border bg-guest-soft p-7">
            <FlowChip flow="guest">
              <Users aria-hidden="true" className="size-3.5" /> Guest — ride seeker
            </FlowChip>
            <h3 className="mt-4 text-2xl font-bold">Find an affordable ride</h3>
            <p className="mt-2 text-sm text-guest-foreground">
              Guests are co-travellers looking for a seat on a route they already need to travel.
            </p>
            <ol className="mt-5 space-y-3 text-sm">
              {guestSteps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-guest text-xs font-bold text-guest-foreground">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <Button asChild variant="guest" className="mt-6">
              <Link to="/find-a-ride">Start searching</Link>
            </Button>
          </article>

          <article className="rounded-2xl border border-host-border bg-host-soft p-7">
            <FlowChip flow="host">
              <Car aria-hidden="true" className="size-3.5" /> Host — ride provider
            </FlowChip>
            <h3 className="mt-4 text-2xl font-bold">Share your empty seats</h3>
            <p className="mt-2 text-sm text-foreground">
              Hosts are vehicle owners sharing seats on journeys they are already making.
            </p>
            <ol className="mt-5 space-y-3 text-sm">
              {hostSteps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-host text-xs font-bold text-host-foreground">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <Button asChild variant="host" className="mt-6">
              <Link to="/host">Offer a ride</Link>
            </Button>
          </article>
        </div>
      </Section>

      {/* TRUST */}
      <Section tone="surface" labelledBy="trust-title">
        <SectionHeading
          id="trust-title"
          eyebrow="Trust &amp; Safety"
          title="Safety capabilities built into the ride"
          description="Duri describes what the platform supports — not performance promises."
          flow="rides"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BadgeCheck,
              title: "Identity verification",
              body: "Verification is required for applicable users, including phone verification.",
            },
            {
              icon: MapPinned,
              title: "Live tracking",
              body: "Real-time tracking is available for supported trips and authorized participants.",
            },
            {
              icon: ShieldCheck,
              title: "SOS & emergency support",
              body: "SOS and emergency support are available through supported flows.",
            },
            {
              icon: Users,
              title: "Community conduct",
              body: "User conduct rules, reporting and a grievance pathway apply to all members.",
            },
          ].map((item) => (
            <article key={item.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <item.icon aria-hidden="true" className="size-6 text-rides" />
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
        <Button asChild variant="ridesOutline" className="mt-8">
          <Link to="/safety">See how Duri approaches safety</Link>
        </Button>
      </Section>

      {/* POPULAR ROUTES */}
      <Section labelledBy="routes-title">
        <SectionHeading
          id="routes-title"
          eyebrow="Popular routes"
          title="Intercity routes people share on Duri"
          description="Ride availability is dynamic. Open a route to search live rides for your date."
          flow="guest"
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {popularRoutes.map((r) => (
            <li key={r.slug}>
              <Link
                to="/rideshare/$route"
                params={{ route: r.slug }}
                className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium shadow-card transition-colors hover:bg-accent"
              >
                <span>
                  {r.from} <span className="text-muted-foreground">→</span> {r.to}
                </span>
                <ArrowRight aria-hidden="true" className="size-4 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* DAILY COMMUTE */}
      <Section tone="surface" labelledBy="commute-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              id="commute-title"
              eyebrow="Daily Commute"
              title="Your Daily Commute, Shared &amp; Stress-Free."
              description="Set your schedule once. Duri can match recurring trips with commuters on your route."
              flow="commute"
            />
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Home and office locations with departure and return times",
                "Weekly or partial-week schedules",
                "Preferred Hosts and Guests you already travel with",
                "Delay alerts, rescheduling and in-ride chat in the app",
                "Fuel and toll cost contribution between commuters",
              ].map((l) => (
                <li key={l} className="flex gap-3">
                  <CalendarClock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-commute" />
                  {l}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="commute">
                <Link to="/daily-commute">Plan my commute</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/commute-calculator">
                  <Wallet aria-hidden="true" /> Commute calculator
                </Link>
              </Button>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {commuteCities.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/daily-commute/$city"
                  params={{ city: c.slug }}
                  className="block rounded-xl border border-rides-border bg-card p-5 shadow-card transition-colors hover:bg-commute-soft"
                >
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {c.corridors.slice(0, 3).join(" · ")}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* WHY DURI + direct answers */}
      <Section labelledBy="why-title">
        <SectionHeading
          id="why-title"
          eyebrow="Why Duri"
          title="Straight answers about how Duri works"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnswerBlock question="What is Duri?">
            Duri is a private-car seat-sharing platform for intercity travel, intracity ridesharing
            and recurring daily commutes.
          </AnswerBlock>
          <AnswerBlock question="How do I find a ride on Duri?">
            Enter pickup, drop, date and seats on Find a Ride, then compare available rides and book
            a seat.
          </AnswerBlock>
          <AnswerBlock question="How do I host a ride?">
            Publish the journey you are already making, set seats and a per-seat cost contribution,
            then accept Guests instantly or by approval.
          </AnswerBlock>
          <AnswerBlock question="Can I use Duri without the app?">
            Yes — searching, ride details and web-supported bookings work in the browser. The app
            adds alerts, live trip communication and Host tools.
          </AnswerBlock>
          <AnswerBlock question="Is Duri cheaper than travelling alone?">
            Guests contribute to travel costs instead of paying for a whole vehicle, and Hosts share
            the cost of a trip they were already making. Actual amounts vary by route.
          </AnswerBlock>
          <AnswerBlock question="Does Duri support corporate commuting?">
            Yes. The Corporate Carpool program helps employers set up verified colleague carpools.
          </AnswerBlock>
        </div>
        <Disclaimer>
          Savings and cost figures shown anywhere on Duri are illustrative estimates. Actual results
          vary by route distance, fuel price, vehicle mileage, tolls, occupancy and other factors.
        </Disclaimer>
      </Section>

      {/* CORPORATE */}
      <Section tone="surface" labelledBy="corp-title">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-8 md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <FlowChip flow="host">
              <Building2 aria-hidden="true" className="size-3.5" /> Corporate Carpool
            </FlowChip>
            <h2 id="corp-title" className="mt-4 text-3xl font-bold">
              Free Corporate Carpool Program
            </h2>
            <p className="mt-3 text-muted-foreground">
              Built for HR, workplace experience, sustainability and facilities teams: verified
              colleague carpools, live tracking for supported trips, and less parking pressure.
            </p>
          </div>
          <Button asChild variant="host" size="lg">
            <Link to="/corporate-carpool">Bring Duri to Your Office</Link>
          </Button>
        </div>
      </Section>

      <AppPromo />
      <FaqSection faqs={homeFaqs} />

      <Section labelledBy="final-cta">
        <div className="rounded-2xl border border-border bg-primary p-10 text-center text-primary-foreground md:p-14">
          <h2 id="final-cta" className="text-3xl font-bold md:text-4xl">
            Ready to share your next journey?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm opacity-80">
            Find a seat as a Guest, or share yours as a Host. Fewer cars, shared costs, better
            cities.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild variant="guest" size="lg">
              <Link to="/find-a-ride">Find a Ride</Link>
            </Button>
            <Button asChild variant="host" size="lg">
              <Link to="/host">Offer a Ride</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
