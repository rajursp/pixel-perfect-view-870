import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Globe, Smartphone } from "lucide-react";
import logo from "@/assets/duri-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Find a Ride", to: "/find-a-ride" },
  { label: "Share a Ride", to: "/host" },
  { label: "Daily Commute", to: "/daily-commute" },
  { label: "My Rides", to: "/my-rides" },
  { label: "Safety", to: "/safety" },
  { label: "Corporate", to: "/corporate-carpool" },
  { label: "How Duri Works", to: "/how-duri-works" },
  { label: "Help", to: "/help" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container-duri flex h-16 items-center gap-6">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Duri home">
          <img src={logo.url} alt="Duri Ridesharing App" className="h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "text-foreground bg-accent" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            className="hidden h-11 items-center gap-1.5 rounded-md px-3 text-sm text-muted-foreground hover:text-foreground lg:flex"
            aria-label="Select language"
          >
            <Globe aria-hidden="true" className="size-4" />
            EN
          </button>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link to="/help">Sign In</Link>
          </Button>
          <Button asChild variant="host" size="sm" className="hidden sm:inline-flex">
            <Link to="/download-app">
              <Smartphone aria-hidden="true" /> Get the App
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border xl:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn("border-t border-border bg-background xl:hidden", open ? "block" : "hidden")}
      >
        <nav aria-label="Mobile" className="container-duri flex flex-col py-3">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-3 flex gap-2">
            <Button asChild variant="guest" className="flex-1">
              <Link to="/find-a-ride" onClick={() => setOpen(false)}>
                Join a Ride
              </Link>
            </Button>
            <Button asChild variant="host" className="flex-1">
              <Link to="/host" onClick={() => setOpen(false)}>
                Share a Ride
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
