import { useEffect, useState } from "react";
import { Leaf, Wallet, Clock, Wind } from "lucide-react";
import sketch1 from "@/assets/sketch-carpool-1.jpg";
import sketch2 from "@/assets/sketch-carpool-2.jpg";
import sketch3 from "@/assets/sketch-carpool-3.jpg";
import { cn } from "@/lib/utils";

/**
 * Presentational hero companion for the Find a Ride search panel.
 * Illustrative motivation stats (demo content) + sketch carousel.
 * Hidden on small screens by the parent layout.
 */
const stats = [
  {
    icon: Wallet,
    value: "Up to 60%",
    label: "saved on travel cost",
    body: "Sharing a car splits fuel and tolls between co-travellers instead of one wallet.",
  },
  {
    icon: Wind,
    value: "~2.4 kg CO₂",
    label: "avoided per shared seat",
    body: "Every filled seat is one less car on the highway for the same journey.",
  },
  {
    icon: Clock,
    value: "35 min",
    label: "saved on daily commutes",
    body: "Fixed pickup points and a repeating weekly schedule cut the waiting around.",
  },
  {
    icon: Leaf,
    value: "4 seats",
    label: "one cleaner journey",
    body: "Community mobility starts by unlocking what is already moving — not adding more traffic.",
  },
];

const sketches = [
  { src: sketch1, alt: "Sketch of three co-travellers sharing a car on a highway" },
  { src: sketch2, alt: "Sketch of a guest at a pickup point tracking an arriving shared ride" },
  { src: sketch3, alt: "Sketch of a car with leaves representing green mobility" },
];

export function GreenMobilityAside({ className }: { className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setI((v) => v + 1), 4200);
    return () => clearInterval(t);
  }, []);

  const stat = stats[i % stats.length]!;
  const sketchIndex = i % sketches.length;

  return (
    <aside
      className={cn(
        "flex h-full flex-col gap-4 rounded-3xl border border-guest-border bg-guest-soft p-6",
        className,
      )}
      aria-label="Why people choose Duri community mobility"
    >
      <div className="relative min-h-[128px] overflow-hidden">
        {stats.map((s, idx) => (
          <div
            key={s.value}
            aria-hidden={idx !== i % stats.length}
            className={cn(
              "transition-all duration-700 ease-out",
              idx === i % stats.length
                ? "relative opacity-100 blur-0 translate-y-0"
                : "pointer-events-none absolute inset-0 translate-y-3 opacity-0 blur-[2px]",
            )}
          >
            <s.icon aria-hidden="true" className="size-5 text-guest-foreground" />
            <p className="mt-3 font-display text-3xl font-extrabold tracking-tight">{s.value}</p>
            <p className="text-sm font-semibold text-guest-foreground">{s.label}</p>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-1.5" aria-hidden="true">
        {stats.map((s, idx) => (
          <span
            key={s.value}
            className={cn(
              "h-1 rounded-full transition-all duration-500",
              idx === i % stats.length ? "w-8 bg-foreground" : "w-3 bg-foreground/20",
            )}
          />
        ))}
      </div>

      <div className="relative mt-auto aspect-[9/7] overflow-hidden rounded-2xl bg-card">
        {sketches.map((s, idx) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading="lazy"
            width={900}
            height={700}
            className={cn(
              "absolute inset-0 size-full object-contain p-2 transition-all duration-1000 ease-out",
              idx === sketchIndex ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
            )}
          />
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
         Illustrative figures showing how a trusted community can share to save.
      </p>
    </aside>
  );
}
