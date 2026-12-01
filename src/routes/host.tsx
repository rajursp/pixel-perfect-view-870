import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Car,
  Check,
  Clock3,
  Fingerprint,
  IdCard,
  Leaf,
  MapPinned,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { Breadcrumbs, FlowChip, JsonLd, Section } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { HostDemandToolbox } from "@/components/site/HostDemandToolbox";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOST_ACTION_DESTINATIONS } from "@/lib/host-actions";
import mark from "@/assets/duri-mark.png.asset.json";
import faqHelpIllustration from "@/assets/faq-help-illustration.jpg";

export const Route = createFileRoute("/host")({
  head: () => ({
    meta: [
      { title: "Share a Ride — Get Verified & Share to Save | Duri" },
      {
        name: "description",
        content:
          "Share a Ride in the Duri app. Complete one-time online identity, vehicle and driving licence validation in about two minutes, then add your route, date, time and seats.",
      },
      { property: "og:title", content: "Share a Ride with Duri — Built on Trust" },
      {
        property: "og:description",
        content:
          "One-time verification. Two simple steps for each ride. Share your journey and travel costs with your community, only in the Duri app.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/host" }],
  }),
  component: HostPage,
});

const verificationSteps = [
  {
    icon: Fingerprint,
    title: "Identify yourself",
    description: "Use your corporate email or a photo identification to verify who you are.",
    detail: "Corporate email or photo ID",
  },
  {
    icon: Car,
    title: "Register your vehicle",
    description:
      "Add your vehicle, available seating and travel preferences so Guests know what to expect.",
    detail: "Vehicle · Seating · Preferences",
  },
  {
    icon: IdCard,
    title: "Provide your driving licence",
    description: "Complete your driving licence details for online validation in the app.",
    detail: "Driving licence verification",
  },
];

const rideSteps = [
  {
    icon: MapPinned,
    title: "Select from and to",
    description: "Choose where your journey starts and where you’re heading.",
  },
  {
    icon: CalendarClock,
    title: "Set date, time and seats",
    description:
      "Choose when you’re travelling and how many seats are available. You’re ready to Share a Ride.",
  },
];

const faqs = [
  {
    q: "Why is Share a Ride only available in the app?",
    a: "The Duri app brings secure identity checks, vehicle registration and online driving licence validation into one process. Ride sharing stays in the app so verification and trip management stay together.",
  },
  {
    q: "What do I need for my one-time setup?",
    a: "A corporate email or photo identification, your vehicle details with seating and preferences, and your driving licence. Complete these steps once in the Duri app.",
  },
  {
    q: "Do I need to share documents for every ride?",
    a: "No. Your details are validated online during one-time setup, which takes about two minutes. You do not need to repeat document sharing for each ride. After setup, select from and to, then date, time and seats.",
  },
  {
    q: "How does verification help my secure score?",
    a: "Completing identity, vehicle and driving licence validation helps keep your secure score high and builds trust with your co-travellers. Verification is not a guarantee of safety.",
  },
];

function HostPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Share a Ride" }]} />
      <Section labelledBy="page-title" className="!py-10 md:!py-12" reveal={false}>
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <HostDemandToolbox className="order-2 lg:order-2" />
          <div className="order-1 mx-auto max-w-3xl text-center lg:order-1 lg:mx-0 lg:text-left">
            <img
              src={mark.url}
              alt="Duri app"
              width={48}
              height={48}
              className="mx-auto mb-4 size-12 lg:mx-0"
            />
            <FlowChip flow="host">
              <Smartphone className="size-3.5" aria-hidden="true" /> Only in the Duri app
            </FlowChip>
            <h1 id="page-title" className="mt-4 text-4xl font-bold tracking-normal md:text-5xl">
              Share a Ride
            </h1>
            <p className="mt-4 text-xl font-medium">Your journey. Our community. Share to save.</p>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground lg:mx-0">
              Already making the trip? Welcome co-travellers and share travel costs. Start with a
              quick, one-time setup in the app.
            </p>
            <Button asChild variant="host" size="lg" className="mt-6">
              <Link to={HOST_ACTION_DESTINATIONS.share}>
                <Smartphone aria-hidden="true" /> Share a Ride in the app{" "}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground lg:justify-start">
              <ShieldCheck className="size-4 shrink-0 text-host" aria-hidden="true" /> App-only for
              security and easy online validation.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="host-setup"
        tone="surface"
        labelledBy="setup-title"
        reveal={false}
        className="border-y border-border !py-12 md:!py-16"
      >
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl">
            <FlowChip flow="host">01 · One-time setup</FlowChip>
            <h2 id="setup-title" className="mt-4 text-3xl tracking-normal md:text-4xl">
              Get verified. Then you’re ready.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Three simple checks, completed online in the Duri app — not every time you travel.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-host">
            <Clock3 className="size-5" aria-hidden="true" /> About 2 minutes
          </span>
        </div>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {verificationSteps.map(({ icon: Icon, title, description, detail }, index) => (
            <Reveal as="li" key={title} delay={index * 80} className="relative">
              <div className="mb-5 flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-host-border bg-background">
                  <Icon className="size-7 text-host" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  Step {index + 1}
                </span>
                {index < verificationSteps.length - 1 ? (
                  <ArrowRight
                    className="ml-auto hidden size-5 text-host md:block"
                    aria-hidden="true"
                  />
                ) : (
                  <Check className="ml-auto hidden size-5 text-host md:block" aria-hidden="true" />
                )}
              </div>
              <h3 className="text-xl tracking-normal">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              <p className="mt-4 text-xs font-semibold text-host">{detail}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 flex items-start gap-4 border-t border-host-border pt-6">
          <BadgeCheck className="size-7 shrink-0 text-host" aria-hidden="true" />
          <div>
            <h3 className="text-lg tracking-normal">A stronger foundation of trust</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Completing these checks helps keep your secure score high. Your details are validated
              online, so there’s no need to share documents again for every ride.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="ride-title" className="!py-12 md:!py-16">
        <FlowChip flow="host">02 · Every ride after that</FlowChip>
        <h2 id="ride-title" className="mt-4 text-3xl tracking-normal md:text-4xl">
          Two steps. One shared journey.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Your one-time setup is done. Just tell the community where and when you’re going.
        </p>
        <ol className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
          {rideSteps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="flex items-start gap-5 border-t border-border pt-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-host-soft">
                <Icon className="size-6 text-host" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-semibold text-muted-foreground">
                  Step {index + 1}
                </span>
                <h3 className="mt-2 text-xl tracking-normal">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <Button asChild variant="host" size="lg" className="mt-8">
          <Link to={HOST_ACTION_DESTINATIONS.verify}>
            <Smartphone aria-hidden="true" /> Get started in the app
          </Link>
        </Button>
      </Section>

      <Section
        tone="surface"
        labelledBy="share-value"
        className="border-y border-border !py-12 md:!py-16"
      >
        <h2 id="share-value" className="text-3xl tracking-normal">
          A ride worth sharing.
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Meet your community",
              body: "Welcome co-travellers who are heading the same way.",
            },
            {
              icon: Car,
              title: "Share to save",
              body: "Split fuel and toll costs on a journey you’re already making.",
            },
            {
              icon: Leaf,
              title: "Make capacity count",
              body: "Put unused vehicle capacity to work for your community.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon className="mb-4 size-7 text-host" aria-hidden="true" />
              <h3 className="text-lg tracking-normal">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="host-faqs-title" className="!py-12 md:!py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.7fr]">
          <div>
            <h2 id="host-faqs-title" className="text-3xl tracking-normal">
              Before your first shared ride
            </h2>
            <Accordion type="single" collapsible className="mt-6">
              {faqs.map(({ q, a }) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/help">
                Visit the help centre <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <img
            src={faqHelpIllustration}
            alt="Duri help illustration with a phone, verification shield and chat bubbles"
            width={1024}
            height={1024}
            loading="lazy"
            className="mx-auto w-full max-w-xs rounded-lg"
          />
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }}
        />
      </Section>
    </>
  );
}
