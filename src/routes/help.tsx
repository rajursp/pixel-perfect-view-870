import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Breadcrumbs, FaqSection, FlowChip, Section, SectionHeading } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { homeFaqs } from "@/lib/duri-data";
import heroImage from "@/assets/safety-wheel.jpg";

export const Route = createFileRoute("/help")({
  head: () => withSeo("/help", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Help & Support — Report an Issue or Raise a Grievance | Duri" },
      {
        name: "description",
        content:
          "Get help with a Duri ride, booking, account or verification. Report an issue with a ride ID, raise a grievance, or find answers to common questions.",
      },
      { property: "og:title", content: "Duri Help & Support" },
      {
        property: "og:description",
        content: "Support for rides, bookings, accounts and verification, plus the grievance pathway.",
      },
    ],
    links: [{ rel: "canonical", href: "/help" }],
  }),
  component: Help,
});

function Help() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Help" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <FlowChip flow="neutral">Help &amp; Support</FlowChip>
        <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
          How can we help?
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Report a problem with a ride, ask about your account or verification, or raise a formal
          grievance. Include the ride ID so your request keeps the trip context.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <form
            aria-labelledby="report-title"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Your request has been noted.", {
                description: "No support backend is connected in this preview yet.",
              });
            }}
            className="rounded-2xl border border-border bg-card p-6 shadow-raised"
          >
            <h2 id="report-title" className="text-xl font-bold">
              Report an issue or raise a grievance
            </h2>
            <div className="mt-5 grid gap-4">
              <div>
                <Label htmlFor="s-name">Name</Label>
                <Input id="s-name" required autoComplete="name" className="mt-1.5 h-11" />
              </div>
              <div>
                <Label htmlFor="s-email">Email</Label>
                <Input id="s-email" type="email" required autoComplete="email" className="mt-1.5 h-11" />
              </div>
              <div>
                <Label htmlFor="s-ride">Ride ID (optional)</Label>
                <Input id="s-ride" placeholder="DR-48211" className="mt-1.5 h-11" />
              </div>
              <div>
                <Label htmlFor="s-topic">Topic</Label>
                <Input id="s-topic" placeholder="Booking, safety, payment, account…" className="mt-1.5 h-11" />
              </div>
              <div>
                <Label htmlFor="s-details">What happened?</Label>
                <Textarea id="s-details" rows={5} required className="mt-1.5" />
              </div>
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full">
              Submit request
            </Button>
            <p className="mt-3 text-xs text-muted-foreground">
              Never include government ID numbers, card details or passwords in a support message.
            </p>
          </form>

          <div className="space-y-5">
            {[
              { t: "Ride & booking help", b: "Booking status, seat changes, cancellations and receipts.", to: "/my-rides", cta: "Open My Rides" },
              { t: "Safety & emergency", b: "Verification, tracking, in-route emergency calling to nearby police and hospitals, and reporting a user.", to: "/safety", cta: "Safety at Duri" },
              { t: "Hosting help", b: "Publishing rides, approvals, seats and cost contribution.", to: "/host", cta: "Host guide" },
              { t: "Legal, privacy & account deletion", b: "Terms, privacy, cancellation policy and deleting your account.", to: "/legal", cta: "Legal hub" },
            ].map((c) => (
              <article key={c.t} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h2 className="font-semibold">{c.t}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{c.b}</p>
                <Button asChild variant="outline" size="sm" className="mt-4">
                  <Link to={c.to}>{c.cta}</Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="surface" labelledBy="signin-title">
        <SectionHeading
          id="signin-title"
          title="Sign in &amp; account access"
          description="Account sign-in, OTP verification and profile management require a connected account system, which is not enabled in this preview."
        />
        <Button asChild variant="host" className="mt-6">
          <Link to="/download-app">Get the Duri app</Link>
        </Button>
      </Section>

      <FaqSection faqs={homeFaqs} title="Common questions" id="help-faqs" />
    </>
  );
}
