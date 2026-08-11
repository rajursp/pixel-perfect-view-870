import { createFileRoute, Link } from "@tanstack/react-router";
import { Car, Coins, ShieldCheck, Users } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import heroImage from "@/assets/city-night.jpg";

export const Route = createFileRoute("/host")({
  head: () => ({
    meta: [
      { title: "Offer a Ride — Become a Duri Host & Share Fuel Costs" },
      {
        name: "description",
        content:
          "Share empty seats on journeys you already make. Publish a ride, set a per-seat cost contribution, choose instant booking or approval, and travel together on Duri.",
      },
      { property: "og:title", content: "Offer a Ride — Duri Host" },
      {
        property: "og:description",
        content: "Publish your journey, share empty car seats and share travel costs as a Duri Host.",
      },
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
    q: "Is hosting a commercial service?",
    a: "No. Duri supports private cost sharing between co-travellers rather than commercial hire or profit-making transport.",
  },
  {
    q: "How is the cost contribution decided?",
    a: "You set a per-seat contribution towards your travel costs. The commute calculator can suggest an illustrative per-seat figure based on distance, mileage and fuel price you enter.",
  },
  {
    q: "Do I need the app to host?",
    a: "Publishing basics work on the web, but Host actions such as trip management, live communication, delay alerts and Guest approvals are app-first.",
  },
];

function HostPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Offer a Ride" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <FlowChip flow="host">Host flow</FlowChip>
            <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
              Share empty seats on the journey you're already making
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Publish your route once, choose how many seats you can share, and let verified Guests
              travel with you while contributing to your travel costs.
            </p>

            <form
              className="mt-8 rounded-2xl border border-host-border bg-card p-6 shadow-raised"
              aria-label="Publish a ride"
              onSubmit={(e) => e.preventDefault()}
            >
              <h2 className="text-lg font-semibold">Publish a ride</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="h-from">Starting point</Label>
                  <Input id="h-from" className="mt-1.5 h-11" placeholder="Hyderabad" />
                </div>
                <div>
                  <Label htmlFor="h-to">Destination</Label>
                  <Input id="h-to" className="mt-1.5 h-11" placeholder="Vijayawada" />
                </div>
                <div>
                  <Label htmlFor="h-date">Date</Label>
                  <Input id="h-date" type="date" className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="h-time">Departure time</Label>
                  <Input id="h-time" type="time" className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="h-vehicle">Vehicle</Label>
                  <Input id="h-vehicle" className="mt-1.5 h-11" placeholder="Maruti Ciaz" />
                </div>
                <div>
                  <Label htmlFor="h-seats">Seats to share</Label>
                  <Input id="h-seats" type="number" min={1} max={6} className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="h-fare">Cost contribution per seat (₹)</Label>
                  <Input id="h-fare" type="number" min={0} className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="h-prefs">Ride preferences</Label>
                  <Input id="h-prefs" className="mt-1.5 h-11" placeholder="No smoking, 1 bag" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="h-notes">Notes for Guests</Label>
                  <Textarea
                    id="h-notes"
                    className="mt-1.5"
                    rows={3}
                    placeholder="Pickup near ORR exit 12, short break at midpoint."
                  />
                </div>
              </div>
              <Button type="submit" variant="host" size="lg" className="mt-6" disabled>
                Publish ride
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                Publishing is disabled in this preview because no ride backend is connected. Host
                verification is required before a ride can go live.
              </p>
            </form>
          </div>

          <div className="space-y-6">
            <PhoneMockup
              title="Host trip management"
              lines={["2 seat requests to approve", "Guest verification status", "Notify Guests of a delay"]}
            />
            <div className="rounded-xl border border-border bg-surface p-5 text-sm text-muted-foreground">
              Host actions such as approving Guests, live trip communication and delay alerts are
              app-first so you can manage a ride while travelling.
            </div>
          </div>
        </div>
      </Section>

      <Section tone="surface" labelledBy="why-host">
        <SectionHeading
          id="why-host"
          eyebrow="Why host"
          title="Share the cost, not the hassle"
          flow="host"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Coins, title: "Share travel costs", body: "Guests contribute towards fuel and tolls on a trip you were already making." },
            { icon: Users, title: "Verified co-travellers", body: "Verification requirements apply to applicable users on both sides." },
            { icon: ShieldCheck, title: "Control who travels", body: "Choose instant booking or approve each Guest request yourself." },
            { icon: Car, title: "Fewer empty seats", body: "Every shared seat means one less car on the same route." },
          ].map((c) => (
            <article key={c.title} className="rounded-xl border border-host-border bg-host-soft p-6">
              <c.icon aria-hidden="true" className="size-6 text-host" />
              <h3 className="mt-3 font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm">{c.body}</p>
            </article>
          ))}
        </div>
        <Disclaimer>
          Cost-contribution figures shown anywhere on Duri are illustrative estimates. Actual results
          vary by route distance, fuel price, vehicle mileage, tolls, occupancy and other factors.
        </Disclaimer>
      </Section>

      <Section labelledBy="host-answers">
        <SectionHeading id="host-answers" title="Hosting, answered directly" flow="host" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <AnswerBlock question="What is a Duri Host?">
            A Host is a vehicle owner or ride giver who shares empty seats on their own journey with
            Guests as co-travellers.
          </AnswerBlock>
          <AnswerBlock question="Can I host a daily commute?">
            Yes. Set your home and office route, departure and return times and weekly schedule in the
            Daily Commute flow.
          </AnswerBlock>
          <AnswerBlock question="How do I estimate a fair seat cost?">
            Use the commute calculator in Host mode to see an illustrative per-seat contribution based
            on your route, mileage and fuel price.
          </AnswerBlock>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="host">
            <Link to="/commute-calculator">Open the commute calculator</Link>
          </Button>
          <Button asChild variant="ridesOutline">
            <Link to="/daily-commute">Host a daily commute</Link>
          </Button>
        </div>
      </Section>

      <AppPromo
        heading="Manage your hosted rides in the Duri app"
        body="Approvals, Guest messaging, delay alerts and live trip status are app-first Host actions."
      />
      <FaqSection faqs={faqs} title="Hosting — FAQs" id="host-faqs" />
    </>
  );
}
