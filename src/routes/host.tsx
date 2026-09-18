import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Car,
  Coins,
  Leaf,
  ShieldCheck,
  Users,
  BellRing,
  CalendarCheck,
  MapPinned,
} from "lucide-react";
import {
  AppPromo,
  Breadcrumbs,
  Disclaimer,
  FlowChip,
  JsonLd,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { OfferRideForm } from "@/components/site/OfferRideForm";
import { GreenMobilityAside } from "@/components/site/GreenMobilityAside";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import faqHelpIllustration from "@/assets/faq-help-illustration.jpg";

export const Route = createFileRoute("/host")({
  head: () => ({
    meta: [
      { title: "Share Empty Seats — Unlock Capacity & Save | Duri" },
      {
        name: "description",
        content:
          "Unlock the unused capacity in your car. Share empty seats with a trusted community and split travel costs on journeys you already make.",
      },
      { property: "og:title", content: "Share Empty Seats — Duri Host" },
      {
        property: "og:description",
        content:
          "Unlock unused capacity, welcome verified co-travellers and share to save as a Duri Host.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/host" }],
  }),
  component: HostPage,
});

const faqs = [
  {
    q: "Who can host a ride on Duri?",
    a: "Hosts are private vehicle owners or ride providers sharing seats on journeys they are already making. Verification requirements apply to applicable users, including vehicle and licence details where required.",
  },
  {
    q: "How is the cost contribution per seat calculated?",
    a: "Tap Calculate fare after choosing your route. Duri suggests an illustrative per-seat contribution based on the route distance and shared travel costs. You can always edit the amount before publishing.",
  },
  {
    q: "Is hosting a commercial service?",
    a: "No. Duri supports private cost sharing between co-travellers rather than commercial hire or profit-making transport.",
  },
];

const steps = [
  {
    n: "01",
    icon: MapPinned,
    t: "Publish your route",
    d: "Add where you're starting from and heading to — pickup suggestions appear as you type.",
  },
  {
    n: "02",
    icon: Coins,
    t: "Calculate the fare",
    d: "One tap suggests a fair per-seat cost contribution for your distance. Edit it if you like.",
  },
  {
    n: "03",
    icon: CalendarCheck,
    t: "Choose who travels",
    d: "Instant booking for speed, or approve each Guest request yourself before the seat is confirmed.",
  },
  {
    n: "04",
    icon: BellRing,
    t: "Drive together",
    d: "Manage approvals, messages and delay alerts from the Duri app while you're on the road.",
  },
];

function HostPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Offer a Ride" }]} />

      <Section labelledBy="page-title">
        <div className="max-w-2xl">
          <FlowChip flow="host">Host flow</FlowChip>
          <h1 id="page-title" className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
            Share Empty Seats
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Unlock the unused capacity in your car. Share seats on journeys you already make and
            join a community mobility network built on trust.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-stretch">
          <OfferRideForm id="publish" />
          <GreenMobilityAside className="hidden lg:flex" />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Coins,
              title: "Share to save",
              body: "Guests contribute towards fuel and tolls while your unused seats become useful mobility.",
            },
            {
              icon: ShieldCheck,
              title: "Control who travels",
              body: "Choose instant booking or approve every Guest request yourself.",
            },
            {
              icon: Leaf,
              title: "Greener kilometres",
              body: "Every shared seat means one less car on the same route.",
            },
          ].map((c) => (
            <article
              key={c.title}
              className="rounded-xl border border-host-border bg-host-soft p-6"
            >
              <c.icon aria-hidden="true" className="size-6 text-host" />
              <h2 className="mt-3 font-semibold">{c.title}</h2>
              <p className="mt-2 text-sm text-foreground/80">{c.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="surface" labelledBy="host-steps" className="border-t border-border">
        <SectionHeading
          id="host-steps"
          eyebrow="How hosting works"
          title="Four steps from unused capacity to shared savings."
          flow="host"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="h-full rounded-3xl border border-border bg-card p-6 shadow-card transition-transform duration-500 hover:-translate-y-1">
                <span className="flex items-center gap-2 text-host">
                  <s.icon aria-hidden="true" className="size-5" />
                  <span className="font-display text-[0.65rem] font-bold tracking-[0.24em] opacity-70">
                    {s.n}
                  </span>
                </span>
                <h3 className="mt-3 text-lg font-extrabold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Disclaimer>
          Cost-contribution figures shown anywhere on Duri are illustrative estimates. Actual
          results vary by route distance, fuel price, vehicle mileage, tolls, occupancy and other
          factors.
        </Disclaimer>
      </Section>

      <Section labelledBy="host-value" className="border-t border-border">
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="h-full rounded-3xl border border-border bg-card p-8 shadow-card">
              <FlowChip flow="host">Fair by design</FlowChip>
              <h2
                id="host-value"
                className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl"
              >
                A per-seat figure you can stand behind
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Duri suggests the contribution instead of leaving you to guess — so Guests see a
                consistent price and you recover a fair share of what the trip actually costs.
              </p>
              <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { t: "Distance aware", d: "Calculated from your published route." },
                  { t: "Seat aware", d: "Scaled to the seats you choose to share." },
                  { t: "Always editable", d: "Adjust the amount before you publish." },
                ].map((o) => (
                  <div
                    key={o.t}
                    className="rounded-xl border border-host-border bg-host-soft p-4 transition-transform duration-500 hover:-translate-y-1"
                  >
                    <dt className="text-sm font-bold">{o.t}</dt>
                    <dd className="mt-1 text-xs text-foreground/75">{o.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-foreground p-8 text-background shadow-raised">
              <div>
                <span className="font-display text-xs font-bold tracking-[0.24em] opacity-70">
                  DRIVING THE SAME ROUTE DAILY?
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">
                  Host a daily commute once, repeat all week.
                </h3>
                <p className="mt-3 text-sm opacity-80">
                  Set your home and office route, departure and return times and weekly schedule —
                  Duri matches regular commuters travelling your corridor.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="secondary" className="w-fit">
                  <Link to="/daily-commute">Host a daily commute</Link>
                </Button>
                <Button asChild variant="ridesOutline" className="w-fit">
                  <Link to="/commute-calculator">Open the commute calculator</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface" labelledBy="host-trust" className="border-t border-border">
        <SectionHeading
          id="host-trust"
          eyebrow="Trust & safety"
          title="Trust powers every community ride"
          flow="host"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Guest verification",
              body: "Verification requirements apply to applicable users on both sides of the trip.",
            },
            {
              icon: Car,
              title: "Vehicle details",
              body: "Publish the vehicle you're driving so Guests know exactly what to look for.",
            },
            {
              icon: ShieldCheck,
              title: "Tracked trips",
              body: "Live tracking and trip communication are available for supported rides.",
            },
          ].map((c) => (
            <article
              key={c.title}
              className="rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <c.icon aria-hidden="true" className="size-6 text-host" />
              <h3 className="mt-3 font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="host-faqs-title" id="host-faqs" className="border-t border-border">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHeading
              id="host-faqs-title"
              eyebrow="Help centre"
              title="Hosting questions, answered"
              flow="host"
            />
            <Accordion type="single" collapsible className="mt-8">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Button asChild variant="host" className="mt-8">
              <Link to="/help">Visit the help centre</Link>
            </Button>
          </div>
          <Reveal delay={120}>
            <div className="mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-4 shadow-card">
              <img
                src={faqHelpIllustration}
                alt="Help and FAQs illustration showing a phone with questions, chat bubbles, a shield and a location pin"
                width={1024}
                height={1024}
                loading="lazy"
                className="rounded-2xl"
              />
            </div>
          </Reveal>
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      </Section>

      <AppPromo
        heading="Manage your hosted rides in the Duri app"
        body="Approvals, Guest messaging, delay alerts and live trip status are app-first Host actions."
      />
    </>
  );
}
