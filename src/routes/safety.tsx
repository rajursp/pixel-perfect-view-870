import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  Eye,
  Lock,
  MapPinned,
  MessageSquareLock,
  PhoneCall,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import {
  AnswerBlock,
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  FlowChip,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/safety-wheel.jpg";

export const Route = createFileRoute("/safety")({
  head: () => withSeo("/safety", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Safety at Duri — Verification, Tracking & In-Route Emergency Calling" },
      {
        name: "description",
        content:
          "Safety at Duri: verification, live tracking for supported trips, in-route emergency calling to nearby police and hospitals, reporting and privacy controls.",
      },
      { property: "og:title", content: "Safety at Duri" },
      {
        property: "og:description",
        content:
          "Verification, live tracking, secure communication, in-route emergency calling to nearby police and hospitals, and a clear reporting pathway.",
      },
    ],
    links: [{ rel: "canonical", href: "/safety" }],
  }),
  component: Safety,
});

const capabilities = [
  {
    icon: BadgeCheck,
    title: "Identity verification",
    body: "Verification is required for applicable users before they can take part in supported flows.",
  },
  {
    icon: PhoneCall,
    title: "Phone verification",
    body: "Phone numbers are verified so trip participants can be reached reliably.",
  },
  {
    icon: UserCheck,
    title: "Licence & vehicle checks",
    body: "Driving licence and vehicle details are verified where applicable to Hosts.",
  },
  {
    icon: MapPinned,
    title: "Live tracking",
    body: "Real-time tracking is available for supported trips and authorized participants only.",
  },
  {
    icon: MessageSquareLock,
    title: "Secure communication",
    body: "Trip messaging happens inside Duri rather than by exposing personal contact details.",
  },
  {
    icon: ShieldAlert,
    title: "In-Route Emergency Calling",
    body: "Call nearby police and hospitals through supported flows in the Duri app during a trip.",
  },
  {
    icon: Eye,
    title: "Reporting & grievance",
    body: "Any member can report an issue or raise a grievance about a ride or another user.",
  },
  {
    icon: Lock,
    title: "Privacy by default",
    body: "Sensitive identifiers are masked and never shown in public profiles or shared in analytics.",
  },
];

const faqs = [
  {
    q: "How does Duri verify users?",
    a: "Verification is required for applicable users and can include phone verification, identity documents, and driving licence or vehicle details for Hosts where applicable.",
  },
  {
    q: "Can someone see my location all the time?",
    a: "No. Location sharing requires explicit consent, and continuous location is not exposed outside authorized participants of an active trip.",
  },
  {
    q: "What should I do in an emergency during a ride?",
    a: "Use In-Route Emergency Calling in the Duri app to call nearby police and hospitals during supported trips. Contact local emergency services directly whenever immediate help is needed.",
  },
  {
    q: "How do I report a user or a ride?",
    a: "Use the reporting or grievance pathway in Help & Support with the ride ID so your report keeps the ride context.",
  },
];

function Safety() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Safety" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <FlowChip flow="rides">Trust &amp; Safety</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          Community mobility built on trust
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Duri unlocks unused capacity by putting trust at the centre of every journey. We describe
          the safety capabilities the network actually supports, so you can choose using facts.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <article
              key={c.title}
              className="rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <c.icon aria-hidden="true" className="size-6 text-rides" />
              <h2 className="mt-4 font-semibold">{c.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </article>
          ))}
        </div>

        <Disclaimer>
          Capability availability can vary by trip, city, role and verification status. Duri does
          not guarantee outcomes, and safety features do not replace local emergency services.
        </Disclaimer>
      </Section>

      <Section tone="surface" labelledBy="before-title">
        <SectionHeading
          id="before-title"
          eyebrow="Before you travel"
          title="What to check on every ride"
          flow="rides"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <AnswerBlock question="Check the Host and vehicle">
            Confirm the Host's verification status, vehicle details and rides hosted on the ride
            details page before booking.
          </AnswerBlock>
          <AnswerBlock question="Confirm pickup and drop">
            Agree the exact pickup and drop points, including any enroute stops the Host has
            enabled.
          </AnswerBlock>
          <AnswerBlock question="Share your trip">
            Where tracking is supported, share your live trip status with someone you trust for the
            duration of the ride.
          </AnswerBlock>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="rides">
            <Link to="/help">Report an issue</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/legal">Legal &amp; compliance hub</Link>
          </Button>
        </div>
      </Section>

      <FaqSection faqs={faqs} title="Safety — FAQs" id="safety-faqs" />
    </>
  );
}
