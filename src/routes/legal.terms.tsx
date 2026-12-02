import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, Section } from "@/components/site/Bits";

export const Route = createFileRoute("/legal/terms")({
  head: () => withSeo("/legal/terms", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Terms & Conditions | Duri" },
      {
        name: "description",
        content:
          "The Terms & Conditions for the Duri site and app: Host and Guest roles, ride sharing as private cost contribution, accounts and governing law.",
      },
      { property: "og:title", content: "Duri Terms & Conditions" },
      { property: "og:description", content: "Conditions of use for the Duri site and app." },
    ],
    links: [{ rel: "canonical", href: "/legal/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Legal & Compliance", to: "/legal" }, { label: "Terms & Conditions" }]} />
      <Section labelledBy="page-title">
        <div className="max-w-3xl">
          <h1 id="page-title" className="text-4xl font-extrabold">
            Terms &amp; Conditions
          </h1>

          <div className="mt-6 rounded-xl border border-border bg-surface p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide">
              Plain-language summary — not a substitute for the legal terms
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Duri operates a site and app where Hosts share empty seats and Guests travel as co-travellers.</li>
              <li>Amounts paid by Guests are a contribution towards travel costs, not a commercial fare.</li>
              <li>You need an account and must accept these conditions to use Duri.</li>
              <li>Indian law applies and Telangana courts have jurisdiction.</li>
            </ul>
          </div>

          <div className="prose mt-10 max-w-none text-sm leading-relaxed text-foreground">
            <h2 className="text-xl font-bold">1. Definitions</h2>
            <p className="mt-2 text-muted-foreground">
              "Duri" refers to the Duri site and app. "Host" means a vehicle owner or ride giver who
              offers seats in a private vehicle. "Guest" means a co-traveller who occupies a seat
              offered by a Host. "Ride" means a journey published by a Host on Duri.
            </p>

            <h2 className="mt-8 text-xl font-bold">2. Nature of the service</h2>
            <p className="mt-2 text-muted-foreground">
              Duri facilitates ride sharing and cost contribution between private individuals. Rides
              published on Duri constitute private cost sharing between co-travellers and are not
              commercial hire, taxi services or profit-making transport operations.
            </p>

            <h2 className="mt-8 text-xl font-bold">3. User accounts and acceptance</h2>
            <p className="mt-2 text-muted-foreground">
              Use of Duri requires registration of a user account and acceptance of these conditions.
              Users are responsible for the accuracy of the information they provide and for the
              security of their account credentials.
            </p>

            <h2 className="mt-8 text-xl font-bold">4. Governing law and jurisdiction</h2>
            <p className="mt-2 text-muted-foreground">
              These conditions are governed by the laws of India. The courts at Telangana shall have
              jurisdiction over any dispute arising in connection with the use of Duri.
            </p>

            <h2 className="mt-8 text-xl font-bold">5. Remaining clauses</h2>
            <p className="mt-2 text-muted-foreground">
              The complete Terms &amp; Conditions text supplied by Duri's legal team must be published
              in full in this section before launch. This page reproduces only the clauses supplied so
              far and must not be treated as the complete agreement.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
