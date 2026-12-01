import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  Building2,
  Calculator,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarX,
  Car,
  Check,
  Clock3,
  Fuel,
  Landmark,
  Leaf,
  MapPin,
  MessagesSquare,
  Repeat,
  ShieldCheck,
  Smartphone,
  TrafficCone,
  UserSearch,
  Users,
  Wallet,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs, FaqSection, FlowChip, Section } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { AppStoreIcon, GooglePlayIcon } from "@/components/site/StoreIcons";
import { Button } from "@/components/ui/button";
import { DURI_APP_STORES } from "@/lib/app-stores";
import { commuteCities } from "@/lib/duri-data";
import heroPhoto from "@/assets/hyderabad-professionals.webp.asset.json";

export const Route = createFileRoute("/daily-commute/")({
  head: () => ({
    meta: [
      { title: "Daily Commute Carpool — Shared & Stress-Free, in the App | Duri" },
      {
        name: "description",
        content:
          "Set your office commute once in the Duri app. Duri auto-matches Hosts and Guests on the same route and books the week. Save fuel, beat traffic, cut CO₂.",
      },
      { property: "og:title", content: "Your Daily Commute, Shared & Stress-Free" },
      {
        property: "og:description",
        content:
          "One-time setup in the Duri app. Weekly auto-matching with verified colleagues on your route, for Guests and Hosts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/daily-commute" }],
  }),
  component: DailyCommute,
});

const APP_PATH = "/download-app" as const;

const heroStats: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: Car, value: "Every weekday", label: "Available rides" },
  { icon: ShieldCheck, value: "Verified", label: "Commuters" },
  { icon: Leaf, value: "1.5T", label: "CO₂ saved a year" },
  { icon: Wallet, value: "₹40K+", label: "Fuel savings" },
];

const setupSteps: { icon: LucideIcon; title: string; body: string; tags: string[] }[] = [
  {
    icon: MapPin,
    title: "Set up your commute profile",
    body: "Add your start location and time, return location and time, and your weekly schedule. It’s a one-time setup — Duri remembers it.",
    tags: ["Start point", "Return point", "Schedule"],
  },
  {
    icon: UserSearch,
    title: "Use Know My Guests / Know My Hosts",
    body: "Pre-select trusted commuters from your office, society or past rides. Duri prioritises them when matching.",
    tags: ["Trusted circle", "Verified profiles", "Repeat riders"],
  },
  {
    icon: CalendarCheck,
    title: "Auto-match and auto-book weekly",
    body: "Duri pairs Hosts with Guests and books seats for the entire week — no daily effort needed.",
    tags: ["Weekly auto-book", "Smart pairing", "Zero hassle"],
  },
];

const weekTools: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: BellRing,
    title: "Delay alerts",
    body: "Live notifications if your Host or Guest is running late.",
  },
  {
    icon: CalendarX,
    title: "Easy cancellations",
    body: "Cancel a single day without breaking the weekly booking.",
  },
  {
    icon: MessagesSquare,
    title: "In-ride chat",
    body: "Coordinate pickups and share live ETA, all inside Duri.",
  },
  {
    icon: CalendarDays,
    title: "Partial week",
    body: "Ride only Mon-Wed-Fri? Duri matches your exact days.",
  },
];

const hostSteps = [
  "Set your car details, route, departure and return times once.",
  "Pick trusted Guests from Know My Guests — or let Duri suggest verified office-mates.",
  "Duri auto-books your seats for the whole week. You just drive.",
  "Share fuel and toll costs daily — settled in the app.",
];

const guestSteps = [
  "Add your home, office, schedule and preferred return time.",
  "Save trusted Hosts in Know My Hosts — Duri matches them first.",
  "Get a confirmed seat for the entire week, auto-renewed every Sunday.",
  "Pay only your fuel share. Chat, reschedule or cancel anytime.",
];

const popularCorridors = [
  { from: "Gachibowli", to: "HITEC City", time: "25 min" },
  { from: "Whitefield", to: "Electronic City", time: "55 min" },
  { from: "Hinjewadi", to: "Magarpatta", time: "45 min" },
  { from: "OMR", to: "Tidel Park", time: "30 min" },
  { from: "Cyber City", to: "Connaught Place", time: "40 min" },
  { from: "Powai", to: "BKC", time: "35 min" },
  { from: "Madhapur", to: "Kondapur", time: "20 min" },
  { from: "Marathahalli", to: "Manyata Tech Park", time: "50 min" },
];

const companies = [
  "HansAI Technosoft",
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Cognizant",
  "Tech Mahindra",
  "HCL",
  "Capgemini",
  "Deloitte",
];

const publicBenefits: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: TrafficCone,
    title: "Reduce traffic congestion",
    body: "One shared ride can remove multiple single-occupancy cars from peak-hour roads.",
  },
  {
    icon: Leaf,
    title: "Cut carbon emissions",
    body: "Daily ridesharing supports India’s sustainability goals by reducing commuter emissions.",
  },
  {
    icon: Fuel,
    title: "Save fuel imports",
    body: "More shared seats means lower national fuel consumption and a lower travel cost burden.",
  },
  {
    icon: Wind,
    title: "Cleaner air quality",
    body: "Fewer cars on the road contributes directly to lower PM levels in dense city corridors.",
  },
];

const faqs = [
  {
    q: "Where do I set up my Daily Commute?",
    a: "Daily Commute is available only in the Duri app. Download the app, add your start and return locations, times and weekly schedule once, and Duri takes care of matching.",
  },
  {
    q: "How does Duri daily commute work?",
    a: "You set your commute profile once, pick trusted commuters with Know My Guests or Know My Hosts, and Duri auto-matches and auto-books your seats for the week.",
  },
  {
    q: "Can I commute only on some days?",
    a: "Yes. Partial-week schedules are supported — choose only the days you travel, and you can cancel a single day without breaking the weekly booking.",
  },
  {
    q: "How are commute costs handled?",
    a: "Commuters share fuel and toll costs. Guests pay only their fuel share and Hosts share their travel costs, settled in the app. Amounts vary with distance, mileage, fuel price and occupancy.",
  },
];

function AppButton({ children, className }: { children: string; className?: string }) {
  return (
    <Button asChild variant="commute" size="lg" className={className}>
      <Link to={APP_PATH}>
        <Smartphone aria-hidden="true" /> {children} <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

function RoleCard({
  flow,
  chip,
  title,
  intro,
  steps,
  icon: Icon,
  cta,
}: {
  flow: "host" | "guest";
  chip: string;
  title: string;
  intro: string;
  steps: string[];
  icon: LucideIcon;
  cta: string;
}) {
  const host = flow === "host";
  return (
    <article
      className={
        host
          ? "flex flex-col rounded-2xl border border-host-border bg-card p-6 shadow-card md:p-8"
          : "flex flex-col rounded-2xl border border-guest-border bg-card p-6 shadow-card md:p-8"
      }
    >
      <div className="flex items-center gap-3">
        <span
          className={
            host
              ? "flex size-12 shrink-0 items-center justify-center rounded-xl bg-host-soft text-host"
              : "flex size-12 shrink-0 items-center justify-center rounded-xl bg-guest-soft text-guest-foreground"
          }
        >
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <FlowChip flow={flow}>{chip}</FlowChip>
      </div>
      <h3 className="mt-5 text-2xl font-bold tracking-normal">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{intro}</p>
      <ol className="mt-6 flex-1 space-y-4">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-3">
            <span
              className={
                host
                  ? "flex size-7 shrink-0 items-center justify-center rounded-full bg-host text-xs font-bold text-host-foreground"
                  : "flex size-7 shrink-0 items-center justify-center rounded-full bg-guest text-xs font-bold text-guest-foreground"
              }
            >
              {index + 1}
            </span>
            <span className="pt-0.5 text-sm leading-relaxed">{step}</span>
          </li>
        ))}
      </ol>
      <Button asChild variant={host ? "host" : "guest"} size="lg" className="mt-7 self-start">
        <Link to={APP_PATH}>
          <Smartphone aria-hidden="true" /> {cta}
        </Link>
      </Button>
    </article>
  );
}

function DailyCommute() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Daily Commute" }]} />

      <Section labelledBy="page-title" image={heroPhoto.url} reveal={false} className="!py-14 md:!py-20">
        <div className="max-w-2xl">
          <div className="flex flex-wrap gap-2">
            <FlowChip flow="commute">
              <Repeat aria-hidden="true" className="size-3.5" /> Daily office commute · Made
              effortless
            </FlowChip>
            <FlowChip flow="host">
              <Smartphone aria-hidden="true" className="size-3.5" /> Only in the Duri app
            </FlowChip>
          </div>
          <h1 id="page-title" className="mt-5 text-4xl font-extrabold tracking-tight md:text-6xl">
            Your Daily Commute, Shared &amp; Stress-Free
          </h1>
          <p className="mt-5 text-lg text-muted-foreground md:text-xl">
            Set your schedule once. Duri auto-matches you with verified colleagues on your route —
            every weekday. Save fuel, beat traffic, cut CO₂.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <AppButton>Get the App — Free</AppButton>
            <Button asChild variant="outline" size="lg">
              <Link to="/commute-calculator">
                <Calculator aria-hidden="true" /> See how much you can save
              </Link>
            </Button>
          </div>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-3 md:max-w-3xl md:grid-cols-4">
          {heroStats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass-panel rounded-xl p-4">
              <Icon className="size-5 text-commute" aria-hidden="true" />
              <dd className="mt-2 text-xl font-bold">{value}</dd>
              <dt className="text-xs text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        tone="surface"
        labelledBy="how-commute"
        reveal={false}
        className="border-y border-border !py-14 md:!py-20"
      >
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <FlowChip flow="commute">Set up once · Auto-runs every weekday</FlowChip>
            <h2 id="how-commute" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
              How Daily Commute works on Duri
            </h2>
            <p className="mt-3 text-muted-foreground">
              Three simple steps to never plan your commute again. Duri auto-matches, books and
              manages your week — for both Hosts and Guests.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-commute">
            <Clock3 className="size-5" aria-hidden="true" /> One-time setup in the app
          </span>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {setupSteps.map(({ icon: Icon, title, body, tags }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 80}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-commute-soft">
                  <Icon className="size-7 text-commute" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  Step {index + 1}
                </span>
                {index < setupSteps.length - 1 ? (
                  <ArrowRight
                    className="ml-auto hidden size-5 text-commute md:block"
                    aria-hidden="true"
                  />
                ) : (
                  <Check className="ml-auto hidden size-5 text-commute md:block" aria-hidden="true" />
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-normal">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-commute-soft px-3 py-1 text-xs font-semibold text-commute"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
        <AppButton className="mt-8">Set up my commute in the app</AppButton>
      </Section>

      <Section labelledBy="roles-title" className="!py-14 md:!py-20">
        <div className="max-w-2xl">
          <FlowChip flow="commute">One community · Two ways to join</FlowChip>
          <h2 id="roles-title" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
            Built for Hosts and Guests
          </h2>
          <p className="mt-3 text-muted-foreground">
            Whether you drive or need a seat, the week runs itself. Share to save.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <RoleCard
            flow="host"
            chip="Commute provider"
            title="If you’re a Host"
            intro="You drive your usual route — Duri fills your empty seats with verified colleagues from your Know My Guests circle, automatically."
            steps={hostSteps}
            icon={Car}
            cta="Share my commute in the app"
          />
          <RoleCard
            flow="guest"
            chip="Commute seeker"
            title="If you’re a Guest"
            intro="Skip the daily search. Duri finds Hosts on your route from your Know My Hosts list and books your seat every weekday."
            steps={guestSteps}
            icon={Users}
            cta="Find my commute in the app"
          />
        </div>
      </Section>

      <Section
        tone="surface"
        labelledBy="week-title"
        className="border-y border-border !py-14 md:!py-20"
      >
        <div className="max-w-2xl">
          <h2 id="week-title" className="text-3xl font-bold tracking-normal md:text-4xl">
            Duri manages your week — so you don’t have to
          </h2>
          <p className="mt-3 text-muted-foreground">
            Real-life commutes change. Duri handles delays, cancellations and chats — keeping Hosts
            and Guests in sync.
          </p>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {weekTools.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <span className="flex size-12 items-center justify-center rounded-xl bg-commute-soft">
                <Icon className="size-6 text-commute" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-normal">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="corridors-title" className="!py-14 md:!py-20">
        <div className="max-w-2xl">
          <h2 id="corridors-title" className="text-3xl font-bold tracking-normal md:text-4xl">
            Popular commute routes
          </h2>
          <p className="mt-3 text-muted-foreground">
            The in-city corridors where Duri commuters are saving the most.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularCorridors.map(({ from, to, time }) => (
            <li
              key={`${from}-${to}`}
              className="rounded-xl border border-border bg-card p-5 shadow-card"
            >
              <div className="flex gap-3">
                <div className="flex flex-col items-center pt-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full border-2 border-commute" />
                  <span className="my-1 w-px flex-1 border-l border-dashed border-commute" />
                  <span className="size-2.5 rounded-full bg-commute" />
                </div>
                <div className="min-w-0 space-y-3">
                  <p className="truncate font-semibold">{from}</p>
                  <p className="truncate font-semibold">{to}</p>
                </div>
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-commute">
                <Clock3 className="size-3.5" aria-hidden="true" /> {time}
              </p>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-xl font-semibold tracking-normal">City commute guides</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Daily carpool hubs by city — office zones and the corridors commuters share.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {commuteCities.map((c) => (
            <li key={c.slug}>
              <Link
                to="/daily-commute/$city"
                params={{ city: c.slug }}
                className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-card transition-colors hover:bg-commute-soft"
              >
                <Building2 className="mt-0.5 size-5 shrink-0 text-commute" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-semibold">{c.name} daily commute</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {c.corridors.join(" · ")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="surface"
        labelledBy="companies-title"
        className="border-y border-border !py-14 md:!py-20"
      >
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <FlowChip flow="commute">Trusted at India’s biggest workplaces</FlowChip>
            <h2 id="companies-title" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
              Top companies commuting on Duri
            </h2>
            <p className="mt-3 text-muted-foreground">
              Employees from India’s leading tech and consulting firms are already sharing daily
              rides.
            </p>
            <Button asChild variant="outline" size="lg" className="mt-6">
              <Link to="/corporate-carpool">
                <Building2 aria-hidden="true" /> Add your company
              </Link>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-3">
            {companies.map((name) => (
              <li
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold shadow-card"
              >
                <Building2 className="size-4 text-commute" aria-hidden="true" /> {name}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="govt-title" className="!py-14 md:!py-20">
        <div className="max-w-2xl">
          <FlowChip flow="host">
            <Landmark className="size-3.5" aria-hidden="true" /> Aligned with Govt of India
            initiatives
          </FlowChip>
          <h2 id="govt-title" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
            Government encourages ridesharing
          </h2>
          <p className="mt-3 text-muted-foreground">
            MoRTH, NITI Aayog and the National Clean Air Programme (NCAP) actively promote shared
            mobility to ease traffic, save fuel and protect air quality.
          </p>
        </div>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {publicBenefits.map(({ icon: Icon, title, body }) => (
            <li key={title} className="border-t border-border pt-6">
              <Icon className="size-7 text-host" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold tracking-normal">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="commute-cta" className="ink-panel py-16 md:py-20">
        <div className="container-duri text-center">
          <CalendarClock className="mx-auto size-10" aria-hidden="true" />
          <h2 id="commute-cta" className="mt-4 text-3xl font-bold tracking-normal md:text-4xl">
            Ready to share your commute? Download Duri!
          </h2>
          <p className="mx-auto mt-3 max-w-xl opacity-80">
            Share your journey, split the costs, and meet great people along the way. Daily Commute
            setup takes one visit to the app.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary">
              <a href={DURI_APP_STORES.ios}>
                <AppStoreIcon /> App Store
              </a>
            </Button>
            <Button asChild size="lg" variant="host">
              <a href={DURI_APP_STORES.android}>
                <GooglePlayIcon /> Google Play
              </a>
            </Button>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Daily commute — FAQs" id="commute-faqs" />
    </>
  );
}
