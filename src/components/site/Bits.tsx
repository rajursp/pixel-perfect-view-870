import type { ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, Smartphone, Info } from "lucide-react";
import faqHelpIllustration from "@/assets/faq-help-illustration.jpg";
import { cn } from "@/lib/utils";
import { breadcrumbSchema } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Flow = "guest" | "host" | "rides" | "commute" | "neutral";

const flowChip: Record<Flow, string> = {
  guest: "bg-guest-soft text-guest-foreground border-guest-border",
  host: "bg-host-soft text-host border-host-border",
  rides: "bg-rides-soft text-rides border-rides-border",
  commute: "bg-commute-soft text-commute border-rides-border",
  neutral: "bg-muted text-muted-foreground border-border",
};

export function FlowChip({ flow = "neutral", children }: { flow?: Flow; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
        flowChip[flow],
      )}
    >
      {children}
    </span>
  );
}

export function Section({
  children,
  className,
  tone = "default",
  id,
  labelledBy,
  image,
  imageAlt = "",
  reveal = true,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "surface" | "ink";
  id?: string;
  labelledBy?: string;
  /** Optional low-opacity backdrop photo that adds contrast and depth. */
  image?: string;
  imageAlt?: string;
  reveal?: boolean;
}) {
  const body = reveal ? <Reveal>{children}</Reveal> : children;

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      {...(!image && tone !== "ink" ? { "data-tone": tone } : {})}
      className={cn(
        "relative isolate py-14 md:py-28",
        tone === "ink" && "ink-panel",
        image && "overflow-hidden bg-surface",
        className,
      )}
    >
      {image ? (
        <>
          <img
            src={image}
            alt={imageAlt}
            aria-hidden={imageAlt ? undefined : true}
            loading="lazy"
            className="absolute inset-0 -z-10 size-full object-cover opacity-60 slow-zoom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/20"
          />
        </>
      ) : null}
      <div className="container-duri">{body}</div>
    </section>
  );
}

/** Full-bleed contrast band with a background photograph, Apple-keynote style. */
export function ImageBand({
  image,
  alt,
  children,
  className,
  id,
  labelledBy,
  align = "center",
}: {
  image: string;
  alt: string;
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  align?: "center" | "left";
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative isolate overflow-hidden bg-footer", className)}
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover slow-zoom"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-footer/45 via-footer/30 to-footer/50"
      />
      <div
        className={cn(
          "container-duri relative py-24 text-footer-foreground md:py-36",
          align === "center" && "text-center",
        )}
      >
        <div className={cn(align === "center" && "mx-auto max-w-3xl")}>{children}</div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  flow = "neutral",
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  flow?: Flow;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <FlowChip flow={flow}>{eyebrow}</FlowChip> : null}
      <h2 id={id} className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg text-muted-foreground md:text-xl">{description}</p>
      ) : null}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-surface">
      <JsonLd data={breadcrumbSchema(items, pathname)} />
      <ol className="container-duri flex flex-wrap items-center gap-1 py-3 text-xs text-muted-foreground">
        <li>
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRight aria-hidden="true" className="size-3.5" />
            {item.to ? (
              <Link to={item.to} className="hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function AnswerBlock({ question, children }: { question: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <h3 className="text-base font-semibold">{question}</h3>
      <div className="mt-2 text-sm text-muted-foreground">{children}</div>
    </div>
  );
}

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  id = "faqs",
  eyebrow = "Answers",
  children,
}: {
  faqs: { q: string; a: string }[];
  title?: string;
  id?: string;
  eyebrow?: string;
  /** Optional links shown under the questions, such as a link to more help. */
  children?: ReactNode;
}) {
  return (
    <Section
      tone="surface"
      id={id}
      labelledBy={`${id}-title`}
      reveal={false}
      className="py-8! md:py-10!"
    >
      {/* The whole section starts closed to keep pages short; it opens on tap. */}
      <details className="group" data-testid="faq-section">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <div className="min-w-0">
            <FlowChip>{eyebrow}</FlowChip>
            <h2
              id={`${id}-title`}
              className="mt-3 text-2xl font-extrabold tracking-tight md:text-4xl"
            >
              {title}
            </h2>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card shadow-card">
            <ChevronDown
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-open:rotate-180"
            />
          </span>
        </summary>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1fr_0.7fr]">
          <div className="min-w-0">
            <Accordion type="single" collapsible>
              {faqs.map((f) => (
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
            {children ? <div className="mt-6">{children}</div> : null}
          </div>
          <img
            src={faqHelpIllustration}
            alt=""
            aria-hidden="true"
            width={1024}
            height={1024}
            loading="lazy"
            data-testid="faq-image"
            className="mx-auto hidden w-full max-w-xs rounded-2xl lg:block"
          />
        </div>
      </details>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </Section>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Static, developer-authored structured data only — never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function PhoneMockup({
  title,
  lines,
  flow = "host",
}: {
  title: string;
  lines: string[];
  flow?: Flow;
}) {
  return (
    <div className="mx-auto w-full max-w-[260px] rounded-[2rem] border-4 border-primary bg-primary p-1.5 shadow-raised">
      <div className="rounded-[1.6rem] bg-background p-4">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-border" />
        <FlowChip flow={flow}>Duri app</FlowChip>
        <h3 className="mt-3 text-sm font-semibold">{title}</h3>
        <ul className="mt-3 space-y-2">
          {lines.map((l) => (
            <li key={l} className="rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted-foreground">
              {l}
            </li>
          ))}
        </ul>
        <div className="mt-4 h-9 rounded-lg bg-host" aria-hidden="true" />
      </div>
    </div>
  );
}

export function AppPromo({
  heading = "Get alerts, live trip updates and Host tools in the app",
  body = "Web is enough to search and book a supported ride. The Duri app adds push notifications, ride alerts, live trip communication and app-first Host actions.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <Section labelledBy="app-promo-title">
      <div className="grid items-center gap-10 rounded-2xl border border-border bg-surface p-8 md:grid-cols-2 md:p-12">
        <div>
          <FlowChip flow="host">Duri app</FlowChip>
          <h2 id="app-promo-title" className="mt-4 text-3xl font-bold">
            {heading}
          </h2>
          <p className="mt-3 text-muted-foreground">{body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="host" size="lg">
              <Link to="/download-app">
                <Smartphone aria-hidden="true" /> Download the Duri app
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/find-a-ride">Continue on web</Link>
            </Button>
          </div>
        </div>
        <PhoneMockup
          title="Trip updates"
          lines={["Host is 4 minutes away", "Live tracking active for this trip", "Message your Host"]}
        />
      </div>
    </Section>
  );
}

export function Disclaimer({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 flex gap-2 rounded-lg border border-border bg-muted p-3 text-xs text-muted-foreground">
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
