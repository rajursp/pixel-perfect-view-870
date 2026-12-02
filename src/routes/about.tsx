import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, HandCoins, Leaf, Mail, Phone, ShieldCheck, type LucideIcon } from "lucide-react";
import {
  AppPromo,
  Breadcrumbs,
  FlowChip,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => withSeo("/about", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About Duri — The Community Mobility Network" },
      {
        name: "description",
        content:
          "Duri is the community mobility network for trusted ridesharing and daily commutes, unlocking empty seats. Built by HansAI Techno Soft Private Limited.",
      },
      { property: "og:title", content: "About Duri" },
      {
        property: "og:description",
        content: "Who we are, what we believe and how Duri helps communities share to save.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const beliefs: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ShieldCheck,
    title: "Trust comes first",
    body: "Hosts verify their identity, vehicle and driving licence once in the app, so Guests know who they are travelling with.",
  },
  {
    icon: HandCoins,
    title: "Share the cost, not a fare",
    body: "Duri is not a taxi service. Guests contribute to the cost of a journey the Host was already making.",
  },
  {
    icon: Leaf,
    title: "Fewer empty seats, cleaner roads",
    body: "Every filled seat is one less vehicle on the road, easing traffic and emissions on busy corridors.",
  },
];

const offerings: {
  title: string;
  body: string;
  to: "/find-a-ride" | "/daily-commute" | "/corporate-carpool";
}[] = [
  {
    title: "Intercity ridesharing",
    body: "Join or share a ride between cities across Telangana, Andhra Pradesh and neighbouring states.",
    to: "/find-a-ride",
  },
  {
    title: "Daily Commute",
    body: "Set up a recurring office commute in the Duri app and travel with verified co-commuters.",
    to: "/daily-commute",
  },
  {
    title: "Corporate Carpool",
    body: "A free* (Limited time only) program that helps employers launch carpooling among their own colleagues.",
    to: "/corporate-carpool",
  },
];

function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Duri",
          mainEntity: {
            "@type": "Organization",
            name: "Duri",
            parentOrganization: {
              "@type": "Organization",
              name: "HansAI Techno Soft Private Limited",
              url: "https://www.hansaitechnosoft.com",
            },
            email: "contact@hansaitechnosoft.com",
            telephone: "+91 76809 38741",
          },
        }}
      />
      <Section labelledBy="page-title">
        <FlowChip flow="neutral">About Us</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          The community mobility network
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Duri unlocks unused transportation capacity. Millions of seats travel empty every day on
          journeys that are already happening. Duri connects trusted Hosts and Guests on those
          journeys so everyone can share to save.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="guest">
            <Link to="/how-duri-works">How Duri works</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/download-app">Download the app</Link>
          </Button>
        </div>
      </Section>

      <Section tone="surface" labelledBy="beliefs-title">
        <SectionHeading id="beliefs-title" title="What we believe" />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {beliefs.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <span className="flex size-11 items-center justify-center rounded-xl bg-guest-soft text-guest">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="offer-title">
        <SectionHeading id="offer-title" title="What Duri offers" />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {offerings.map((o) => (
            <li key={o.title}>
              <Link
                to={o.to}
                className="block h-full rounded-2xl border border-border bg-card p-6 shadow-card hover:bg-accent"
              >
                <h3 className="font-semibold">{o.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{o.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="company-title">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <SectionHeading id="company-title" title="The company behind Duri" />
            <p className="mt-4 text-muted-foreground">
              Duri is built and operated by{" "}
              <a
                href="https://www.hansaitechnosoft.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline underline-offset-4"
              >
                HansAI Techno Soft Private Limited
              </a>
              . Use of the Duri site and app is governed by the laws of India, with jurisdiction in
              Telangana.
            </p>
          </div>
          <ul className="space-y-3 rounded-2xl border border-border bg-card p-6 text-sm shadow-card">
            <li>
              <a
                href="mailto:contact@hansaitechnosoft.com"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Mail aria-hidden="true" className="size-4" /> contact@hansaitechnosoft.com
              </a>
            </li>
            <li>
              <a
                href="tel:+917680938741"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Phone aria-hidden="true" className="size-4" /> +91 76809 38741
              </a>
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <Clock aria-hidden="true" className="size-4" /> Available hrs: 8 AM to 10 PM IST
            </li>
          </ul>
        </div>
      </Section>

      <AppPromo />
    </>
  );
}
