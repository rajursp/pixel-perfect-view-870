import { Link } from "@tanstack/react-router";
import { Check, type LucideIcon } from "lucide-react";
import { AppPromo, Breadcrumbs, FlowChip, Section } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";

export type GreenMobilityCta = {
  label: string;
  to: "/corporate-carpool" | "/benefits" | "/download-app" | "/commute-calculator";
  hash?: string;
};

export type GreenMobilityTopicProps = {
  label: string;
  title: string;
  intro: string;
  cards: { icon: LucideIcon; title: string; points: string[] }[];
  cta: GreenMobilityCta;
  secondaryCta?: GreenMobilityCta;
};

/** Shared layout for the Green Mobility pages (Partners, Rewards, Members, Admin). */
export function GreenMobilityTopic({
  label,
  title,
  intro,
  cards,
  cta,
  secondaryCta,
}: GreenMobilityTopicProps) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Green Mobility", to: "/green-mobility" }, { label }]} />
      <Section labelledBy="page-title">
        <FlowChip flow="neutral">Green Mobility · {label}</FlowChip>
        <h1 id="page-title" className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="guest">
            <Link to={cta.to} {...(cta.hash ? { hash: cta.hash } : {})}>
              {cta.label}
            </Link>
          </Button>
          {secondaryCta ? (
            <Button asChild variant="outline">
              <Link
                to={secondaryCta.to}
                {...(secondaryCta.hash ? { hash: secondaryCta.hash } : {})}
              >
                {secondaryCta.label}
              </Link>
            </Button>
          ) : null}
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map(({ icon: Icon, title: cardTitle, points }) => (
            <li
              key={cardTitle}
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-guest-soft text-guest">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{cardTitle}</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-guest" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
      <AppPromo />
    </>
  );
}
