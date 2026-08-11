import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LocateFixed, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const fieldClass =
  "mt-2 h-12 rounded-xl border-border bg-surface text-base transition-all duration-300 focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-host/15";

export function RideSearchForm({
  layout = "row",
  tone = "card",
}: {
  layout?: "row" | "stack";
  tone?: "card" | "glass";
}) {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState("Hyderabad");
  const [drop, setDrop] = useState("Vijayawada");
  const [date, setDate] = useState("");
  const [seats, setSeats] = useState("1");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void navigate({ to: "/rides", search: { from: pickup, to: drop, date, seats } });
      }}
      className={cn(
        "rounded-3xl p-6 transition-shadow duration-500 md:p-7",
        tone === "glass"
          ? "glass-panel shadow-raised"
          : "border border-border bg-card shadow-card hover:shadow-raised",
      )}
      aria-label="Search rides"
    >
      <div
        className={cn(
          "grid gap-4",
          layout === "row" ? "lg:grid-cols-[1fr_1fr_auto_auto_auto]" : "sm:grid-cols-2",
        )}
      >
        <div>
          <Label htmlFor="pickup" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Pickup
          </Label>
          <Input
            id="pickup"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="City or area"
            autoComplete="off"
            required
            className={fieldClass}
          />
        </div>
        <div>
          <Label htmlFor="drop" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Drop
          </Label>
          <Input
            id="drop"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            placeholder="City or area"
            autoComplete="off"
            required
            className={fieldClass}
          />
        </div>
        <div>
          <Label htmlFor="date" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <Label htmlFor="seats" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Seats
          </Label>
          <Input
            id="seats"
            type="number"
            min={1}
            max={6}
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            className={cn(fieldClass, "w-full lg:w-24")}
          />
        </div>
        <div className="flex items-end">
          <Button
            type="submit"
            variant="guest"
            size="lg"
            className="h-12 w-full rounded-xl transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Search aria-hidden="true" /> Find a Ride
          </Button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
        <button
          type="button"
          onClick={() => setPickup("Current location")}
          className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-host transition-colors hover:text-foreground"
        >
          <LocateFixed aria-hidden="true" className="size-4" /> Use current location
        </button>
        <span className="text-muted-foreground">
          No app download needed to search and book a supported ride.
        </span>
      </div>
    </form>
  );
}
