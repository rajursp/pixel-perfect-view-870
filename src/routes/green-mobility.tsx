import { createFileRoute, Link } from "@tanstack/react-router";
import { Gift, Handshake, Settings2, Users, type LucideIcon } from "lucide-react";
import { AppPromo, Breadcrumbs, FlowChip, Section } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/green-mobility")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Green Mobility — Partners, Rewards, Members & Admin | Duri" },
      {
        name: "description",
        content:
          "Duri's green mobility community: partners who promote shared travel, the rewards of sharing, verified members and program administrators.",
      },
      { property: "og:title", content: "Duri Green Mobility" },
      {
        property: "og:description",
        content: "Partners, rewards, members and admin in the Duri community mobility network.",
      },
    ],
    links: [{ rel: "canonical", href: "/green-mobility" }],
  }),
  component: GreenMobilityPage,
});

type Block = {
  id: string;
  icon: LucideIcon;
  title: string;
  body: string;
  cta: { label: string; to: "/corporate-carpool" | "/benefits" | "/download-app"; hash?: string };
};

const blocks: Block[] = [
  {
    id: "partners",
    icon: Handshake,
    title: "Partners",
    body: "Companies and communities that encourage their people to share rides with Duri. The Corporate Carpool program is free for employers.",
    cta: { label: "Become a partner", to: "/corporate-carpool", hash: "lets-talk" },
  },
  {
    id: "rewards",
    icon: Gift,
    title: "Rewards",
    body: "Every shared seat is rewarded with a shared cost, less traffic and a cleaner journey for everyone on the route.",
    cta: { label: "See Duri benefits", to: "/benefits" },
  },
  {
    id: "members",
    icon: Users,
    title: "Members",
    body: "Guests and Hosts who join the network through the Duri app. Hosts verify their identity, vehicle and driving licence once.",
    cta: { label: "Join in the app", to: "/download-app" },
  },
  {
    id: "admin",
    icon: Settings2,
    title: "Admin",
    body: "For coordinators who run a carpool program for their company or community. Talk to us to get your program set up.",
    cta: { label: "Talk to us", to: "/corporate-carpool", hash: "lets-talk" },
  },
];

function GreenMobilityPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Green Mobility" }]} />
      <Section labelledBy="page-title">
        <FlowChip flow="neutral">Green Mobility</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          Greener travel, built together
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Green mobility on Duri is a community effort: partners, members and coordinators filling
          seats that would otherwise travel empty.
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {blocks.map(({ id, icon: Icon, title, body, cta }) => (
            <li
              key={id}
              id={id}
              className="flex scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-7 shadow-card"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-guest-soft text-guest">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h2 className="text-2xl font-bold">{title}</h2>
              </div>
              <p className="mt-3 text-muted-foreground">{body}</p>
              <Button asChild variant="outline" className="mt-6 self-start">
                <Link to={cta.to} {...(cta.hash ? { hash: cta.hash } : {})}>
                  {cta.label}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </Section>
      <AppPromo />
    </>
  );
}
