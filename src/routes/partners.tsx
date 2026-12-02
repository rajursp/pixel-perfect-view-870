import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, Leaf, Presentation } from "lucide-react";
import { GreenMobilityTopic } from "@/components/site/GreenMobilityTopic";

export const Route = createFileRoute("/partners")({
  head: () => withSeo("/partners", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Duri Partners — Promote Shared Travel With Us" },
      {
        name: "description",
        content:
          "Partner with Duri to bring trusted carpooling to your employees or community. The Corporate Carpool program is free* (Limited time only) for employers.",
      },
      { property: "og:title", content: "Duri Partners" },
      {
        property: "og:description",
        content: "How companies and communities partner with Duri for greener commutes.",
      },
    ],
    links: [{ rel: "canonical", href: "/partners" }],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <GreenMobilityTopic
      label="Partners"
      title="Partner with Duri for greener commutes"
      intro="Partners are companies and communities that encourage their people to share rides. Duri helps you launch, at no cost* to the employer (Limited time only)."
      cards={[
        {
          icon: Building2,
          title: "Who can partner",
          points: [
            "Employers of any size",
            "Tech parks and campuses",
            "Communities with shared routes",
          ],
        },
        {
          icon: Presentation,
          title: "What Duri brings",
          points: [
            "On-site presentation",
            "Exclusive employee webinar",
            "Personal assistance for your teams",
          ],
        },
        {
          icon: Leaf,
          title: "What partners gain",
          points: [
            "₹0* setup for employers (Limited time only)",
            "Reduced parking pressure near offices",
            "A credible green-mobility story for CSR",
          ],
        },
      ]}
      cta={{ label: "Become a partner", to: "/corporate-carpool", hash: "lets-talk" }}
      secondaryCta={{ label: "About Corporate Carpool", to: "/corporate-carpool" }}
    />
  );
}
