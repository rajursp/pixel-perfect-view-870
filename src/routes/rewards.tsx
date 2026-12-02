import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Leaf, ShieldCheck, Wallet } from "lucide-react";
import { GreenMobilityTopic } from "@/components/site/GreenMobilityTopic";

export const Route = createFileRoute("/rewards")({
  head: () => withSeo("/rewards", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Duri Rewards — What Sharing Gives Back" },
      {
        name: "description",
        content:
          "The rewards of sharing rides on Duri: shared travel costs, a stronger trust profile and cleaner journeys.",
      },
      { property: "og:title", content: "Duri Rewards" },
      {
        property: "og:description",
        content: "What Guests and Hosts get back when they share to save.",
      },
    ],
    links: [{ rel: "canonical", href: "/rewards" }],
  }),
  component: RewardsPage,
});

function RewardsPage() {
  return (
    <GreenMobilityTopic
      label="Rewards"
      title="Sharing gives back"
      intro="Every shared seat rewards the people in the car and the city around them. Share to save."
      cards={[
        {
          icon: Wallet,
          title: "Shared cost",
          points: [
            "Guests contribute instead of paying for a whole vehicle",
            "Hosts share fuel and toll costs",
            "Estimate your own numbers in the calculator",
          ],
        },
        {
          icon: ShieldCheck,
          title: "Trust",
          points: [
            "One-time verification in the app",
            "Completing it keeps your secure score high",
            "Travel with verified co-travellers",
          ],
        },
        {
          icon: Leaf,
          title: "A cleaner journey",
          points: [
            "Fewer vehicles for the same trips",
            "Lower emissions per person travelling",
            "Less peak-hour traffic on busy corridors",
          ],
        },
      ]}
      cta={{ label: "See Duri benefits", to: "/benefits" }}
      secondaryCta={{ label: "Open Commute Calculator", to: "/commute-calculator" }}
    />
  );
}
