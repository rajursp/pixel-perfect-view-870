import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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

type Phase = "modes" | "confirm" | "notify";

type Step = {
  step: string;
  title: string;
  body: string;
  nav: string;
  src: string;
  phase: Phase;
};

const phaseLabel: Record<Phase, string> = {
  modes: "Choose any of 4 modes",
  confirm: "2 steps to confirm",
  notify: "Notified & shareable",
};

export const findRideSteps: Step[] = [
  {
    step: "01",
    title: "Easy Mode search",
    body: "Pick Daily Commute or Inter City, set pickup and drop, choose the travel date and the number of seats you need.",
    nav: "Book a Ride → Easy Mode → View Rides & Book",
    src: s1.url,
    phase: "modes",
  },
  {
    step: "02",
    title: "AI Mode",
    body: "Prefer to just talk? Duri AI confirms your location, understands your route in plain language and builds the search for you.",
    nav: "Book a Ride → AI",
    src: s2.url,
    phase: "modes",
  },
  {
    step: "03",
    title: "I know my Rider",
    body: "Travelling with someone you have ridden with before? Enter their phone number to see their upcoming rides.",
    nav: "Book a Ride → I know my Rider",
    src: s3.url,
    phase: "modes",
  },
  {
    step: "04",
    title: "I have a Ride ID",
    body: "Got a ride ID shared by a Host? Enter it to open that exact ride and book a seat straight away.",
    nav: "Book a Ride → I have Ride ID",
    src: s4.url,
    phase: "modes",
  },
  {
    step: "05",
    title: "Pick your ride",
    body: "Every mode lands here: compare matching rides with timing, distance, vehicle, seats left and per-seat cost contribution. Smart Selection pre-fills seats and stops for you.",
    nav: "Your Ride Options → Smart Selection → Continue",
    src: s5.url,
    phase: "confirm",
  },
  {
    step: "06",
    title: "Review & Pay",
    body: "Check the Host, vehicle, stops, seats and preferences, confirm the payment method and total contribution. That is it — two steps and you are booked.",
    nav: "Review & Pay → Confirm booking",
    src: s7.url,
    phase: "confirm",
  },
  {
    step: "07",
    title: "Booking confirmed",
    body: "You are set. Track the trip from My Rides, pay the Host after arrival, and share the ride with family.",
    nav: "Booking Confirmed → My Rides",
    src: s8.url,
    phase: "notify",
  },
  {
    step: "08",
    title: "WhatsApp & SMS confirmation",
    body: "A confirmation with pickup location, date and time lands on WhatsApp and SMS — forward it to family in one tap.",
    nav: "WhatsApp → Duri Contact Us",
    src: s9.url,
    phase: "notify",
  },
];

/** Legacy still-frame used elsewhere on the site. */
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

const AUTOPLAY_MS = 4200;

export function AppWalkthrough({
  steps = findRideSteps,
  id = "app-walkthrough",
}: {
  steps?: Step[];
  id?: string;
}) {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [dir, setDir] = useState(1);
  const total = steps.length;
  const active = steps[index] ?? steps[0]!;

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === total - 1 && next === 0) ? 1 : -1);
      setPrevIndex(index);
      setIndex(((next % total) + total) % total);
    },
    [index, total],
  );

  const hovering = useRef(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (!hovering.current) go(index + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [playing, index, go]);

  const phases: Phase[] = ["modes", "confirm", "notify"];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="overflow-hidden border-y border-guest-border/40 bg-gradient-to-b from-guest-soft/80 via-background to-background py-20 md:py-28"
    >
      <div className="container-duri">
        <div
          className="grid items-start gap-8 lg:grid-cols-[1fr_320px] lg:gap-16"
          onMouseEnter={() => (hovering.current = true)}
          onMouseLeave={() => (hovering.current = false)}
        >
          {/* Left: title + narration */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <div className="max-w-2xl">
                <FlowChip flow="guest">App walkthrough</FlowChip>
                <h2 id={`${id}-title`} className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
                  Experience the Duri Booking Flow
                </h2>
                <p className="mt-3 text-lg text-muted-foreground md:text-xl">
                  Step through real app screens to see exactly how a ride is booked — from choosing a search mode to receiving your confirmation.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 flex flex-wrap gap-2">
              {phases.map((p) => {
                const first = steps.findIndex((s) => s.phase === p);
                const on = active.phase === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => go(first)}
                    aria-current={on}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-500",
                      on
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:bg-accent",
                    )}
                  >
                    {phaseLabel[p]}
                  </button>
                );
              })}
            </div>

            <div className="relative mt-6 min-h-[14rem]">
              {steps.map((s, i) => (
                <div
                  key={s.step}
                  aria-hidden={i !== index}
                  className={cn(
                    "transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    i === index
                      ? "relative translate-y-0 opacity-100 blur-0"
                      : "pointer-events-none absolute inset-x-0 top-0 translate-y-3 opacity-0 blur-[2px]",
                  )}
                >
                  <span className="font-display text-xs font-bold tracking-[0.24em] text-muted-foreground">
                    STEP {s.step} / {String(total).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{s.title}</h3>
                  <p className="mt-4 max-w-xl text-lg text-muted-foreground">{s.body}</p>
                  <p className="mt-5 inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
                    {s.nav}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous screen"
                className="grid size-11 place-items-center rounded-full border border-border bg-card shadow-card transition hover:bg-accent"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next screen"
                className="grid size-11 place-items-center rounded-full border border-border bg-card shadow-card transition hover:bg-accent"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
                className="grid size-11 place-items-center rounded-full border border-border bg-card shadow-card transition hover:bg-accent"
              >
                {playing ? (
                  <Pause aria-hidden="true" className="size-4" />
                ) : (
                  <Play aria-hidden="true" className="size-4" />
                )}
              </button>

              <div className="ml-2 flex items-center gap-2">
                {steps.map((s, i) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Go to step ${s.step}`}
                    aria-current={i === index}
                    className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      i === index ? "w-8 bg-foreground" : "w-2 bg-foreground/25 hover:bg-foreground/50",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: one glass phone, screens sliding like real app navigation */}
          <div className="order-1 w-full pt-1 lg:order-2 [perspective:1600px]">
            <div className="group mx-auto w-[min(300px,100%)] transition-transform duration-700 ease-out [transform:rotateY(-9deg)_rotateX(3deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)]">
              {/* Floating glow behind the device */}
              <div className="absolute left-1/2 top-1/2 -z-10 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-guest/25 blur-3xl transition-opacity duration-700 group-hover:opacity-80" />

              {/* Glass halo ring */}
              <div className="relative rounded-[3.4rem] bg-gradient-to-br from-foreground/30 via-foreground/10 to-foreground/30 p-[1.5px] shadow-raised">
                {/* Device body */}
                <div className="relative rounded-[3.3rem] bg-gradient-to-b from-foreground/95 to-foreground/80 p-3">
                  {/* Side buttons */}
                  <div className="absolute -left-[2px] top-24 h-8 w-[3px] rounded-l-md bg-foreground/70" />
                  <div className="absolute -left-[2px] top-36 h-12 w-[3px] rounded-l-md bg-foreground/70" />
                  <div className="absolute -right-[2px] top-28 h-16 w-[3px] rounded-r-md bg-foreground/70" />

                  {/* Moving glass sheen */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[3.3rem]">
                    <div className="absolute -inset-y-10 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-[1600ms] ease-out group-hover:translate-x-[220%]" />
                  </div>
                  <div className="pointer-events-none absolute inset-0 rounded-[3.3rem] bg-gradient-to-tr from-background/0 via-background/20 to-background/0 opacity-40" />

                  <div className="relative overflow-hidden rounded-[2.4rem] bg-background ring-1 ring-white/20">
                    <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-foreground/90" />
                    <div className="relative aspect-[620/1343] w-full">
                      {steps.map((s, i) => (
                        <img
                          key={s.step}
                          src={s.src}
                          alt={`Duri app — ${s.title}`}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          width={620}
                          height={1343}
                          aria-hidden={i !== index}
                          className={cn(
                            "absolute inset-0 h-full w-full object-contain transition-all duration-[850ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
                            i === index
                              ? "translate-x-0 scale-100 opacity-100"
                              : i === prevIndex
                                ? cn(
                                    "pointer-events-none opacity-0",
                                    // Outgoing screen drifts out opposite the
                                    // navigation direction (iOS-style push).
                                    dir === 1
                                      ? "-translate-x-[14%] scale-[0.96]"
                                      : "translate-x-[14%] scale-[0.96]",
                                  )
                                : cn(
                                    "pointer-events-none opacity-0",
                                    // Incoming screen waits at the enter edge.
                                    dir === 1
                                      ? "translate-x-[14%] scale-[0.98]"
                                      : "-translate-x-[14%] scale-[0.98]",
                                  ),
                          )}
                          style={{ zIndex: i === index ? 2 : 1 }}
                        />
                      ))}
                    </div>
                    {/* Subtle bottom home-indicator */}
                    <div className="absolute bottom-1.5 left-1/2 z-10 h-1 w-24 -translate-x-1/2 rounded-full bg-foreground/25" />
                  </div>
                </div>
              </div>

              {/* Floor shadow */}
              <div className="mx-auto mt-6 h-6 w-3/4 rounded-[50%] bg-foreground/15 blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
