import { withSeo } from "@/lib/seo";
import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bell,
  CalendarClock,
  CalendarDays,
  Check,
  Clock3,
  Leaf,
  MapPinned,
  MessagesSquare,
  Phone,
  QrCode,
  Repeat2,
  Share2,
  Smartphone,
  Star,
  Users,
  Wind,
} from "lucide-react";
import { Breadcrumbs, FlowChip, Section } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { StoreBadges } from "@/components/site/StoreIcons";
import { DURI_APP_STORES, getAppStoreRedirect } from "@/lib/app-stores";
import mark from "@/assets/duri-mark.png.asset.json";
import searchScreen from "@/assets/1-Find-a-ride-EasyMode.webp.asset.json";
import confirmScreen from "@/assets/8-Find-a-ride-Confirm.webp.asset.json";
import messageScreen from "@/assets/9-Find-a-ride-Message.webp.asset.json";

const guestBenefits = [
  {
    icon: Bell,
    title: "Stay in the loop",
    body: "Push notifications for booking updates and ride reminders before you leave.",
  },
  {
    icon: MapPinned,
    title: "Follow your ride",
    body: "Live tracking helps you follow trip progress and plan your pickup.",
  },
  {
    icon: MessagesSquare,
    title: "Connect before you go",
    body: "Message co-travellers and call your Host while you wait.",
  },
  {
    icon: Repeat2,
    title: "Make your commute a routine",
    body: "Set up daily commutes and enjoy ridesharing with fellow commuters.",
  },
  {
    icon: CalendarClock,
    title: "Plan your next journey",
    body: "Schedule future rides and keep upcoming travel together in the app.",
  },
  {
    icon: Share2,
    title: "Bring someone along",
    body: "Share a ride with friends and help more people share to save.",
  },
  {
    icon: Wind,
    title: "Know the air quality",
    body: "Check air quality as you plan your day and your journey.",
  },
  {
    icon: Star,
    title: "Make every ride better",
    body: "Provide feedback after your trip and help build a trusted community.",
  },
];

const hostBenefits = [
  {
    icon: QrCode,
    title: "Welcome Guests with QR",
    body: "Use QR onboarding at pickup to get your Guests ready for the ride.",
  },
  {
    icon: Bell,
    title: "Never miss a ride update",
    body: "Get push notifications and reminders for your upcoming shared rides.",
  },
  {
    icon: Phone,
    title: "Keep your Guests connected",
    body: "Coordinate pickup through messages and calls while Guests are waiting.",
  },
  {
    icon: CalendarDays,
    title: "Share a Ride ahead of time",
    body: "Schedule future rides and set up your regular daily commute.",
  },
  {
    icon: Share2,
    title: "Fill unused seats",
    body: "Share your ride with your community and split travel costs. Share to save.",
  },
  {
    icon: MapPinned,
    title: "Keep the journey together",
    body: "Live trip tracking and post-ride feedback support a better shared journey.",
  },
];

export const Route = createFileRoute("/download-app")({
  head: () => withSeo("/download-app", {
    meta: [
      { title: "Download the Duri App — Share to Save, Together" },
      {
        name: "description",
        content:
          "Download Duri for iPhone or Android: ride notifications, live tracking, daily commutes, future rides, QR onboarding and community tools for Guests and Hosts.",
      },
      { property: "og:title", content: "Duri App — Your Community Mobility Network" },
      {
        property: "og:description",
        content:
          "Share to save with Duri. Ride reminders, live tracking, messaging and daily commute tools for Guests and Hosts, on iPhone and Android.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/download-app" }],
  }, {
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "MobileApplication",
        name: "Duri",
        operatingSystem: "iOS, Android",
        applicationCategory: "TravelApplication",
        description:
          "Community ridesharing and daily commute app for Guests and Hosts, with ride notifications, live tracking and messaging.",
        installUrl: [DURI_APP_STORES.ios, DURI_APP_STORES.android],
        publisher: { "@type": "Organization", name: "HansAI Techno Soft Private Limited" },
      },
    ],
  }),
  component: DownloadApp,
});

function StoreLinks() {
  return <StoreBadges className="justify-center" />;
}

function DownloadApp() {
  const redirected = useRef(false);
  const [storeName, setStoreName] = useState<string | null>(null);

  useEffect(() => {
    if (redirected.current) return;
    const destination = getAppStoreRedirect(window.location.pathname, navigator.userAgent);
    if (!destination) return;
    redirected.current = true;
    setStoreName(destination === DURI_APP_STORES.ios ? "App Store" : "Google Play");
    window.location.replace(destination);
  }, []);

  return (
    <>
      <Breadcrumbs items={[{ label: "Download the app" }]} />
      <Section labelledBy="page-title" className="!pb-0 !pt-10 md:!pt-6" reveal={false}>
        <div className="mx-auto max-w-3xl text-center">
          <img
            src={mark.url}
            alt="Duri app icon"
            width={64}
            height={64}
            className="mx-auto size-16 md:size-12"
          />
          <h1 id="page-title" className="mt-4 text-4xl font-bold tracking-normal md:text-5xl">
            Duri app
          </h1>
          <p className="mt-3 text-xl font-medium">Your community. Your journey. Share to save.</p>
          <p className="mx-auto mb-6 mt-3 max-w-xl text-muted-foreground">
            The web gets you started. The app keeps you connected — from the first ride reminder to
            your everyday commute.
          </p>
          <StoreLinks />
          {storeName ? (
            <p role="status" className="mt-3 text-sm text-host">
              Opening Duri on {storeName}… If it doesn’t open, use the store link above.
            </p>
          ) : null}
          <Button asChild variant="link" className="mt-2">
            <Link to="/find-a-ride">Continue on the web</Link>
          </Button>
        </div>
        <div
          className="mx-auto mt-7 grid max-w-xl grid-cols-3 items-end gap-4 overflow-hidden px-2 pt-2 sm:gap-8 md:mt-4"
          aria-label="Duri app screens"
        >
          {[
            { image: searchScreen, label: "Find your ride" },
            { image: confirmScreen, label: "Book your seat" },
            { image: messageScreen, label: "Stay connected" },
          ].map(({ image, label }) => (
            <figure key={label} className="min-w-0">
              <figcaption className="mb-3 text-center text-xs font-semibold sm:text-sm">
                {label}
              </figcaption>
              <div className="mx-auto aspect-[9/19] max-h-64 overflow-hidden rounded-t-[1.5rem] border-4 border-primary bg-primary shadow-raised md:max-h-36">
                <img
                  src={image.url}
                  alt={`${label} in the Duri mobile app`}
                  width={360}
                  height={760}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </figure>
          ))}
        </div>
      </Section>

      <Section
        tone="surface"
        labelledBy="guest-benefits"
        className="border-y border-border !py-12 md:!py-16"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <FlowChip flow="guest">
              <Users className="size-3.5" aria-hidden="true" /> As a Guest · Ride seeker
            </FlowChip>
            <h2 id="guest-benefits" className="mt-4 text-3xl tracking-normal md:text-4xl">
              More than a seat. A connection.
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Stay close to your ride and the people sharing it, wherever your day takes you.
            </p>
          </div>
          <Smartphone className="hidden size-12 text-host md:block" aria-hidden="true" />
        </div>
        <ul className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {guestBenefits.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon className="mb-4 size-7 text-host" aria-hidden="true" />
              <h3 className="text-lg tracking-normal">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="host-benefits" className="!py-12 md:!py-16">
        <FlowChip flow="host">
          <Leaf className="size-3.5" aria-hidden="true" /> As a Host · Ride provider
        </FlowChip>
        <h2 id="host-benefits" className="mt-4 text-3xl tracking-normal md:text-4xl">
          Your empty seats can do more.
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Turn a journey you’re already making into shared savings, with your community along for
          the ride.
        </p>
        <ul className="mt-9 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {hostBenefits.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-host-soft">
                <Icon className="size-6 text-host" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg tracking-normal">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="surface"
        labelledBy="get-duri"
        className="border-t border-border !py-12 md:!py-16"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="get-duri" className="text-3xl tracking-normal md:text-4xl">
            Move together with Duri.
          </h2>
          <p className="mb-6 mt-3 text-muted-foreground">
            Join a ride. Share a Ride. Make your next journey count.
          </p>
          <StoreLinks />
          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-host" aria-hidden="true" /> iPhone & Android
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3.5 text-host" aria-hidden="true" /> Everyday & future rides
            </span>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            Notifications need your permission. Tracking and air quality depend on location access
            and availability.
          </p>
        </div>
      </Section>
    </>
  );
}
