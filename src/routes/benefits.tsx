import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Car, Check, Leaf, UserRound, type LucideIcon } from "lucide-react";
import { AppPromo, Breadcrumbs, FlowChip, Section, SectionHeading } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/benefits")({
  head: () => withSeo("/benefits", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Duri Benefits — Share to Save for Guests, Hosts and Companies" },
      {
        name: "description",
        content:
          "How Duri benefits Guests, Hosts, employers and the city: shared travel costs, verified co-travellers, fewer empty seats and less traffic.",
      },
      { property: "og:title", content: "Duri Benefits" },
      {
        property: "og:description",
        content:
          "The benefits of sharing rides with Duri for Guests, Hosts, companies and the city.",
      },
    ],
    links: [{ rel: "canonical", href: "/benefits" }],
  }),
  component: BenefitsPage,
});

type Group = {
  icon: LucideIcon;
  title: string;
  intro: string;
  points: string[];
  cta: { label: string; to: "/find-a-ride" | "/host" | "/corporate-carpool" | "/daily-commute" };
};

const groups: Group[] = [
  {
    icon: UserRound,
    title: "For Guests",
    intro: "Join a journey that is already going your way.",
    points: [
      "Contribute to the travel cost instead of paying for a whole vehicle",
      "Travel with Hosts who are verified in the app",
      "Booking updates, reminders and live tracking in the app",
      "Message co-travellers and call your Host while you wait",
    ],
    cta: { label: "Find a Ride", to: "/find-a-ride" },
  },
  {
    icon: Car,
    title: "For Hosts",
    intro: "Fill the empty seats on a trip you were making anyway.",
    points: [
      "Share fuel and toll costs with your Guests",
      "One-time online verification, about 2 minutes",
      "Choose who travels: accept instantly or approve each request",
      "Onboard Guests with a QR code and manage the trip in the app",
    ],
    cta: { label: "Share a Ride", to: "/host" },
  },
  {
    icon: Building2,
    title: "For Companies",
    intro: "A free* (Limited time only) carpool program for your employees.",
    points: [
      "₹0* setup for employers (Limited time only)",
      "Colleagues carpool with verified colleagues",
      "Reduced parking pressure near offices",
      "A credible green-mobility story for CSR",
    ],
    cta: { label: "Corporate Carpool", to: "/corporate-carpool" },
  },
  {
    icon: Leaf,
    title: "For the City",
    intro: "Fewer vehicles carrying more people.",
    points: [
      "Less peak-hour traffic on busy corridors",
      "Lower emissions per person travelling",
      "Better use of seats already on the road",
      "Stronger communities on shared routes",
    ],
    cta: { label: "Daily Commute", to: "/daily-commute" },
  },
];

function BenefitsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Duri Benefits" }]} />
      <Section labelledBy="page-title">
        <FlowChip flow="neutral">Duri Benefits</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          Share to save. Everyone benefits.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Duri unlocks unused transportation capacity. Here is what that means for Guests, Hosts,
          companies and the city.
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {groups.map(({ icon: Icon, title, intro, points, cta }) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-card"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-guest-soft text-guest">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h2 className="text-2xl font-bold">{title}</h2>
              </div>
              <p className="mt-3 text-muted-foreground">{intro}</p>
              <ul className="mt-5 space-y-3 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-guest" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-6 self-start">
                <Link to={cta.to}>{cta.label}</Link>
              </Button>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="calc-title">
        <SectionHeading
          id="calc-title"
          title="See what sharing could save you"
          description="Estimate your own commute costs with the Commute Calculator."
        />
        <Button asChild variant="guest" className="mt-6">
          <Link to="/commute-calculator">Open Commute Calculator</Link>
        </Button>
      </Section>

      <AppPromo />
    </>
  );
}
