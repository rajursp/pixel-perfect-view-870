import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, LifeBuoy, Users } from "lucide-react";
import { GreenMobilityTopic } from "@/components/site/GreenMobilityTopic";

export const Route = createFileRoute("/admin")({
  head: () => withSeo("/admin", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Duri Admin — For Carpool Program Coordinators" },
      {
        name: "description",
        content:
          "For coordinators who run a Duri carpool program for their company or community. Talk to Duri to get your program set up.",
      },
      { property: "og:title", content: "Duri Admin" },
      {
        property: "og:description",
        content: "How program coordinators set up and run carpooling with Duri.",
      },
    ],
    links: [{ rel: "canonical", href: "/admin" }],
  }),
  component: AdminPage,
});

function AdminPage() {
  return (
    <GreenMobilityTopic
      label="Admin"
      title="For program coordinators"
      intro="Admins are the coordinators who run a carpool program for their company or community. Duri sets it up with you."
      cards={[
        {
          icon: ClipboardList,
          title: "Getting started",
          points: [
            "Tell us about your company",
            "Agree a launch plan with Duri",
            "₹0* setup for employers (Limited time only)",
          ],
        },
        {
          icon: Users,
          title: "Bringing people in",
          points: [
            "On-site presentation for your teams",
            "Exclusive employee webinar",
            "Colleagues join through the Duri app",
          ],
        },
        {
          icon: LifeBuoy,
          title: "Ongoing support",
          points: [
            "Personal assistance from Duri",
            "Help for employees getting verified",
            "One point of contact for your program",
          ],
        },
      ]}
      cta={{ label: "Talk to us", to: "/corporate-carpool", hash: "lets-talk" }}
      secondaryCta={{ label: "About Corporate Carpool", to: "/corporate-carpool" }}
    />
  );
}
