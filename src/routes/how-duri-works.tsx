import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AnswerBlock,
  AppPromo,
  Breadcrumbs,
  FaqSection,
  FlowChip,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { homeFaqs } from "@/lib/duri-data";
import heroImage from "@/assets/commute-duo.jpg";

export const Route = createFileRoute("/how-duri-works")({
  head: () => ({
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
        content: "The Guest journey, the Host journey and what the Duri app adds.",
      },
    ],
    links: [{ rel: "canonical", href: "/how-duri-works" }],
  }),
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
                {comparison[0]!.map((h) => (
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

      <AppPromo />
      <FaqSection faqs={homeFaqs} title="Duri basics — FAQs" id="how-faqs" />
    </>
  );
}
