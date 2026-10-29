import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, MapPinned, MessagesSquare, ShieldCheck } from "lucide-react";
import { Breadcrumbs, FlowChip, PhoneMockup, Section } from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import mark from "@/assets/duri-mark.png.asset.json";
import heroImage from "@/assets/hero-highway.jpg";

export const Route = createFileRoute("/download-app")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Download the Duri App — Ride Alerts & Live Trip Updates" },
      {
        name: "description",
        content:
          "Get the Duri app for push notifications, ride alerts, live trip communication and app-first Host actions such as Guest approvals and delay alerts.",
      },
      { property: "og:title", content: "Download the Duri app" },
      {
        property: "og:description",
        content: "Ride alerts, live trip communication and Host tools on your phone.",
      },
    ],
    links: [{ rel: "canonical", href: "/download-app" }],
  }),
  component: DownloadApp,
});

function DownloadApp() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Download the app" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <img src={mark.url} alt="Duri app icon" width={56} height={56} className="size-14" />
            <FlowChip flow="host">Duri app</FlowChip>
            <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
              Everything time-sensitive happens in the app
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              You can search rides and complete a supported booking on the web. The app is where
              alerts, live trip communication and Host actions live.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Bell, t: "Push notifications", b: "Booking updates, Host approvals and delay alerts." },
                { icon: MessagesSquare, t: "Live trip communication", b: "Secure messaging with your Host or Guests." },
                { icon: MapPinned, t: "Live tracking", b: "Trip status and ETA for supported trips." },
                { icon: ShieldCheck, t: "SOS & emergency support", b: "Available through supported in-trip flows." },
              ].map((c) => (
                <li key={c.t} className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <c.icon aria-hidden="true" className="size-6 text-host" />
                  <h2 className="mt-3 font-semibold">{c.t}</h2>
                  <p className="mt-1.5 text-sm text-muted-foreground">{c.b}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="host" size="lg" disabled>
                App store links coming soon
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/find-a-ride">Continue on the web</Link>
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Store links are not wired up in this preview. No app download is required for
              web-supported Guest tasks.
            </p>
          </div>

          <PhoneMockup
            title="Your next trip"
            lines={["Host approved your seat", "Live tracking starts at 06:20", "Message your Host"]}
          />
        </div>
      </Section>
    </>
  );
}
