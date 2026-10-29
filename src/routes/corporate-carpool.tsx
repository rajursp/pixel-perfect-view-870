import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Building2, Leaf, ParkingCircle, Smile, Users, Wallet } from "lucide-react";
import {
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  FlowChip,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import heroImage from "@/assets/city-night.jpg";

export const Route = createFileRoute("/corporate-carpool")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Free Corporate Carpool Program for Employers | Duri" },
      {
        name: "description",
        content:
          "Build a trusted workplace mobility network. Duri helps colleagues unlock unused commute capacity, share costs and reduce parking demand.",
      },
      { property: "og:title", content: "Free Corporate Carpool Program — Duri" },
      {
        property: "og:description",
        content:
          "Employee carpooling with verified colleagues, live tracking and less parking pressure.",
      },
    ],
    links: [{ rel: "canonical", href: "/corporate-carpool" }],
  }),
  component: Corporate,
});

const faqs = [
  {
    q: "What does the Corporate Carpool program include?",
    a: "Duri helps your team set up employee carpool matching on office corridors, with verified colleagues, live tracking for supported trips and shared commute costs between participants.",
  },
  {
    q: "Does it cost the employer anything?",
    a: "The Corporate Carpool program is offered free to participating organisations. Commuters share travel costs between themselves.",
  },
  {
    q: "Who typically owns this internally?",
    a: "HR, workplace experience, sustainability or ESG, and admin or facilities teams, usually with support from business leadership.",
  },
];

function Corporate() {
  const [consent, setConsent] = useState(false);

  return (
    <>
      <Breadcrumbs items={[{ label: "Corporate Carpool" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <FlowChip flow="host">
              <Building2 aria-hidden="true" className="size-3.5" /> For employers
            </FlowChip>
            <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
              Free Corporate Carpool Program
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Turn the journeys employees already make into a trusted workplace mobility network.
              Unlock empty seats, share to save and reduce demand without adding a shuttle fleet.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                {
                  icon: Wallet,
                  title: "Employee commute savings",
                  body: "Colleagues share fuel and toll costs on trips they already make.",
                },
                {
                  icon: Users,
                  title: "Verified colleagues",
                  body: "Commute matching prioritises verified users on your office corridors.",
                },
                {
                  icon: ParkingCircle,
                  title: "Lower parking demand",
                  body: "Shared cars mean fewer vehicles arriving at the same campus.",
                },
                {
                  icon: Leaf,
                  title: "Sustainability & CSR",
                  body: "Shared mobility supports commute-related sustainability reporting.",
                },
                {
                  icon: Smile,
                  title: "Better employee experience",
                  body: "Predictable, less stressful commutes with familiar co-travellers.",
                },
                {
                  icon: Building2,
                  title: "Multi-site friendly",
                  body: "Set up corridors per office location and shift timing.",
                },
              ].map((c) => (
                <article
                  key={c.title}
                  className="rounded-xl border border-host-border bg-host-soft p-5"
                >
                  <c.icon aria-hidden="true" className="size-6 text-host" />
                  <h2 className="mt-3 font-semibold">{c.title}</h2>
                  <p className="mt-2 text-sm">{c.body}</p>
                </article>
              ))}
            </div>

            <Disclaimer>
              Any savings example shown by Duri is illustrative and depends on assumptions such as
              route distance, fuel price, vehicle mileage, tolls and occupancy. Duri does not
              publish guaranteed savings, participation rates or emission-reduction claims.
            </Disclaimer>
          </div>

          <form
            aria-labelledby="lead-title"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Thanks — your interest has been noted.", {
                description: "No enquiry backend is connected in this preview yet.",
              });
            }}
            className="rounded-2xl border border-border bg-card p-6 shadow-raised lg:sticky lg:top-24"
          >
            <h2 id="lead-title" className="text-xl font-bold">
              Bring Duri to Your Office
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Tell us about your office commute and our team will follow up.
            </p>

            <div className="mt-5 grid gap-4">
              <div>
                <Label htmlFor="c-name">Name</Label>
                <Input id="c-name" required autoComplete="name" className="mt-1.5 h-11" />
              </div>
              <div>
                <Label htmlFor="c-email">Work email</Label>
                <Input
                  id="c-email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label htmlFor="c-company">Company</Label>
                <Input
                  id="c-company"
                  required
                  autoComplete="organization"
                  className="mt-1.5 h-11"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="c-phone">Phone (optional)</Label>
                  <Input id="c-phone" type="tel" autoComplete="tel" className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="c-count">Employees</Label>
                  <Input id="c-count" type="number" min={1} className="mt-1.5 h-11" />
                </div>
              </div>
              <div>
                <Label htmlFor="c-city">City</Label>
                <Input id="c-city" required className="mt-1.5 h-11" />
              </div>
              <div>
                <Label htmlFor="c-message">Message</Label>
                <Textarea id="c-message" rows={4} className="mt-1.5" />
              </div>
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="c-consent"
                  checked={consent}
                  onCheckedChange={(v) => setConsent(v === true)}
                  required
                />
                <Label htmlFor="c-consent" className="text-xs font-normal leading-relaxed">
                  I agree that Duri may contact me about the Corporate Carpool program and process
                  my details as described in the Privacy Policy.
                </Label>
              </div>
            </div>

            <Button
              type="submit"
              variant="host"
              size="lg"
              className="mt-6 w-full"
              disabled={!consent}
            >
              Bring Duri to Your Office
            </Button>
          </form>
        </div>
      </Section>

      <Section tone="surface" labelledBy="rollout">
        <SectionHeading
          id="rollout"
          eyebrow="How rollout works"
          title="Four steps to a working office carpool"
          flow="host"
        />
        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {[
            "Share your office locations, shift timings and main commute corridors.",
            "Duri prepares commute setup guidance for employees on those corridors.",
            "Employees set their schedule once as Guests or Hosts.",
            "Recurring matches form on each corridor; participants share travel costs.",
          ].map((s, i) => (
            <li key={s} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <span className="flex size-8 items-center justify-center rounded-full bg-host font-bold text-host-foreground">
                {i + 1}
              </span>
              <p className="mt-3 text-sm text-muted-foreground">{s}</p>
            </li>
          ))}
        </ol>
      </Section>

      <FaqSection faqs={faqs} title="Corporate Carpool — FAQs" id="corp-faqs" />
    </>
  );
}
