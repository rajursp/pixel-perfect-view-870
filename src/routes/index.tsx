import { SITE_URL, withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarClock,
  Car,
  Leaf,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FaqSection,
  FlowChip,
  ImageBand,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { AnniversaryGrowthChart } from "@/components/site/AnniversaryGrowthChart";
import { Reveal } from "@/components/site/Reveal";
import { RideSearchForm } from "@/components/site/RideSearchForm";
import { homeFaqs, commuteCities } from "@/lib/duri-data";
import heroCarpool from "@/assets/duri-carpool-hero.webp.asset.json";
import cityNight from "@/assets/hyderabad-roads.webp.asset.json";
import anniversaryPhoto from "@/assets/duri-anniversary.webp.asset.json";
import commuteDuo from "@/assets/hyderabad-professionals.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => withSeo("/", {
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
  }, { image: heroCarpool.url, imageAlt: "A passenger joining co-travellers in a shared car on a city road" }),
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

function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Duri",
          alternateName: "DuriApp",
          url: SITE_URL,
          email: "contact@hansaitechnosoft.com",
          telephone: "+91 76809 38741",
          parentOrganization: {
            "@type": "Organization",
            name: "HansAI Techno Soft Private Limited",
          },
          description:
            "Duri is the community mobility network that unlocks unused transportation capacity through trusted intercity ridesharing, intracity travel and recurring daily commutes.",
          areaServed: "IN",
        }}
      />

      {/* HERO — Duri's core ride options and the original cinematic search stage */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-footer">
        <img
          src={heroCarpool.url}
          alt="A passenger joining three co-travellers in a shared car on a city road"
          width={1792}
          height={1008}
          className="absolute inset-0 size-full object-cover slow-zoom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-footer/65 via-footer/25 to-footer/5"
        />
        <div className="container-duri relative pt-6 md:pt-8">
          <Reveal>
            <ul
              aria-label="Duri ride options"
              className="grid grid-cols-2 overflow-hidden rounded-2xl bg-host text-host-foreground shadow-raised md:grid-cols-4"
            >
              {[
                "City to City Rides",
                "Within City Rides",
                "Daily Office Rides",
                "Weekend Trips",
              ].map((offering) => (
                <li
                  key={offering}
                  className="flex min-h-16 items-center justify-center gap-2 border-b border-host-foreground/20 px-3 py-4 text-center text-sm font-bold odd:border-r md:min-h-20 md:border-b-0 md:border-r md:px-4 md:text-base md:last:border-r-0 [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r [&:nth-child(3)]:border-b-0 [&:nth-child(4)]:border-b-0"
                >
                  <Car aria-hidden="true" className="size-5 shrink-0 md:size-6" />
                  <span>{offering}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="container-duri relative grid gap-12 py-12 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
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

      {/* FIND A RIDE — the working search and a three-step visual explanation */}
      <Section tone="surface" labelledBy="find-ride-title" className="bg-surface">
        <Reveal>
          <SectionHeading
            id="find-ride-title"
            eyebrow="Find a Ride"
            title="Your next shared journey starts here."
            description="Tell Duri where you want to go, choose a ride that fits, and travel together."
            flow="guest"
            align="center"
          />
        </Reveal>
        <Reveal delay={100} className="mt-9 md:mt-12">
          <RideSearchForm layout="row" />
        </Reveal>
        <ol className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
          {[
            {
              icon: CalendarClock,
              title: "Set your journey",
              text: "Choose your pickup, destination, travel date and seats.",
            },
            {
              icon: Users,
              title: "Choose your co-travellers",
              text: "Compare available rides, Hosts, vehicles and cost contributions.",
            },
            {
              icon: Car,
              title: "Book. Meet. Go together.",
              text: "Reserve your seat, get your ride ID and enjoy the shared journey.",
            },
          ].map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={160 + index * 80}
              className="relative rounded-3xl border border-border bg-card p-6 shadow-card md:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-guest-soft text-guest-foreground">
                  <step.icon aria-hidden="true" className="size-6" />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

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

      <section aria-labelledby="anniversary-title" className="relative isolate overflow-hidden bg-footer">
        <img
          src={anniversaryPhoto.url}
          alt="Hyderabad carpool commuters celebrating together beside their cars, holding a sapling"
          width={1672}
          height={941}
          loading="lazy"
          className="aspect-video w-full object-cover md:absolute md:inset-0 md:size-full md:aspect-auto"
        />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-r from-footer/85 via-footer/45 to-footer/30 md:block" />
        <div className="container-duri relative grid gap-10 py-10 md:min-h-[30rem] md:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center">
          <div className="max-w-md text-footer-foreground">
            <span className="inline-flex items-center gap-2 text-sm font-semibold">
              <Leaf aria-hidden="true" className="size-5 text-host" /> Duri · 1st Anniversary
            </span>
            <h2 id="anniversary-title" className="mt-4 text-4xl font-bold md:text-5xl">
              One year.<br />Countless shared journeys.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed">
              Proud of our Green Community Riders. Thank you for every journey shared — then, now, and next.
            </p>
            <p className="mt-3 font-semibold">Share to save. Grow together.</p>
            <Button asChild variant="host" size="lg" className="mt-7">
              <Link to="/download-app">Join our green community <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <AnniversaryGrowthChart className="min-w-0" />
        </div>
      </section>

      <FaqSection faqs={homeFaqs} />

    </>
  );
}
