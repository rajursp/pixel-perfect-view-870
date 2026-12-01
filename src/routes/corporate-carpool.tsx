import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Car,
  Check,
  Clock3,
  ExternalLink,
  Handshake,
  Headset,
  Leaf,
  MapPin,
  MessageSquareOff,
  MonitorPlay,
  Newspaper,
  ParkingCircle,
  Presentation,
  Quote,
  Route as RouteIcon,
  Smartphone,
  TrafficCone,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  Breadcrumbs,
  Disclaimer,
  FaqSection,
  FlowChip,
  Section,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { intercityRoutes } from "@/lib/duri-data";
import heroPhoto from "@/assets/hyderabad-roads.webp.asset.json";

export const Route = createFileRoute("/corporate-carpool")({
  head: () => ({
    meta: [
      { title: "Free Corporate Carpool Program for Employers | Duri" },
      {
        name: "description",
        content:
          "Smarter employee commutes at zero cost to your company. Verified colleagues, live GPS tracking, less parking pressure and support for CSR and ESG goals.",
      },
      { property: "og:title", content: "Free Corporate Carpool Program — Duri" },
      {
        property: "og:description",
        content:
          "Cyberabad Police are asking corporates to promote employee carpooling. Duri helps your office launch it free, with verified colleagues and live tracking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/corporate-carpool" }],
  }),
  component: Corporate,
});

const ENQUIRY_ANCHOR = "#lets-talk";

const heroPoints: { icon: LucideIcon; label: string }[] = [
  { icon: Wallet, label: "Up to ₹79,200 saved / year" },
  { icon: BadgeCheck, label: "Verified colleagues only" },
  { icon: MapPin, label: "Live GPS tracking" },
  { icon: Building2, label: "100% free for companies" },
  { icon: MessageSquareOff, label: "No WhatsApp groups needed" },
];

/** Figures reported by the press from Cyberabad Police and SCSC data. */
const cityFacts: { value: string; label: string }[] = [
  { value: "2.5M+", label: "vehicles and people move through 15 key IT locations every day" },
  { value: "6 lakh", label: "IT and ITeS employees work for the corporates police are engaging" },
  { value: "65%", label: "of JNTU–IKEA corridor commuters arrive within a 60–90 minute window" },
];

const policeAsks: { icon: LucideIcon; ask: string; duri: string }[] = [
  {
    icon: Users,
    ask: "Facilitate carpooling among staff",
    duri: "Duri matches verified colleagues travelling the same route — no group chats to manage.",
  },
  {
    icon: Car,
    ask: "Cut single-occupancy car trips",
    duri: "Hosts share the empty seats they already drive to work with, every weekday.",
  },
  {
    icon: Clock3,
    ask: "Align hybrid and shift schedules",
    duri: "Employees set office days and timings once; Duri matches only the days they travel.",
  },
  {
    icon: ParkingCircle,
    ask: "Ease gate and parking pressure",
    duri: "Fewer cars arriving at the same campus means less crowding at entries and parking.",
  },
];

const sources: { label: string; href: string }[] = [
  {
    label: "The Hindu — Only 2% commuters in Cyberabad’s IT hub take public transport",
    href: "https://www.thehindu.com/news/cities/Hyderabad/it-hubs-see-82-commute-by-personal-vehicles-just-2-use-public-transport/article71686991.ece",
  },
  {
    label: "Telangana Today — Cyberabad Police urge carpooling in the IT corridor",
    href: "https://telanganatoday.com/jntu-ikea-traffic-piles-up-within-90-minutes",
  },
  {
    label: "The Hans India — Cyberabad CP urges public transport and carpooling",
    href: "https://www.thehansindia.com/news/cities/hyderabad/cyberabad-cp-urges-citizens-to-use-public-transport-and-carpooling-1144844",
  },
];

const employeePoints = [
  "Share verified rides with colleagues only",
  "Live GPS tracking on every trip",
  "No chaotic WhatsApp groups",
  "Flexible Host or Guest roles",
];

const employerPoints = [
  "Free on-site presentation & webinar",
  "Less parking demand on campus",
  "Supports CSR & ESG reporting",
  "Happier, more affordable commuting",
];

const cityPoints = [
  "Reduced peak-hour congestion",
  "Lower fuel consumption citywide",
  "Cleaner air for everyone",
  "Scalable green mobility habit",
];

const assumptions = [
  "80 km round-trip daily office commute",
  "22 working days in a month",
  "Honda City class vehicle & typical fuel cost",
  "Host shares seats with verified Guests",
];

const impact: { icon: LucideIcon; title: string }[] = [
  { icon: Wallet, title: "Lower collective fuel and cab spend" },
  { icon: ParkingCircle, title: "Reduced parking pressure near offices" },
  { icon: Handshake, title: "Stronger colleague community on shared routes" },
  { icon: Leaf, title: "Credible CSR narrative around green mobility" },
];

const launchSteps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Presentation,
    title: "On-site presentation",
    body: "We visit your office and walk leadership and employees through how corporate carpool works.",
  },
  {
    icon: MonitorPlay,
    title: "Exclusive employee webinar",
    body: "A dedicated online session for your workforce covering app setup, safety and matching.",
  },
  {
    icon: Headset,
    title: "Personal assistance",
    body: "Our team follows up with calls so HR and early adopters get smooth, hands-on support.",
  },
];

const workplaces = [
  "Microsoft",
  "Infosys",
  "TCS",
  "Wipro",
  "Accenture",
  "Tech Mahindra",
  "Google",
  "Amazon",
];

const included = [
  "Program setup for your organisation",
  "On-site awareness presentation",
  "Employee webinar",
  "Ongoing onboarding assistance",
];

const faqs = [
  {
    q: "What does the Corporate Carpool program include?",
    a: "Program setup for your organisation, an on-site awareness presentation, an exclusive employee webinar and ongoing onboarding assistance. Employees then carpool with verified colleagues in the Duri app, with live GPS tracking.",
  },
  {
    q: "Does it cost the employer anything?",
    a: "No. The Corporate Carpool program is free for companies, with zero setup cost. Commuters share travel costs between themselves.",
  },
  {
    q: "Why are Hyderabad companies being asked to promote carpooling?",
    a: "Cyberabad Police and the Society for Cyberabad Security Council have reported that personal vehicles account for about 82% of commuter movement across key IT hubs while public transport carries about 2%, and have asked corporates to encourage shared commuting.",
  },
  {
    q: "Who typically owns this internally?",
    a: "HR, workplace experience, sustainability or ESG, and admin or facilities teams, usually with support from business leadership.",
  },
  {
    q: "How much can employees save?",
    a: "In an illustrative 80 km daily commute in a Honda City class car over 22 working days, a Guest saves about ₹7,920 a month and a Host is about ₹13,200 better off. Actual savings depend on distance, vehicle, occupancy and local fuel prices.",
  },
];

function TickList({ items, tone }: { items: string[]; tone: "host" | "guest" | "commute" }) {
  const color =
    tone === "host" ? "text-host" : tone === "guest" ? "text-guest-foreground" : "text-commute";
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
          <Check className={`mt-0.5 size-4 shrink-0 ${color}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ShareBar({ label, percent, strong }: { label: string; percent: number; strong?: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold">{label}</span>
        <span className="text-3xl font-extrabold tracking-tight">{percent}%</span>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div
          className={strong ? "h-full rounded-full bg-foreground" : "h-full rounded-full bg-host"}
          style={{ width: `${Math.max(percent, 2)}%` }}
        />
      </div>
    </div>
  );
}

function SavingsCard({
  flow,
  role,
  tagline,
  metric,
  amount,
  yearly,
  rows,
  totalLabel,
}: {
  flow: "host" | "guest";
  role: string;
  tagline: string;
  metric: string;
  amount: string;
  yearly: string;
  rows: { label: string; value: string }[];
  totalLabel: string;
}) {
  const host = flow === "host";
  return (
    <article
      className={
        host
          ? "rounded-2xl border border-host-border bg-card p-6 shadow-card md:p-8"
          : "rounded-2xl border border-guest-border bg-card p-6 shadow-card md:p-8"
      }
    >
      <FlowChip flow={flow}>
        {host ? (
          <Car className="size-3.5" aria-hidden="true" />
        ) : (
          <Users className="size-3.5" aria-hidden="true" />
        )}
        {role}
      </FlowChip>
      <p className="mt-3 text-sm text-muted-foreground">{tagline}</p>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {metric}
      </p>
      <p className="mt-1 text-5xl font-extrabold tracking-tight">{amount}</p>
      <p className="mt-1 text-sm text-muted-foreground">{yearly}</p>
      <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="font-semibold">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div
        className={
          host
            ? "mt-4 flex items-center justify-between gap-4 rounded-xl bg-host-soft px-4 py-3 text-host"
            : "mt-4 flex items-center justify-between gap-4 rounded-xl bg-guest-soft px-4 py-3 text-guest-foreground"
        }
      >
        <span className="text-sm font-semibold">{totalLabel}</span>
        <span className="text-xl font-extrabold">{amount}</span>
      </div>
    </article>
  );
}

function Corporate() {
  const [consent, setConsent] = useState(false);

  return (
    <>
      <Breadcrumbs items={[{ label: "Corporate Carpool" }]} />

      <Section
        labelledBy="page-title"
        image={heroPhoto.url}
        reveal={false}
        className="!py-14 md:!py-20"
      >
        <div className="max-w-2xl">
          <FlowChip flow="host">
            <Building2 aria-hidden="true" className="size-3.5" /> For employers
          </FlowChip>
          <h1 id="page-title" className="mt-5 text-4xl font-extrabold tracking-tight md:text-6xl">
            Free Corporate Carpool Program
          </h1>
          <p className="mt-4 text-xl font-semibold md:text-2xl">
            Smarter employee commutes. Zero cost to your company.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            Cut fuel spend, ease parking pressure, lower CO₂, and power your CSR &amp; ESG goals —
            while employees save thousands every month.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="host" size="lg">
              <a href={ENQUIRY_ANCHOR}>
                Bring Duri to Your Office <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/download-app">
                <Smartphone aria-hidden="true" /> Download App
              </Link>
            </Button>
          </div>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {heroPoints.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
            >
              <Icon className="size-4 text-host" aria-hidden="true" /> {label}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="surface"
        labelledBy="why-now"
        id="cyberabad"
        className="border-y border-border !py-14 md:!py-20"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <FlowChip flow="rides">
              <Newspaper className="size-3.5" aria-hidden="true" /> In the news · Cyberabad
            </FlowChip>
            <h2 id="why-now" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
              Hyderabad’s IT corridor is asking companies to carpool
            </h2>
            <p className="mt-3 text-muted-foreground">
              As reported by The Hindu, Cyberabad Police and the Society for Cyberabad Security
              Council (SCSC) found that personal vehicles carry the overwhelming share of commuters
              across the IT hubs — and have asked corporates to help shift employees to shared
              commuting.
            </p>
            <div className="mt-7 space-y-5 rounded-2xl border border-border bg-card p-6 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                How commuters reach Cyberabad’s IT hubs
              </p>
              <ShareBar label="Personal vehicles" percent={82} strong />
              <ShareBar label="Public transport" percent={2} />
            </div>
            <dl className="mt-5 grid gap-4 sm:grid-cols-3">
              {cityFacts.map(({ value, label }) => (
                <div key={value} className="rounded-xl border border-border bg-card p-4">
                  <dd className="text-2xl font-extrabold tracking-tight">{value}</dd>
                  <dt className="mt-1 text-xs leading-relaxed text-muted-foreground">{label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <figure className="ink-panel rounded-2xl p-6 md:p-8">
              <TrafficCone className="size-7" aria-hidden="true" />
              <blockquote className="mt-4 text-2xl font-bold leading-snug md:text-3xl">
                “Hi Bolo, Dil Kholo, No Solo, Saath Chalo!”
              </blockquote>
              <figcaption className="mt-3 text-sm opacity-80">
                Slogan of Cyberabad Moves 2026, the police-led urban mobility campaign urging
                commuters and IT companies to stop driving alone.
              </figcaption>
            </figure>

            <h3 className="mt-8 text-lg font-semibold tracking-normal">
              What corporates are being asked to do — and how Duri helps
            </h3>
            <ul className="mt-4 space-y-3">
              {policeAsks.map(({ icon: Icon, ask, duri }) => (
                <li
                  key={ask}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-4"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-host-soft text-host">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{ask}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{duri}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-5 text-xs text-muted-foreground">
          <p className="font-semibold">Sources</p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {sources.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
                >
                  <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            Duri is an independent platform and is not affiliated with or endorsed by Cyberabad
            Police or SCSC.
          </p>
        </div>
      </Section>

      <Section labelledBy="win-win" className="!py-14 md:!py-20">
        <div className="max-w-2xl">
          <FlowChip flow="host">Why carpool</FlowChip>
          <h2 id="win-win" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
            A win-win for everyone involved
          </h2>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Reveal as="article" className="rounded-2xl border border-guest-border bg-card p-6 shadow-card">
            <span className="flex size-12 items-center justify-center rounded-xl bg-guest-soft text-guest-foreground">
              <Users className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold tracking-normal">For employees</h3>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-guest-soft p-3">
                <dt className="text-xs font-semibold text-guest-foreground">Guest</dt>
                <dd className="mt-1 text-2xl font-extrabold tracking-tight">₹7,920</dd>
                <dd className="text-xs text-muted-foreground">saved / month*</dd>
              </div>
              <div className="rounded-xl bg-host-soft p-3">
                <dt className="text-xs font-semibold text-host">Host</dt>
                <dd className="mt-1 text-2xl font-extrabold tracking-tight">₹13,200</dd>
                <dd className="text-xs text-muted-foreground">better off / month*</dd>
              </div>
            </dl>
            <TickList items={employeePoints} tone="guest" />
          </Reveal>

          <Reveal
            as="article"
            delay={80}
            className="rounded-2xl border border-host-border bg-card p-6 shadow-card"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-host-soft text-host">
              <Building2 className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold tracking-normal">For employers</h3>
            <div className="mt-4 rounded-xl bg-host-soft p-3">
              <p className="text-2xl font-extrabold tracking-tight">₹0</p>
              <p className="text-xs text-muted-foreground">setup cost for your organisation</p>
            </div>
            <TickList items={employerPoints} tone="host" />
          </Reveal>

          <Reveal
            as="article"
            delay={160}
            className="rounded-2xl border border-rides-border bg-card p-6 shadow-card"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-commute-soft text-commute">
              <Leaf className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold tracking-normal">For the city</h3>
            <div className="mt-4 rounded-xl bg-commute-soft p-3">
              <p className="text-2xl font-extrabold tracking-tight">CO₂ ↓</p>
              <p className="text-xs text-muted-foreground">fewer single-occupancy trips</p>
            </div>
            <TickList items={cityPoints} tone="commute" />
          </Reveal>
        </div>
      </Section>

      <Section
        tone="surface"
        labelledBy="savings"
        className="border-y border-border !py-14 md:!py-20"
      >
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <FlowChip flow="host">Real savings</FlowChip>
            <h2 id="savings" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
              Host vs Guest — what you actually save
            </h2>
            <p className="mt-3 text-muted-foreground">
              Illustrative monthly maths for a typical 80 km daily office commute in a Honda City.
              Your numbers will vary by route, fuel price and occupancy.
            </p>
            <div className="mt-6 rounded-2xl border border-border bg-card p-5">
              <p className="text-sm font-semibold">Assumptions used in this example</p>
              <TickList items={assumptions} tone="host" />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <SavingsCard
              flow="host"
              role="Host"
              tagline="Drive your car, share seats, offset fuel"
              metric="Better off / month"
              amount="₹13,200"
              yearly="≈ ₹1,58,400 / year"
              rows={[
                { label: "Typical solo fuel & running cost", value: "Higher alone" },
                { label: "Seat contributions from Guests", value: "Offsets cost" },
              ]}
              totalLabel="Net monthly advantage"
            />
            <SavingsCard
              flow="guest"
              role="Guest"
              tagline="Ride with colleagues, skip solo fuel & parking stress"
              metric="Saved / month"
              amount="₹7,920"
              yearly="≈ ₹95,040 / year"
              rows={[
                { label: "Avoided solo commute spend", value: "Significant" },
                { label: "Affordable seat fare on Duri", value: "Shared cost" },
              ]}
              totalLabel="Net monthly savings"
            />
          </div>
        </div>
        <Disclaimer>
          *Example figures for an 80 km daily Honda City commute. Actual savings depend on distance,
          vehicle, occupancy and local fuel prices.
        </Disclaimer>
      </Section>

      <Section labelledBy="impact" className="!py-14 md:!py-20">
        <div className="max-w-2xl">
          <h2 id="impact" className="text-3xl font-bold tracking-normal md:text-4xl">
            Impact your organisation will feel
          </h2>
          <p className="mt-3 text-muted-foreground">
            Corporate carpool is a practical sustainability lever — measurable for ESG, meaningful
            for employees, and free to launch with Duri.
          </p>
        </div>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map(({ icon: Icon, title }) => (
            <li key={title} className="border-t border-border pt-6">
              <Icon className="size-7 text-host" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold leading-snug tracking-normal">{title}</h3>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="surface"
        labelledBy="launch"
        reveal={false}
        className="border-y border-border !py-14 md:!py-20"
      >
        <div className="max-w-2xl">
          <FlowChip flow="host">Onboarding</FlowChip>
          <h2 id="launch" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
            How we help you launch
          </h2>
          <p className="mt-3 text-muted-foreground">
            We handle awareness and onboarding so HR and facilities teams don’t need to build a
            program from scratch.
          </p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {launchSteps.map(({ icon: Icon, title, body }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 80}
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-host-soft">
                  <Icon className="size-7 text-host" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  Step {index + 1}
                </span>
                {index < launchSteps.length - 1 ? (
                  <ArrowRight className="ml-auto hidden size-5 text-host md:block" aria-hidden="true" />
                ) : (
                  <Check className="ml-auto hidden size-5 text-host md:block" aria-hidden="true" />
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-normal">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h3 className="text-xl font-semibold tracking-normal">Built for modern workplaces</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Ideal for campuses and tech corridors where thousands of colleagues travel similar
              routes every day.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {workplaces.map((name) => (
              <li
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold shadow-card"
              >
                <Building2 className="size-4 text-host" aria-hidden="true" /> {name}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="lets-talk-title" id="lets-talk" className="scroll-mt-20 !py-14 md:!py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-normal md:text-4xl">
              Thank you for championing greener commutes
            </h2>
            <p className="mt-4 text-muted-foreground">
              When companies open the door to carpool, employees save money, cities breathe easier,
              and sustainability stops being a slide in a deck.
            </p>
            <p className="mt-3 text-muted-foreground">
              Duri’s corporate program is designed to be free, simple and colleague-first —
              verified riders, live tracking, and no messy group chats.
            </p>

            <div className="mt-7 rounded-2xl border border-host-border bg-host-soft p-6">
              <p className="font-semibold">What’s included at no cost</p>
              <TickList items={included} tone="host" />
            </div>

            <figure className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-card">
              <Quote className="size-6 text-host" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Our note to you
              </p>
              <blockquote className="mt-2 text-xl font-semibold leading-snug">
                “Small shared rides compound into big savings — for wallets, parking lots, and the
                planet.”
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                If you’re ready to bring a free corporate carpool program to your workplace, we’d
                love to partner with your HR and sustainability teams. Share a few details and
                we’ll reach out with next steps.
              </p>
              <figcaption className="mt-4 text-sm">
                With greener miles ahead,
                <span className="block font-semibold">Team Duri</span>
              </figcaption>
            </figure>
          </div>

          <form
            aria-labelledby="lets-talk-title"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Thanks — your interest has been noted.", {
                description: "No enquiry backend is connected in this preview yet.",
              });
            }}
            className="rounded-2xl border border-border bg-card p-6 shadow-raised lg:sticky lg:top-24"
          >
            <FlowChip flow="host">Let’s talk</FlowChip>
            <h2 id="lets-talk-title" className="mt-3 text-2xl font-bold tracking-normal">
              Connect with our corporate team
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Tell us about your organisation. We’ll help you launch a free corporate carpool
              program for your employees.
            </p>

            <div className="mt-5 grid gap-4">
              <div>
                <Label htmlFor="c-name">Your name</Label>
                <Input
                  id="c-name"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label htmlFor="c-email">Work email</Label>
                <Input
                  id="c-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label htmlFor="c-company">Company name</Label>
                <Input
                  id="c-company"
                  required
                  autoComplete="organization"
                  placeholder="Organisation"
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label htmlFor="c-phone">Phone (optional)</Label>
                <Input
                  id="c-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 …"
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label htmlFor="c-message">Message (optional)</Label>
                <Textarea
                  id="c-message"
                  rows={4}
                  placeholder="Headcount, campuses, or preferred kickoff date…"
                  className="mt-1.5"
                />
              </div>
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="c-consent"
                  checked={consent}
                  onCheckedChange={(v) => setConsent(v === true)}
                  required
                />
                <Label htmlFor="c-consent" className="text-xs font-normal leading-relaxed">
                  I agree that Duri may contact me about the Corporate Carpool program and process
                  my details as described in the Privacy Policy.
                </Label>
              </div>
            </div>

            <Button
              type="submit"
              variant="host"
              size="lg"
              className="mt-6 w-full"
              disabled={!consent}
            >
              Submit enquiry
            </Button>
          </form>
        </div>
      </Section>

      <Section
        tone="surface"
        labelledBy="popular-rides"
        className="border-t border-border !py-14 md:!py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="popular-rides" className="text-2xl font-bold tracking-normal md:text-3xl">
            Popular rides
          </h2>
          <Link
            to="/find-a-ride"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-host underline-offset-4 hover:underline"
          >
            All routes <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {intercityRoutes.slice(0, 8).map((r) => (
            <li key={r.slug}>
              <Link
                to="/rideshare/$route"
                params={{ route: r.slug }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-card transition-colors hover:bg-host-soft"
              >
                <RouteIcon className="size-4 shrink-0 text-host" aria-hidden="true" />
                <span className="min-w-0 truncate">
                  {r.from} ↔ {r.to}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FaqSection faqs={faqs} title="Corporate Carpool — FAQs" id="corp-faqs" />
    </>
  );
}
