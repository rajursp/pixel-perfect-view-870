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
  ImageBand,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { RideSearchForm } from "@/components/site/RideSearchForm";
import { homeFaqs, popularRoutes, commuteCities } from "@/lib/duri-data";
import heroHighway from "@/assets/andhra-highway.webp.asset.json";
import cityNight from "@/assets/hyderabad-roads.webp.asset.json";
import commuteDuo from "@/assets/hyderabad-professionals.webp.asset.json";
import safetyWheel from "@/assets/hyderabad-safe-drive.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Duri — The Community Mobility Network | Share to Save" },
      {
        name: "description",
        content:
          "Unlock unused transportation capacity with Duri. Join trusted community rides for intercity travel and daily commutes. Share a Ride to save together.",
      },
      { property: "og:title", content: "Duri — The Community Mobility Network" },
      {
        property: "og:description",
        content:
          "Community mobility built on trust. Unlock empty seats on journeys already moving and share to save.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
  "Complete one-time identity, vehicle and licence verification in the app.",
  "Share a Ride in the app with from/to, date, time and seats.",
  "Choose instant booking or approve each Guest.",
  "Travel together and share travel costs.",
];

const trustItems = [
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
    title: "In-Route Emergency Calling",
    body: "Call nearby police and hospitals during supported trips in the Duri app.",
  },
  {
    icon: Users,
    title: "Community conduct",
    body: "User conduct rules, reporting and a grievance pathway apply to all members.",
  },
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
            "Duri is the community mobility network that unlocks unused transportation capacity through trusted intercity ridesharing, intracity travel and recurring daily commutes.",
          areaServed: "IN",
        }}
      />

      {/* HERO — cinematic contrast stage */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-footer">
        <img
          src={heroHighway.url}
          alt="An Andhra Pradesh highway beside green hills, paddy fields and palm trees"
          width={1792}
          height={1008}
          className="absolute inset-0 size-full object-cover slow-zoom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-footer/65 via-footer/25 to-footer/5"
        />
        <div className="container-duri relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-host/40 bg-host/15 px-3 py-1 text-xs font-semibold text-footer-foreground backdrop-blur-sm">
              <Leaf aria-hidden="true" className="size-3.5" /> Community mobility · Built on trust
            </span>
            <h1
              id="hero-title"
              className="mt-6 text-5xl font-extrabold tracking-tight text-footer-foreground md:text-7xl"
            >
              Unlock Every Seat.
              <br />
              Share to Save.
              <br />
              <span className="text-host">Move Together.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-footer-foreground md:text-xl">
              Duri is the community mobility network that unlocks unused transportation capacity.
              Join trusted co-travellers on routes already moving.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="guest" size="lg" className="hover-lift">
                <Link to="/find-a-ride">
                  Join a Ride <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="host" size="lg" className="hover-lift">
                <Link to="/host">Share a Ride</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="border border-footer-border text-footer-foreground hover:bg-footer-foreground/10 hover:text-footer-foreground"
              >
                <Link to="/daily-commute">Plan My Daily Commute</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-footer-foreground">
              Share to save through private cost sharing between trusted co-travellers — not
              commercial hire.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <RideSearchForm layout="stack" />
          </Reveal>
        </div>
      </section>

      {/* GUEST VS HOST */}
      <Section labelledBy="roles-title">
        <Reveal>
          <SectionHeading
            id="roles-title"
            eyebrow="Who is Duri for?"
            title="One trusted network, every seat put to work"
            description="Guests find mobility already available. Hosts unlock unused capacity in journeys they already make."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal
            as="article"
            delay={80}
            className="hover-lift rounded-3xl border border-guest-border bg-guest-soft p-8"
          >
            <FlowChip flow="guest">
              <Users aria-hidden="true" className="size-3.5" /> Guest — ride seeker
            </FlowChip>
            <h3 className="mt-5 text-3xl font-bold">Join a ride. Share to save.</h3>
            <p className="mt-2 text-guest-foreground">
              Guests are co-travellers looking for a seat on a route they already need to travel.
            </p>
            <ol className="mt-6 space-y-3 text-sm">
              {guestSteps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-guest text-xs font-bold text-guest-foreground">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <Button asChild variant="guest" className="mt-7">
              <Link to="/find-a-ride">Start searching</Link>
            </Button>
          </Reveal>

          <Reveal
            as="article"
            delay={180}
            className="hover-lift rounded-3xl border border-host-border bg-host-soft p-8"
          >
            <FlowChip flow="host">
              <Car aria-hidden="true" className="size-3.5" /> Host — ride provider
            </FlowChip>
            <h3 className="mt-5 text-3xl font-bold">Share a Ride. Share to save.</h3>
            <p className="mt-2 text-foreground">
              Hosts are vehicle owners sharing rides on journeys they are already making.
            </p>
            <ol className="mt-6 space-y-3 text-sm">
              {hostSteps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-host text-xs font-bold text-host-foreground">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <Button asChild variant="host" className="mt-7">
              <Link to="/host">Share a Ride</Link>
            </Button>
          </Reveal>
        </div>
      </Section>

      {/* CONTRAST BAND — green mobility statement */}
      <ImageBand
        image={cityNight.url}
        alt="Hyderabad's Durgam Cheruvu bridge and HITEC City skyline at blue hour"
        labelledBy="impact-title"
      >
        <Reveal>
          <FlowChip flow="host">
            <Leaf aria-hidden="true" className="size-3.5" /> Fewer cars, same journeys
          </FlowChip>
          <h2
            id="impact-title"
            className="mt-6 text-4xl font-extrabold tracking-tight text-footer-foreground md:text-6xl"
          >
            Every empty seat is capacity the community can use.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-footer-foreground">
            Duri connects trusted people with cars already travelling — unlocking unused capacity,
            sharing costs and making every journey more useful.
          </p>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {[
              { k: "Shared costs", v: "Fuel & tolls split between co-travellers" },
              { k: "Verified people", v: "Identity checks on applicable users" },
              { k: "Live trips", v: "Tracking and in-app trip communication" },
            ].map((s, i) => (
              <Reveal
                key={s.k}
                delay={100 + i * 100}
                className="glass-panel-dark rounded-2xl p-5 text-left"
              >
                <p className="text-sm font-bold text-footer-foreground">{s.k}</p>
                <p className="mt-1 text-sm text-footer-muted">{s.v}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </ImageBand>

      {/* TRUST — bento grid */}
      <Section tone="surface" labelledBy="trust-title">
        <Reveal>
          <SectionHeading
            id="trust-title"
            eyebrow="Trust &amp; Safety"
            title="Community mobility built on trust"
            description="Duri describes what the platform supports — not performance promises."
            flow="rides"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          <Reveal className="relative isolate overflow-hidden rounded-3xl bg-footer lg:row-span-2">
            <img
              src={safetyWheel.url}
              alt="An office commuter driving along a tree-lined Hyderabad tech-district road"
              loading="lazy"
              width={1472}
              height={1104}
              className="absolute inset-0 size-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-footer/80 via-footer/15 to-transparent"
            />
            <div className="relative flex h-full min-h-[22rem] flex-col justify-end p-8">
              <ShieldCheck aria-hidden="true" className="size-7 text-host" />
              <h3 className="mt-4 text-2xl font-bold text-footer-foreground">
                Designed around trust, not chance
              </h3>
              <p className="mt-2 text-sm text-footer-foreground">
                Verification, tracking, in-route emergency calling and community conduct rules work together on
                supported trips.
              </p>
              <Button
                asChild
                variant="ghost"
                className="mt-6 w-fit border border-footer-border text-footer-foreground hover:bg-footer-foreground/10 hover:text-footer-foreground"
              >
                <Link to="/safety">See how Duri approaches safety</Link>
              </Button>
            </div>
          </Reveal>

          {trustItems.map((item, i) => (
            <Reveal
              key={item.title}
              as="article"
              delay={80 + i * 90}
              className="hover-lift rounded-3xl border border-border bg-card p-7 shadow-card"
            >
              <item.icon aria-hidden="true" className="size-6 text-rides" />
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* POPULAR ROUTES */}
      <Section labelledBy="routes-title">
        <Reveal>
          <SectionHeading
            id="routes-title"
            eyebrow="Popular routes"
            title="Intercity routes people share on Duri"
            description="Ride availability is dynamic. Open a route to search live rides for your date."
            flow="guest"
          />
        </Reveal>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {popularRoutes.map((r, i) => (
            <Reveal key={r.slug} as="li" delay={Math.min(i * 60, 360)}>
              <Link
                to="/rideshare/$route"
                params={{ route: r.slug }}
                className="group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-5 text-sm font-semibold shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-guest-border hover:bg-guest-soft"
              >
                <span>
                  {r.from} <span className="text-muted-foreground">→</span> {r.to}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* DAILY COMMUTE */}
      <Section tone="surface" labelledBy="commute-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              id="commute-title"
              eyebrow="Daily Commute"
              title="Your Daily Commute, Shared &amp; Stress-Free."
              description="Set your schedule once. Duri can match recurring trips with commuters on your route."
              flow="commute"
            />
            <ul className="mt-7 space-y-3 text-sm">
              {[
                "Home and office locations with departure and return times",
                "Weekly or partial-week schedules",
                "Preferred Hosts and Guests you already travel with",
                "Delay alerts, rescheduling and in-ride chat in the app",
                "Fuel and toll cost contribution between commuters",
              ].map((l) => (
                <li key={l} className="flex gap-3">
                  <CalendarClock
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-commute"
                  />
                  {l}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="commute" className="hover-lift">
                <Link to="/daily-commute">Plan my commute</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/commute-calculator">
                  <Wallet aria-hidden="true" /> Commute calculator
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={140} className="space-y-5">
            <div className="overflow-hidden rounded-3xl shadow-raised">
              <img
                src={commuteDuo.url}
                alt="Two Hyderabad IT professionals sharing their morning commute with seatbelts fastened"
                loading="lazy"
                width={1472}
                height={1104}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {commuteCities.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/daily-commute/$city"
                    params={{ city: c.slug }}
                    className="block rounded-2xl border border-rides-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-commute-soft"
                  >
                    <h3 className="font-bold">{c.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {c.corridors.slice(0, 3).join(" · ")}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* WHY DURI + direct answers */}
      <Section labelledBy="why-title">
        <Reveal>
          <SectionHeading
            id="why-title"
            eyebrow="Why Duri"
            title="Straight answers about the Duri network"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {(
            [
              [
                "What is Duri?",
                "Duri is the community mobility network that unlocks unused transportation capacity by connecting trusted co-travellers.",
              ],
              [
                "How do I find a ride on Duri?",
                "Enter pickup, drop, date and seats on Find a Ride, then compare available rides and book a seat.",
              ],
              [
                "How do I Share a Ride?",
                "Complete one-time identity, vehicle and driving licence validation in the Duri app. Then select from and to, date, time and seats to share your journey.",
              ],
              [
                "Can I use Duri without the app?",
                "Yes — searching, ride details and web-supported bookings work in the browser. Share a Ride and Host verification are available only in the app, alongside alerts and live trip communication.",
              ],
              [
                "Is Duri cheaper than travelling alone?",
                "Guests contribute to travel costs instead of paying for a whole vehicle, and Hosts share the cost of a trip they were already making. Actual amounts vary by route.",
              ],
              [
                "Does Duri support corporate commuting?",
                "Yes. The Corporate Carpool program helps employers set up verified colleague carpools.",
              ],
            ] as [string, string][]
          ).map(([q, a], i) => (
            <Reveal key={q} delay={Math.min(i * 70, 350)} className="h-full">
              <AnswerBlock question={q}>{a}</AnswerBlock>
            </Reveal>
          ))}
        </div>
        <Disclaimer>
          Savings and cost figures shown anywhere on Duri are illustrative estimates. Actual results
          vary by route distance, fuel price, vehicle mileage, tolls, occupancy and other factors.
        </Disclaimer>
      </Section>

      {/* CORPORATE */}
      <Section tone="surface" labelledBy="corp-title">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-8 shadow-card md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl">
            <FlowChip flow="host">
              <Building2 aria-hidden="true" className="size-3.5" /> Corporate Carpool
            </FlowChip>
            <h2 id="corp-title" className="mt-4 text-3xl font-bold md:text-4xl">
              Free Corporate Carpool Program
            </h2>
            <p className="mt-3 text-muted-foreground">
              Built for HR, workplace experience, sustainability and facilities teams: verified
              colleague carpools, live tracking for supported trips, and less parking pressure.
            </p>
          </div>
          <Button asChild variant="host" size="lg" className="hover-lift">
            <Link to="/corporate-carpool">Bring Duri to Your Office</Link>
          </Button>
        </Reveal>
      </Section>

      <AppPromo />
      <FaqSection faqs={homeFaqs} />

      {/* FINAL CTA */}
      <ImageBand
        image={heroHighway.url}
        alt="A shared journey through Andhra Pradesh's green highway landscape"
        labelledBy="final-cta"
      >
        <Reveal>
          <h2
            id="final-cta"
            className="text-4xl font-extrabold tracking-tight text-footer-foreground md:text-6xl"
          >
            Ready to unlock your next journey?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-footer-muted">
            Join a trusted ride as a Guest, or Share a Ride as a Host. Move together and share to
            save.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild variant="guest" size="lg" className="hover-lift">
              <Link to="/find-a-ride">Join a Ride</Link>
            </Button>
            <Button asChild variant="host" size="lg" className="hover-lift">
              <Link to="/host">Share a Ride</Link>
            </Button>
          </div>
        </Reveal>
      </ImageBand>
    </>
  );
}
