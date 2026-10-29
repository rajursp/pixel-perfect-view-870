import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, Repeat, Users, Car } from "lucide-react";
import {
  AnswerBlock,
  AppPromo,
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  FlowChip,
  PhoneMockup,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { commuteCities } from "@/lib/duri-data";
import heroImage from "@/assets/commute-duo.jpg";

export const Route = createFileRoute("/daily-commute/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Daily Commute Carpool — Office Commute Sharing | Duri" },
      {
        name: "description",
        content:
          "Set your office commute schedule once and let Duri match recurring trips with commuters on your route. Weekly schedules, preferred Hosts and shared fuel costs.",
      },
      { property: "og:title", content: "Your Daily Commute, Shared & Stress-Free" },
      {
        property: "og:description",
        content: "Recurring office carpool matching for Guests and Hosts on the same corridor.",
      },
    ],
    links: [{ rel: "canonical", href: "/daily-commute" }],
  }),
  component: DailyCommute,
});

const faqs = [
  {
    q: "How does Duri daily commute work?",
    a: "You set your home and office locations, departure and return times and a weekly schedule. Duri then matches recurring trips with commuters travelling the same corridor.",
  },
  {
    q: "Can I commute only on some days?",
    a: "Yes. Partial-week schedules are supported — select only the days you travel.",
  },
  {
    q: "Do I have to re-enter my schedule every week?",
    a: "The commute setup is designed as a one-time setup you can edit. Auto-matching and auto-booking apply only where the feature is supported for your route.",
  },
  {
    q: "How are commute costs handled?",
    a: "Commuters share fuel and toll costs through a per-seat cost contribution. Amounts vary with distance, mileage, fuel price and occupancy.",
  },
];

function DailyCommute() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Daily Commute" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <FlowChip flow="commute">
              <Repeat aria-hidden="true" className="size-3.5" /> Recurring commute
            </FlowChip>
            <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
              Your trusted commute community, ready every day.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Set your schedule once. Duri can match recurring trips with verified commuters on your
              route — as a Guest looking for a seat, or a Host sharing yours.
            </p>

            <Tabs defaultValue="guest" className="mt-8">
              <TabsList>
                <TabsTrigger value="guest">I need a commute seat</TabsTrigger>
                <TabsTrigger value="host">I can share seats</TabsTrigger>
              </TabsList>

              <TabsContent value="guest">
                <form
                  onSubmit={(e) => e.preventDefault()}
                  aria-label="Guest commute setup"
                  className="rounded-2xl border border-rides-border bg-card p-6 shadow-card"
                >
                  <CommuteFields prefix="g" />
                  <div>
                    <Label htmlFor="g-seats">Seats needed</Label>
                    <Input id="g-seats" type="number" min={1} max={4} className="mt-1.5 h-11" />
                  </div>
                  <Button type="submit" variant="commute" className="mt-6" disabled>
                    Find my commute community
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="host">
                <form
                  onSubmit={(e) => e.preventDefault()}
                  aria-label="Host commute setup"
                  className="rounded-2xl border border-host-border bg-card p-6 shadow-card"
                >
                  <CommuteFields prefix="h" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="h-vehicle">Vehicle</Label>
                      <Input id="h-vehicle" className="mt-1.5 h-11" placeholder="Hyundai Creta" />
                    </div>
                    <div>
                      <Label htmlFor="h-seats">Seats you can share</Label>
                      <Input id="h-seats" type="number" min={1} max={6} className="mt-1.5 h-11" />
                    </div>
                  </div>
                  <Button type="submit" variant="host" className="mt-6" disabled>
                    Share commute seats
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            <p className="mt-3 text-xs text-muted-foreground">
              Commute matching is disabled in this preview because no matching backend is connected.
            </p>
          </div>

          <div className="space-y-6">
            <PhoneMockup
              flow="commute"
              title="This week's commute"
              lines={[
                "Mon–Fri · 09:10 pickup",
                "Return 18:30 · 3 of 5 days booked",
                "Host running 6 min late",
              ]}
            />
            <div className="rounded-xl border border-border bg-surface p-5 text-sm text-muted-foreground">
              Delay alerts, in-ride chat, rescheduling and cancellation notices are delivered
              through the Duri app.
            </div>
          </div>
        </div>
      </Section>

      <Section tone="surface" labelledBy="how-commute">
        <SectionHeading
          id="how-commute"
          eyebrow="How it works"
          title="One setup, a week of shared savings"
          flow="commute"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: CalendarClock,
              title: "Set your schedule",
              body: "Home, office, departure and return times, plus the days you travel.",
            },
            {
              icon: Users,
              title: "Get matched",
              body: "Duri looks for commuters on your corridor, including Hosts you already know.",
            },
            {
              icon: Car,
              title: "Travel together",
              body: "Recurring trips with the same verified group along a familiar route.",
            },
            {
              icon: Repeat,
              title: "Manage the week",
              body: "Reschedule, cancel a day or pause your commute when plans change.",
            },
          ].map((c) => (
            <article
              key={c.title}
              className="rounded-xl border border-rides-border bg-commute-soft p-6"
            >
              <c.icon aria-hidden="true" className="size-6 text-commute" />
              <h3 className="mt-3 font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm">{c.body}</p>
            </article>
          ))}
        </div>
        <Disclaimer>
          Auto-matching, auto-booking and schedule renewal apply only where supported for your city
          and corridor.
        </Disclaimer>
      </Section>

      <Section labelledBy="commute-cities">
        <SectionHeading
          id="commute-cities"
          title="Daily commute carpool by city"
          description="City pages cover the corridors where Duri commute matching is available."
          flow="commute"
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {commuteCities.map((c) => (
            <li key={c.slug}>
              <Link
                to="/daily-commute/$city"
                params={{ city: c.slug }}
                className="block rounded-xl border border-border bg-card p-5 shadow-card hover:bg-commute-soft"
              >
                <h3 className="font-semibold">{c.name} office carpool</h3>
                <p className="mt-1 text-xs text-muted-foreground">{c.corridors.join(" · ")}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <AnswerBlock question="Know My Hosts / Know My Guests">
            Build a list of commuters you already travel with, so recurring matching can prioritise
            familiar people on your route.
          </AnswerBlock>
          <AnswerBlock question="What about corporate commuting?">
            Employers can set up verified colleague carpools through the free Corporate Carpool
            program.
          </AnswerBlock>
        </div>
        <Button asChild variant="host" className="mt-6">
          <Link to="/corporate-carpool">Explore Corporate Carpool</Link>
        </Button>
      </Section>

      <AppPromo
        heading="Commute alerts belong on your phone"
        body="Delay notices, pickup reminders, in-ride chat and weekly schedule changes are delivered through the Duri app."
      />
      <FaqSection faqs={faqs} title="Daily commute — FAQs" id="commute-faqs" />
    </>
  );
}

function CommuteFields({ prefix }: { prefix: string }) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${prefix}-home`}>Home / start</Label>
          <Input id={`${prefix}-home`} className="mt-1.5 h-11" placeholder="Kondapur" />
        </div>
        <div>
          <Label htmlFor={`${prefix}-office`}>Office / destination</Label>
          <Input id={`${prefix}-office`} className="mt-1.5 h-11" placeholder="HITEC City" />
        </div>
        <div>
          <Label htmlFor={`${prefix}-depart`}>Departure time</Label>
          <Input id={`${prefix}-depart`} type="time" className="mt-1.5 h-11" />
        </div>
        <div>
          <Label htmlFor={`${prefix}-return`}>Return time</Label>
          <Input id={`${prefix}-return`} type="time" className="mt-1.5 h-11" />
        </div>
      </div>
      <fieldset className="mt-4">
        <legend className="text-sm font-medium">Weekly schedule</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <label
              key={d}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-border px-3 text-sm"
            >
              <input type="checkbox" name={`${prefix}-days`} value={d} className="accent-commute" />
              {d}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4" />
    </>
  );
}
