import { withSeo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, Disclaimer, FlowChip, Section } from "@/components/site/Bits";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import heroImage from "@/assets/hero-highway.jpg";

export const Route = createFileRoute("/commute-calculator")({
  head: () => withSeo("/commute-calculator", {
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Commute Calculator — Estimate Carpool Savings | Duri" },
      {
        name: "description",
        content:
          "Estimate what a shared commute costs. Hosts see a suggested per-seat cost contribution; Guests see potential savings versus travelling alone. Estimates only.",
      },
      { property: "og:title", content: "Duri Commute Calculator" },
      {
        property: "og:description",
        content: "Illustrative per-seat cost contribution and commute savings estimates.",
      },
    ],
    links: [{ rel: "canonical", href: "/commute-calculator" }],
  }),
  component: Calculator,
});

const DISCLAIMER =
  "Actual results vary by route distance, fuel price, vehicle mileage, tolls, occupancy and other factors.";

function Calculator() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Commute Calculator" }]} />
      <Section labelledBy="page-title" image={heroImage}>
        <FlowChip flow="commute">Estimates</FlowChip>
        <h1 id="page-title" className="mt-4 text-4xl font-extrabold md:text-5xl">
          Commute calculator
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Work out an illustrative cost contribution for the seats you share, or what you might save
          by joining a shared commute instead of travelling alone.
        </p>

        <Tabs defaultValue="host" className="mt-8 max-w-3xl">
          <TabsList>
            <TabsTrigger value="host">I'm a Host</TabsTrigger>
            <TabsTrigger value="guest">I'm a Guest</TabsTrigger>
          </TabsList>
          <TabsContent value="host">
            <HostCalc />
          </TabsContent>
          <TabsContent value="guest">
            <GuestCalc />
          </TabsContent>
        </Tabs>

        <Disclaimer>
          These figures are illustrative estimates, not guarantees or fare quotes. {DISCLAIMER}
        </Disclaimer>
      </Section>
    </>
  );
}

function HostCalc() {
  const [distance, setDistance] = useState(30);
  const [mileage, setMileage] = useState(15);
  const [fuel, setFuel] = useState(105);
  const [seats, setSeats] = useState(3);
  const [days, setDays] = useState(22);

  const tripCost = (distance / Math.max(mileage, 1)) * fuel * 2;
  const perSeat = tripCost / (Math.max(seats, 1) + 1);
  const monthly = perSeat * Math.max(seats, 1) * days;

  return (
    <div className="rounded-2xl border border-host-border bg-card p-6 shadow-card">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="hc-dist" label="One-way route distance (km)" value={distance} onChange={setDistance} />
        <Field id="hc-mileage" label="Vehicle mileage (km per litre)" value={mileage} onChange={setMileage} />
        <Field id="hc-fuel" label="Fuel price (₹ per litre)" value={fuel} onChange={setFuel} />
        <Field id="hc-seats" label="Seats you can offer" value={seats} onChange={setSeats} />
        <Field id="hc-days" label="Travel days per month" value={days} onChange={setDays} />
      </div>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <Result label="Estimated daily fuel cost (return)" value={`₹${tripCost.toFixed(0)}`} />
        <Result label="Suggested per-seat contribution" value={`₹${perSeat.toFixed(0)}`} highlight />
        <Result label="Potential monthly shared-cost benefit" value={`₹${monthly.toFixed(0)}`} />
      </dl>
      <p className="mt-4 text-xs text-muted-foreground">
        Cost is split across occupants including you, so your own share is never charged to Guests.
      </p>
    </div>
  );
}

function GuestCalc() {
  const [currentCost, setCurrentCost] = useState(400);
  const [seatCost, setSeatCost] = useState(180);
  const [days, setDays] = useState(22);

  const daily = Math.max(currentCost - seatCost, 0);

  return (
    <div className="rounded-2xl border border-rides-border bg-card p-6 shadow-card">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="gc-current" label="Your current daily travel cost (₹)" value={currentCost} onChange={setCurrentCost} />
        <Field id="gc-seat" label="Duri seat contribution (₹)" value={seatCost} onChange={setSeatCost} />
        <Field id="gc-days" label="Travel days per month" value={days} onChange={setDays} />
      </div>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <Result label="Estimated daily saving" value={`₹${daily.toFixed(0)}`} highlight />
        <Result label="Estimated monthly saving" value={`₹${(daily * days).toFixed(0)}`} />
        <Result label="Estimated annual saving" value={`₹${(daily * days * 12).toFixed(0)}`} />
      </dl>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type="number"
        min={0}
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1.5 h-11"
      />
    </div>
  );
}

function Result({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className={
        highlight
          ? "rounded-xl border border-host-border bg-host-soft p-4"
          : "rounded-xl border border-border bg-surface p-4"
      }
    >
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-2xl font-bold">{value}</dd>
    </div>
  );
}
