import { Reveal } from "@/components/site/Reveal";
import { FlowChip } from "@/components/site/Bits";
import { cn } from "@/lib/utils";

import s1 from "@/assets/1-Find-a-ride-EasyMode.webp.asset.json";
import s2 from "@/assets/2-Find-a-ride-AIMode.webp.asset.json";
import s3 from "@/assets/3-Find-a-ride-IKnowRider.webp.asset.json";
import s4 from "@/assets/4-Find-a-ride-RideId.webp.asset.json";
import s5 from "@/assets/5-Find-a-ride-SearchResults.webp.asset.json";
import s6 from "@/assets/6-Find-a-ride-AutoSelect.webp.asset.json";
import s7 from "@/assets/7-Find-a-ride-Review.webp.asset.json";
import s8 from "@/assets/8-Find-a-ride-Confirm.webp.asset.json";
import s9 from "@/assets/9-Find-a-ride-Message.webp.asset.json";

type Step = {
  step: string;
  title: string;
  body: string;
  nav: string;
  src: string;
};

export const findRideSteps: Step[] = [
  {
    step: "01",
    title: "Easy Mode search",
    body: "Pick Daily Commute or Inter City, set pickup and drop, choose the travel date and the number of seats you need.",
    nav: "Book a Ride → Easy Mode → View Rides & Book",
    src: s1.url,
  },
  {
    step: "02",
    title: "AI Mode",
    body: "Prefer to just talk? Duri AI confirms your location, understands your route in plain language and builds the search for you.",
    nav: "Book a Ride → AI",
    src: s2.url,
  },
  {
    step: "03",
    title: "I know my Rider",
    body: "Travelling with someone you have ridden with before? Enter their phone number to see their upcoming rides.",
    nav: "Book a Ride → I know my Rider",
    src: s3.url,
  },
  {
    step: "04",
    title: "I have a Ride ID",
    body: "Got a ride ID shared by a Host? Enter it to open that exact ride and book a seat straight away.",
    nav: "Book a Ride → I have Ride ID",
    src: s4.url,
  },
  {
    step: "05",
    title: "Your ride options",
    body: "Compare matching rides with timing, distance, vehicle, seats left and the per-seat cost contribution.",
    nav: "Your Ride Options → select a ride",
    src: s5.url,
  },
  {
    step: "06",
    title: "Smart Selection",
    body: "Duri pre-fills your seats and pick-up/drop-off points. Continue in one tap or open details to adjust them.",
    nav: "Smart Selection → Continue",
    src: s6.url,
  },
  {
    step: "07",
    title: "Review & Pay",
    body: "Check the Host, vehicle, stops, seats and preferences, then confirm the payment method and total contribution.",
    nav: "Review & Pay → Confirm booking",
    src: s7.url,
  },
  {
    step: "08",
    title: "Booking confirmed",
    body: "You are set. Track the trip from My Rides, pay the Host after arrival, and share the ride with family.",
    nav: "Booking Confirmed → My Rides",
    src: s8.url,
  },
  {
    step: "09",
    title: "WhatsApp confirmation",
    body: "A confirmation with pickup location, date and time lands on WhatsApp, so your plan is always at hand.",
    nav: "WhatsApp → Duri Contact Us",
    src: s9.url,
  },
];

export function PhoneScreen({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[260px] rounded-[2.2rem] border border-border bg-foreground/90 p-2 shadow-raised transition-transform duration-700 ease-out hover:-translate-y-1.5 hover:scale-[1.02]",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[1.7rem] bg-background">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={620}
          height={1343}
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}

export function AppWalkthrough({
  steps = findRideSteps,
  id = "app-walkthrough",
}: {
  steps?: Step[];
  id?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bg-surface py-20 md:py-28">
      <div className="container-duri">
        <Reveal>
          <div className="max-w-2xl">
            <FlowChip flow="guest">App walkthrough</FlowChip>
            <h2 id={`${id}-title`} className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
              Booking a ride, screen by screen
            </h2>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Real screens from the Duri app, in the order you will see them — from search to a
              confirmed seat.
            </p>
          </div>
        </Reveal>

        <ol className="mt-16 space-y-20 md:space-y-28">
          {steps.map((s, i) => (
            <li key={s.step}>
              <Reveal>
                <div
                  className={cn(
                    "grid items-center gap-10 md:grid-cols-2 md:gap-16",
                    i % 2 === 1 && "md:[&>*:first-child]:order-2",
                  )}
                >
                  <PhoneScreen src={s.src} alt={`Duri app — ${s.title}`} />
                  <div>
                    <span className="font-display text-sm font-bold tracking-[0.2em] text-muted-foreground">
                      STEP {s.step}
                    </span>
                    <h3 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-4 text-lg text-muted-foreground">{s.body}</p>
                    <p className="mt-5 inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
                      {s.nav}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
