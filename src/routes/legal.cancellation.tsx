import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, Disclaimer, Section } from "@/components/site/Bits";

export const Route = createFileRoute("/legal/cancellation")({
  head: () => withSeo("/legal/cancellation", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Cancellation Policy | Duri" },
      {
        name: "description",
        content:
          "How Duri handles ride cancellations by Guests and Hosts, including notice, cost-contribution treatment and repeated cancellation conduct.",
      },
      { property: "og:title", content: "Duri Cancellation Policy" },
      { property: "og:description", content: "Cancellation handling for Guests and Hosts on Duri." },
    ],
    links: [{ rel: "canonical", href: "/legal/cancellation" }],
  }),
  component: Cancellation,
});

function Cancellation() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Legal & Compliance", to: "/legal" }, { label: "Cancellation Policy" }]} />
      <Section labelledBy="page-title">
        <div className="max-w-3xl">
          <h1 id="page-title" className="text-4xl font-extrabold">
            Cancellation Policy
          </h1>

          <div className="mt-10 space-y-8 text-sm leading-relaxed">
            <section>
              <h2 className="text-xl font-bold">Guest cancellations</h2>
              <p className="mt-2 text-muted-foreground">
                Guests should cancel a booked seat as early as possible so the Host can offer it to
                another co-traveller. Treatment of any cost contribution already made depends on the
                cancellation window applicable to the booking.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Host cancellations</h2>
              <p className="mt-2 text-muted-foreground">
                Hosts who can no longer make a published journey should cancel the ride and notify
                booked Guests promptly through the Duri app so Guests can find an alternative.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Repeated cancellations</h2>
              <p className="mt-2 text-muted-foreground">
                Repeated late cancellations affect the reliability of the community and may be
                reviewed under Duri's user conduct rules.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Daily commute cancellations</h2>
              <p className="mt-2 text-muted-foreground">
                Recurring commute participants should cancel or reschedule individual days in advance
                where the feature is supported, so the rest of the group can plan.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Complete policy</h2>
              <p className="mt-2 text-muted-foreground">
                The complete Cancellation Policy text, including specific cancellation windows and any
                applicable deductions, must be supplied by Duri and published in full here before
                launch.
              </p>
            </section>
          </div>

          <Disclaimer>
            This page does not state cancellation windows or amounts, because those must come from
            Duri's approved policy document rather than being inferred.
          </Disclaimer>
        </div>
      </Section>
    </>
  );
}
