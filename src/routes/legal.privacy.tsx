import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, Section } from "@/components/site/Bits";

export const Route = createFileRoute("/legal/privacy")({
  head: () => withSeo("/legal/privacy", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Privacy Policy | Duri" },
      {
        name: "description",
        content:
          "How Duri handles personal data, verification documents, location sharing and consent, plus your privacy controls and the account deletion pathway.",
      },
      { property: "og:title", content: "Duri Privacy Policy" },
      { property: "og:description", content: "Data handling, location consent and privacy controls at Duri." },
    ],
    links: [{ rel: "canonical", href: "/legal/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Legal & Compliance", to: "/legal" }, { label: "Privacy Policy" }]} />
      <Section labelledBy="page-title">
        <div className="max-w-3xl">
          <h1 id="page-title" className="text-4xl font-extrabold">
            Privacy Policy
          </h1>

          <div className="mt-6 rounded-xl border border-border bg-surface p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide">
              Plain-language summary — not a substitute for the legal terms
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Duri collects the data needed to operate rides, verification and support.</li>
              <li>Location sharing requires explicit consent and is limited to authorized trip participants.</li>
              <li>Identity document values are never displayed in public profiles.</li>
              <li>You can request deletion of your account and associated data.</li>
            </ul>
          </div>

          <div className="mt-10 space-y-8 text-sm leading-relaxed">
            <section>
              <h2 className="text-xl font-bold">Data Duri processes</h2>
              <p className="mt-2 text-muted-foreground">
                Account details, verification records where applicable, ride and booking records,
                trip communication metadata, support requests, and device information required to
                deliver notifications.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Location and tracking</h2>
              <p className="mt-2 text-muted-foreground">
                Location access requires explicit consent. Continuous location is not exposed outside
                the authorized participants of an active trip, and tracking is available only for
                supported trips.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Sensitive identifiers</h2>
              <p className="mt-2 text-muted-foreground">
                Identity, licence and vehicle document values are masked in the interface, are not
                included in analytics events, and are not shown in public profiles.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Your controls</h2>
              <p className="mt-2 text-muted-foreground">
                You can review your profile data, manage consent for location access, and request
                deletion of your account and associated data through the account deletion pathway.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold">Complete policy</h2>
              <p className="mt-2 text-muted-foreground">
                The complete Privacy Policy text supplied by Duri's legal team must be published in
                full in this section before launch.
              </p>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}
