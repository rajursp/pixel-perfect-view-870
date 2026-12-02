import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AnswerBlock,
  AppPromo,
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  FlowChip,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { BadgeCheck, MapPinned, ShieldCheck, Users } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import safetyWheel from "@/assets/hyderabad-safe-drive.webp.asset.json";
import { Button } from "@/components/ui/button";
import { homeFaqs } from "@/lib/duri-data";
import heroImage from "@/assets/commute-duo.jpg";

export const Route = createFileRoute("/how-duri-works")({
  head: () => withSeo("/how-duri-works", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "How Duri Works — Trusted Community Mobility" },
      {
        name: "description",
        content:
          "See how Duri unlocks unused transportation capacity: Hosts share rides, Guests join trusted journeys and everyone shares to save.",
      },
      { property: "og:title", content: "How Duri Works" },
      {
        property: "og:description",
        content: "Explore the Guest and Host journeys, trust and safety features, why Duri matters and what the app adds.",
      },
    ],
    links: [{ rel: "canonical", href: "/how-duri-works" }],
  }, { image: safetyWheel.url }),
  component: HowItWorks,
});

const guest = [
  { t: "Search your route", b: "Enter pickup, drop, date and seats on Find a Ride." },
  {
    t: "Compare rides",
    b: "Review timing, Host verification, vehicle, seats and cost contribution.",
  },
  { t: "Book a seat", b: "Instant-book rides confirm immediately; others need Host approval." },
  {
    t: "Travel and track",
    b: "Live tracking and trip communication are available for supported trips.",
  },
];

const host = [
  {
    t: "Get verified once in the app",
    b: "Verify your identity, register your vehicle and validate your driving licence online.",
  },
  { t: "Share a Ride", b: "In the app, select from and to, then date, time and seats." },
  { t: "Choose who travels", b: "Accept instantly or approve each Guest request." },
  { t: "Share the cost", b: "Travel the route you were already driving, with the cost shared." },
];

const comparison = [
  ["Role", "Guest", "Host"],
  ["Purpose", "Find a seat on a route you need", "Share a Ride on your own journey"],
  [
    "Web support",
    "Search, ride details, supported booking",
    "Learn how to Share a Ride; setup and publishing are app-only",
  ],
  [
    "App-first actions",
    "Alerts, trip chat, live tracking",
    "Approvals, delay alerts, trip management",
  ],
  ["Money", "Contributes to travel cost", "Receives a share of travel cost"],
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

function HowItWorks() {
  return (
    <>
      <Breadcrumbs items={[{ label: "How Duri Works" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to book a shared ride on Duri",
          step: guest.map((s) => ({ "@type": "HowToStep", name: s.t, text: s.b })),
        }}
      />
      <Section labelledBy="page-title" image={heroImage}>
        <FlowChip flow="neutral">How it works</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          How the community mobility network works
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Duri unlocks unused transportation capacity by connecting trusted co-travellers. Hosts
          share rides on journeys already moving; Guests join and everyone shares to save.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-guest-border bg-guest-soft p-7">
            <h2 className="text-2xl font-bold">The Guest journey</h2>
            <ol className="mt-5 space-y-4">
              {guest.map((s, i) => (
                <li key={s.t} className="flex gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-guest text-xs font-bold text-guest-foreground">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="block text-sm font-semibold">{s.t}</strong>
                    <span className="text-sm text-guest-foreground">{s.b}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Button asChild variant="guest" className="mt-6">
              <Link to="/find-a-ride">Find a ride</Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-host-border bg-host-soft p-7">
            <h2 className="text-2xl font-bold">The Host journey</h2>
            <ol className="mt-5 space-y-4">
              {host.map((s, i) => (
                <li key={s.t} className="flex gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-host text-xs font-bold text-host-foreground">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="block text-sm font-semibold">{s.t}</strong>
                    <span className="text-sm">{s.b}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Button asChild variant="host" className="mt-6">
              <Link to="/host">Share a Ride</Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section tone="surface" labelledBy="compare-title">
        <SectionHeading id="compare-title" title="Guest vs Host at a glance" />
        <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">Comparison of Guest and Host roles on Duri</caption>
            <thead>
              <tr className="border-b border-border text-left">
                {comparison[0]?.map((h) => (
                  <th key={h} scope="col" className="px-5 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.slice(1).map((row) => (
                <tr key={row[0]} className="border-b border-border last:border-0">
                  <th scope="row" className="px-5 py-3 text-left font-medium">
                    {row[0]}
                  </th>
                  <td className="px-5 py-3 text-muted-foreground">{row[1]}</td>
                  <td className="px-5 py-3 text-muted-foreground">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section labelledBy="answers-title">
        <SectionHeading id="answers-title" title="Direct answers" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <AnswerBlock question="Why should I use the Duri app?">
            The app delivers push notifications, ride alerts, live trip communication and app-first
            Host actions such as approvals and delay alerts.
          </AnswerBlock>
          <AnswerBlock question="Is Duri available in my city?">
            Duri focuses on intercity corridors and commute corridors where real Hosts and Guests
            are travelling. Route and city pages show where sharing is active.
          </AnswerBlock>
          <AnswerBlock question="What does Duri charge?">
            Guests contribute to the Host's travel cost for the seat they book. Duri does not
            present this as commercial fare.
          </AnswerBlock>
        </div>
      </Section>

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

      <AppPromo />
      <FaqSection faqs={homeFaqs} title="Duri basics — FAQs" id="how-faqs" />
    </>
  );
}
