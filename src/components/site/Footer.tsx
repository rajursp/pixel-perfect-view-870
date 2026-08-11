import { Link } from "@tanstack/react-router";
import logo from "@/assets/duri-logo.png.asset.json";
import { popularRoutes, commuteCities } from "@/lib/duri-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-duri grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <img src={logo.url} alt="Duri Ridesharing App" className="h-10 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Duri is a green mobility platform for intercity ridesharing and daily commute carpooling.
            Hosts share empty seats; Guests join rides as co-travellers and contribute to travel costs.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Duri supports private cost sharing between co-travellers, not commercial hire.
          </p>
        </div>

        <nav aria-label="Ride" className="text-sm">
          <h2 className="font-semibold">Ride &amp; Host</h2>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li><Link to="/find-a-ride" className="hover:text-foreground">Find a Ride</Link></li>
            <li><Link to="/rides" className="hover:text-foreground">Available Rides</Link></li>
            <li><Link to="/host" className="hover:text-foreground">Offer a Ride</Link></li>
            <li><Link to="/my-rides" className="hover:text-foreground">My Rides</Link></li>
            <li><Link to="/commute-calculator" className="hover:text-foreground">Commute Calculator</Link></li>
            <li><Link to="/how-duri-works" className="hover:text-foreground">How Duri Works</Link></li>
          </ul>
        </nav>

        <nav aria-label="Popular routes" className="text-sm">
          <h2 className="font-semibold">Popular routes</h2>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            {popularRoutes.slice(0, 6).map((r) => (
              <li key={r.slug}>
                <Link
                  to="/rideshare/$route"
                  params={{ route: r.slug }}
                  className="hover:text-foreground"
                >
                  {r.from} to {r.to}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 font-semibold">Daily commute</h2>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            {commuteCities.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/daily-commute/$city"
                  params={{ city: c.slug }}
                  className="hover:text-foreground"
                >
                  {c.name} commute carpool
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company and legal" className="text-sm">
          <h2 className="font-semibold">Trust &amp; legal</h2>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li><Link to="/safety" className="hover:text-foreground">Safety</Link></li>
            <li><Link to="/corporate-carpool" className="hover:text-foreground">Corporate Carpool</Link></li>
            <li><Link to="/help" className="hover:text-foreground">Help &amp; Support</Link></li>
            <li><Link to="/legal" className="hover:text-foreground">Legal &amp; Compliance</Link></li>
            <li><Link to="/legal/terms" className="hover:text-foreground">Terms &amp; Conditions</Link></li>
            <li><Link to="/legal/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link to="/legal/cancellation" className="hover:text-foreground">Cancellation Policy</Link></li>
            <li><Link to="/download-app" className="hover:text-foreground">Download the app</Link></li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="container-duri flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Duri™. All rights reserved.</p>
          <p>Governed by the laws of India · Jurisdiction: Telangana</p>
        </div>
      </div>
    </footer>
  );
}
