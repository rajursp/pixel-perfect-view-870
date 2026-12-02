import { withSeo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPinned, Receipt, LifeBuoy, ShieldAlert } from "lucide-react";
import {
  AppPromo,
  Breadcrumbs,
  Disclaimer,
  FlowChip,
  PhoneMockup,
  Section,
  SectionHeading,
} from "@/components/site/Bits";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockRides } from "@/lib/duri-data";
import heroImage from "@/assets/city-night.jpg";

export const Route = createFileRoute("/my-rides")({
  head: () => withSeo("/my-rides", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "My Rides — Bookings, Tracking, Receipts & Support | Duri" },
      {
        name: "description",
        content:
          "Manage Duri bookings in one place: upcoming rides, live trip tracking for supported trips, ride history, receipts and support requests.",
      },
      { property: "og:title", content: "My Rides on Duri" },
      {
        property: "og:description",
        content: "Bookings, active rides, tracking, ride history, receipts and support tickets.",
      },
    ],
    links: [{ rel: "canonical", href: "/my-rides" }],
  }, { noindex: true }),
  component: MyRides,
});

function MyRides() {
  const upcoming = mockRides.slice(0, 2);
  const past = mockRides.slice(2);

  return (
    <>
      <Breadcrumbs items={[{ label: "My Rides" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <FlowChip flow="rides">My Rides</FlowChip>
        <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
          Your bookings, trips and receipts
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Everything about a ride you've booked or hosted: status, tracking for supported trips, ride
          history, receipts and support requests.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <Tabs defaultValue="upcoming">
            <TabsList>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="support">Support</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-5">
              {upcoming.map((r) => (
                <article key={r.id} className="rounded-xl border border-rides-border bg-card p-5 shadow-card">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold">
                        {r.from} → {r.to}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {r.date} · {r.departTime} · Ride ID {r.id}
                      </p>
                    </div>
                    <FlowChip flow="rides">Confirmed</FlowChip>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Host {r.host.name} · {r.vehicle} · ₹{r.farePerSeat} cost contribution
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button asChild variant="rides" size="sm">
                      <Link to="/rides/$rideId" params={{ rideId: r.id }}>
                        <MapPinned aria-hidden="true" /> Track this ride
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" disabled>
                      <Receipt aria-hidden="true" /> Receipt
                    </Button>
                    <Button variant="ghost" size="sm" disabled>
                      Cancel booking
                    </Button>
                  </div>
                </article>
              ))}
              <div className="rounded-xl border border-border bg-surface p-5 text-sm text-muted-foreground">
                Live tracking shows the route, trip state, pickup and drop, ETA and a shareable
                location. Continuous location is never exposed outside authorized trip participants.
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-5">
              {past.map((r) => (
                <article key={r.id} className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <h2 className="text-lg font-semibold">
                    {r.from} → {r.to}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {r.date} · Completed · Ride ID {r.id} · ₹{r.farePerSeat}
                  </p>
                  <Button variant="ridesOutline" size="sm" className="mt-4" disabled>
                    <Receipt aria-hidden="true" /> Download receipt
                  </Button>
                </article>
              ))}
            </TabsContent>

            <TabsContent value="support">
              <div className="grid gap-5 sm:grid-cols-2">
                <article className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <LifeBuoy aria-hidden="true" className="size-6 text-rides" />
                  <h2 className="mt-3 font-semibold">Raise a support ticket</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Report an issue with a specific ride using its ride ID. Support tickets keep the
                    ride context attached.
                  </p>
                  <Button asChild variant="rides" size="sm" className="mt-4">
                    <Link to="/help">Go to Help &amp; Support</Link>
                  </Button>
                </article>
                <article className="rounded-xl border border-destructive/30 bg-card p-5 shadow-card">
                  <ShieldAlert aria-hidden="true" className="size-6 text-destructive" />
                  <h2 className="mt-3 font-semibold">Emergency during a trip</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Use In-Route Emergency Calling to call nearby police and hospitals through
                    supported flows in the Duri app while a trip is active.
                  </p>
                  <Button asChild variant="outline" size="sm" className="mt-4">
                    <Link to="/safety">Safety &amp; emergency support</Link>
                  </Button>
                </article>
              </div>
            </TabsContent>
          </Tabs>

          <div>
            <PhoneMockup
              flow="rides"
              title="Live trip"
              lines={["Trip started · ETA 11:15", "Share my live location", "In-Route Emergency Calling", "Nearby police & hospitals"]}
            />
          </div>
        </div>

        <Disclaimer>
          Integration boundary: bookings, tracking states, receipts and tickets shown here are
          illustrative demonstration data and require an account and connected backend in production.
        </Disclaimer>
      </Section>

      <Section tone="surface" labelledBy="account-title">
        <SectionHeading
          id="account-title"
          title="Account, profile &amp; verification"
          description="Sensitive identifiers are masked and never shown in public profiles."
          flow="rides"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { t: "Profile", b: "Name, photo, city and travel preferences visible to co-travellers." },
            { t: "Verification", b: "Phone verification, identity documents and vehicle details where applicable, stored securely and masked in the UI." },
            { t: "Data controls", b: "Consent for location access, privacy controls and a clear account deletion pathway." },
          ].map((c) => (
            <article key={c.t} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-semibold">{c.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.b}</p>
            </article>
          ))}
        </div>
        <Button asChild variant="ridesOutline" className="mt-8">
          <Link to="/legal/privacy">Read the Privacy Policy</Link>
        </Button>
      </Section>

      <AppPromo
        heading="Trip alerts arrive fastest in the app"
        body="Push notifications cover booking updates, Host messages, delay alerts and live trip status."
      />
    </>
  );
}
