import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Car, Smartphone, UserRound } from "lucide-react";
import { GreenMobilityTopic } from "@/components/site/GreenMobilityTopic";

export const Route = createFileRoute("/members")({
  head: () => withSeo("/members", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Duri Members — Guests and Hosts Who Share to Save" },
      {
        name: "description",
        content:
          "Duri members are the Guests and Hosts who make up the community mobility network. Join through the Duri app.",
      },
      { property: "og:title", content: "Duri Members" },
      { property: "og:description", content: "Who Duri members are and how to join the network." },
    ],
    links: [{ rel: "canonical", href: "/members" }],
  }),
  component: MembersPage,
});

function MembersPage() {
  return (
    <GreenMobilityTopic
      label="Members"
      title="The people who share to save"
      intro="Members are the Guests and Hosts who make up the Duri network. Joining happens in the Duri app."
      cards={[
        {
          icon: UserRound,
          title: "Guests",
          points: [
            "Find a seat on a journey going your way",
            "Booking updates, reminders and live tracking",
            "Message co-travellers and call your Host",
          ],
        },
        {
          icon: Car,
          title: "Hosts",
          points: [
            "Share a Ride on a trip you already make",
            "Verify identity, vehicle and licence once",
            "Choose who travels with you",
          ],
        },
        {
          icon: Smartphone,
          title: "How to join",
          points: [
            "Download the Duri app",
            "Complete the one-time verification",
            "Find or share your first ride",
          ],
        },
      ]}
      cta={{ label: "Join in the app", to: "/download-app" }}
      secondaryCta={{ label: "See Duri benefits", to: "/benefits" }}
    />
  );
}
