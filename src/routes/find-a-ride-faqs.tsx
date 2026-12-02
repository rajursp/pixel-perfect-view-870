import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs, FlowChip, JsonLd, Section, SectionHeading } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { allFindRideFaqs, findRideFaqGroups } from "@/lib/find-ride-faqs";

const title = "Find a Ride FAQs — Duri Ridesharing App Questions Answered";
const description =
  "Find a Ride answers on Duri: AI ride search, booking by Ride ID, seat selection, verified Hosts, in-app payment, trip insurance and cancellation.";

export const Route = createFileRoute("/find-a-ride-faqs")({
  head: () => withSeo("/find-a-ride-faqs", {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: "Find a Ride FAQs | Duri" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/find-a-ride-faqs" }],
  }),
  component: FindARideFaqs,
});

function FindARideFaqs() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Find a Ride", to: "/find-a-ride" }, { label: "Find a Ride FAQs" }]}
      />

      <Section labelledBy="page-title">
        <FlowChip flow="guest">Guest help</FlowChip>
        <h1 id="page-title" className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
          Find a Ride FAQs
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Everything about finding and booking a seat on Duri — the four ways to search, how rides
          get confirmed, seat and pickup choices, verified Hosts, in-app chat and payment, trip
          insurance, cancellation etiquette and recurring daily commutes.
        </p>

        <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-3">
          {findRideFaqGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-card transition-all duration-500 hover:-translate-y-0.5 hover:bg-accent"
            >
              {g.title}
            </a>
          ))}
        </nav>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="guest">
            <Link to="/find-a-ride">Find a ride now</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/help">Contact support</Link>
          </Button>
        </div>
      </Section>

      {findRideFaqGroups.map((group, i) => (
        <Section
          key={group.id}
          id={group.id}
          tone={i % 2 === 0 ? "surface" : "default"}
          labelledBy={`${group.id}-title`}
        >
          <SectionHeading
            id={`${group.id}-title`}
            eyebrow={`Answers ${i + 1}/${findRideFaqGroups.length}`}
            title={group.title}
            description={group.blurb}
          />
          <Accordion type="single" collapsible className="mt-8 max-w-3xl">
            {group.faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>
      ))}

      <Section tone="ink" labelledBy="faq-cta">
        <h2 id="faq-cta" className="text-3xl font-extrabold tracking-tight">
          Still have a question?
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Reach the Duri support team between 8 AM and 10 PM IST, or get the app for booking
          notifications, Host approvals and AI ride search.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="guest">
            <Link to="/help">Help &amp; Support</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/download-app">Get the Duri app</Link>
          </Button>
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          name: "Find a Ride FAQs — Duri",
          mainEntity: allFindRideFaqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
