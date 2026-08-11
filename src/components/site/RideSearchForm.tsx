import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LocateFixed, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function RideSearchForm({ layout = "row" }: { layout?: "row" | "stack" }) {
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
      className="rounded-2xl border border-border bg-card p-5 shadow-raised"
      aria-label="Search rides"
    >
      <div
        className={cn(
          "grid gap-4",
          layout === "row" ? "lg:grid-cols-[1fr_1fr_auto_auto_auto]" : "sm:grid-cols-2",
        )}
      >
        <div>
          <Label htmlFor="pickup">Pickup</Label>
          <Input
            id="pickup"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="City or area"
            autoComplete="off"
            required
            className="mt-1.5 h-11"
          />
        </div>
        <div>
          <Label htmlFor="drop">Drop</Label>
          <Input
            id="drop"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            placeholder="City or area"
            autoComplete="off"
            required
            className="mt-1.5 h-11"
          />
        </div>
        <div>
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5 h-11"
          />
        </div>
        <div>
          <Label htmlFor="seats">Seats</Label>
          <Input
            id="seats"
            type="number"
            min={1}
            max={6}
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            className="mt-1.5 h-11 w-full lg:w-24"
          />
        </div>
        <div className="flex items-end">
          <Button type="submit" variant="guest" size="lg" className="w-full">
            <Search aria-hidden="true" /> Find a Ride
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <button
          type="button"
          onClick={() => setPickup("Current location")}
          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-host hover:underline"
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
