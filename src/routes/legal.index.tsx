import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs, FlowChip, Section } from "@/components/site/Bits";

export const Route = createFileRoute("/legal/")({
  head: () => withSeo("/legal", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Legal & Compliance — Terms, Privacy & Policies | Duri" },
      {
        name: "description",
        content:
          "Duri legal hub: Terms & Conditions, Privacy Policy, Cancellation Policy, payment terms, trip insurance, grievance reporting and account deletion.",
      },
      { property: "og:title", content: "Duri Legal & Compliance" },
      {
        property: "og:description",
        content: "Terms, privacy, cancellation, payment terms, insurance and grievance pathways.",
      },
    ],
    links: [{ rel: "canonical", href: "/legal" }],
  }),
  component: LegalHub,
});

const docs = [
  { t: "Terms & Conditions", b: "The conditions governing use of the Duri site and app by Hosts and Guests.", to: "/legal/terms" },
  { t: "Privacy Policy", b: "What data Duri collects, how it is used, and the controls available to you.", to: "/legal/privacy" },
  { t: "Cancellation Policy", b: "How cancellations by Guests and Hosts are handled.", to: "/legal/cancellation" },
];

const pending = [
  { id: "payment-terms", t: "Payment Terms & Conditions", b: "Terms covering cost contribution handling and payment processing." },
  { id: "trip-insurance", t: "Trip Insurance", b: "Where trip insurance applies and what it covers." },
  { id: "account-deletion", t: "Account Deletion", b: "How to request deletion of your Duri account and associated data." },
  { id: "grievance", t: "Grievance / Report an Issue", b: "The pathway for raising a formal grievance about a ride or user." },
];

function LegalHub() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Legal & Compliance" }]} />
      <Section labelledBy="page-title">
        <FlowChip flow="neutral">Legal &amp; Compliance</FlowChip>
        <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
          Legal &amp; compliance hub
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Duri's authoritative policy documents. Use of the Duri site and app is governed by the laws
          of India, with jurisdiction in Telangana.
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {docs.map((d) => (
            <li key={d.t}>
              <Link
                to={d.to}
                className="block h-full rounded-xl border border-border bg-card p-6 shadow-card hover:bg-accent"
              >
                <h2 className="font-semibold">{d.t}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{d.b}</p>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-xl font-bold">Documents to be published</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          These documents must be supplied by Duri's legal team before publication. Duri does not
          generate legal text.
        </p>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {pending.map((d) => (
            <li key={d.t} id={d.id} className="scroll-mt-24 rounded-xl border border-dashed border-border bg-surface p-6">
              <h3 className="font-semibold">{d.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d.b}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
