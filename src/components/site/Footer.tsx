import { Link } from "@tanstack/react-router";
import { Mail, Phone, Clock, MessageCircle } from "lucide-react";
import logoDark from "@/assets/duri-logo-dark.png.asset.json";
import { popularRoutes, commuteCities } from "@/lib/duri-data";

const socials = [
  {
    name: "X (Twitter)",
    href: "https://x.com/DuriRideSharing",
    path: "M18.9 2H22l-6.8 7.8L23 22h-6.4l-5-6.6L5.8 22H2.6l7.3-8.3L1.6 2H8l4.7 6.2L18.9 2Zm-1.1 18h1.8L7.4 3.9H5.5L17.8 20Z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61583917402483",
    path: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/duriridesharing",
    path: "M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.5.6.2 1 .5 1.4 1 .5.4.8.8 1 1.4.2.4.4 1 .5 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.5 2.2-.2.6-.5 1-1 1.4-.4.5-.8.8-1.4 1-.4.2-1 .4-2.2.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.5-.6-.2-1-.5-1.4-1-.5-.4-.8-.8-1-1.4-.2-.4-.4-1-.5-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.5-2.2.2-.6.5-1 1-1.4.4-.5.8-.8 1.4-1 .4-.2 1-.4 2.2-.5C8.4 2.2 8.8 2.2 12 2.2Zm0 4.9A4.9 4.9 0 1 0 16.9 12 4.9 4.9 0 0 0 12 7.1Zm0 8a3.1 3.1 0 1 1 3.1-3.1A3.1 3.1 0 0 1 12 15.1Zm6.3-8.2a1.15 1.15 0 1 1-1.15-1.15A1.15 1.15 0 0 1 18.3 6.9Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/duriridesharing",
    path: "M6.9 21.5H3.3V9.2h3.6v12.3ZM5.1 7.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm15.6 13.9h-3.6v-6.4c0-1.6-.6-2.6-2-2.6-1.1 0-1.7.7-2 1.4-.1.3-.1.7-.1 1v6.6H9.4s0-10.7 0-12.3H13v1.7c.5-.8 1.4-1.9 3.4-1.9 2.5 0 4.3 1.6 4.3 5.1v7.4Z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@DuriRideSharing",
    path: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z",
  },
];

const whatsappUrl =
  "https://wa.me/917680938741?text=" +
  encodeURIComponent("Hi Duri support, I need help with my ride.");

export function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container-duri grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <img src={logoDark.url} alt="Duri Ridesharing App" className="h-20 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-footer-muted">
            Duri is the community mobility network that unlocks unused transportation capacity
            through trusted intercity ridesharing and daily commutes. Share to save.
          </p>

          <ul className="mt-6 space-y-2 text-sm">
            <li>
              <a
                href="mailto:contact@hansaitechnosoft.com"
                className="inline-flex items-center gap-2 text-footer-muted hover:text-footer-foreground"
              >
                <Mail size={16} aria-hidden="true" /> contact@hansaitechnosoft.com
              </a>
            </li>
            <li>
              <a
                href="tel:+917680938741"
                className="inline-flex items-center gap-2 text-footer-muted hover:text-footer-foreground"
              >
                <Phone size={16} aria-hidden="true" /> +91 76809 38741
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-footer-muted">
              <Clock size={16} aria-hidden="true" /> Available hrs: 8 AM to 10 PM IST
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-md border border-footer-border px-3 py-2 text-sm font-medium hover:bg-footer-border"
              >
                <MessageCircle size={16} aria-hidden="true" /> Share on WhatsApp
              </a>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://play.google.com/store/apps/details?id=com.hst.duriapp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get Duri on Google Play"
              className="inline-flex items-center gap-2 rounded-md border border-footer-border px-3 py-2 hover:bg-footer-border"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M3.6 2.3 13.9 12 3.6 21.7A1.8 1.8 0 0 1 3 20.4V3.6a1.8 1.8 0 0 1 .6-1.3Zm11.6 11 2.9 2.7-3.4 1.9-2.4-2.3 2.9-2.3Zm0-2.6-2.9-2.3L14.7 6l3.4 1.9-2.9 2.8Zm4.6-2 1.6.9c1.1.6 1.1 2.2 0 2.8l-1.6.9-3-2.3 3-2.3Z" />
              </svg>
              <span className="text-xs leading-tight">
                <span className="block text-footer-muted">Get it on</span>
                <span className="block font-semibold">Google Play</span>
              </span>
            </a>
            <a
              href="https://apps.apple.com/in/app/duri/id6755706995"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Duri on the App Store"
              className="inline-flex items-center gap-2 rounded-md border border-footer-border px-3 py-2 hover:bg-footer-border"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.2.5-.8.8-1.6 1-2.1-2.1-.8-2.4-3.7-2.4-3.9ZM14.3 5.9c.6-.8 1-1.8.9-2.9-1 .1-2.1.7-2.7 1.4-.6.7-1 1.7-.9 2.7 1 .1 2.1-.5 2.7-1.2Z" />
              </svg>
              <span className="text-xs leading-tight">
                <span className="block text-footer-muted">Download on the</span>
                <span className="block font-semibold">App Store</span>
              </span>
            </a>
          </div>
        </div>

        <nav aria-label="Ride" className="text-sm">
          <h2 className="font-semibold">Ride &amp; Host</h2>
          <ul className="mt-3 space-y-2 text-footer-muted">
            <li>
              <Link to="/find-a-ride" className="hover:text-footer-foreground">
                Find a Ride
              </Link>
            </li>
            <li>
              <Link to="/rides" className="hover:text-footer-foreground">
                Available Rides
              </Link>
            </li>
            <li>
              <Link to="/host" className="hover:text-footer-foreground">
                Offer a Ride
              </Link>
            </li>
            <li>
              <Link to="/my-rides" className="hover:text-footer-foreground">
                My Rides
              </Link>
            </li>
            <li>
              <Link to="/commute-calculator" className="hover:text-footer-foreground">
                Commute Calculator
              </Link>
            </li>
            <li>
              <Link to="/how-duri-works" className="hover:text-footer-foreground">
                How Duri Works
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Popular routes" className="text-sm">
          <h2 className="font-semibold">Popular routes</h2>
          <ul className="mt-3 space-y-2 text-footer-muted">
            {popularRoutes.slice(0, 6).map((r) => (
              <li key={r.slug}>
                <Link
                  to="/rideshare/$route"
                  params={{ route: r.slug }}
                  className="hover:text-footer-foreground"
                >
                  {r.from} to {r.to}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 font-semibold">Daily commute</h2>
          <ul className="mt-3 space-y-2 text-footer-muted">
            {commuteCities.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/daily-commute/$city"
                  params={{ city: c.slug }}
                  className="hover:text-footer-foreground"
                >
                  {c.name} commute carpool
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company and legal" className="text-sm">
          <h2 className="font-semibold">Trust &amp; legal</h2>
          <ul className="mt-3 space-y-2 text-footer-muted">
            <li>
              <Link to="/safety" className="hover:text-footer-foreground">
                Safety
              </Link>
            </li>
            <li>
              <Link to="/corporate-carpool" className="hover:text-footer-foreground">
                Corporate Carpool
              </Link>
            </li>
            <li>
              <Link to="/help" className="hover:text-footer-foreground">
                Help &amp; Support
              </Link>
            </li>
            <li>
              <Link to="/legal" className="hover:text-footer-foreground">
                Legal &amp; Compliance
              </Link>
            </li>
            <li>
              <Link to="/legal/terms" className="hover:text-footer-foreground">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/legal/privacy" className="hover:text-footer-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/legal/cancellation" className="hover:text-footer-foreground">
                Cancellation Policy
              </Link>
            </li>
            <li>
              <Link to="/download-app" className="hover:text-footer-foreground">
                Download the app
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Resources" className="text-sm">
          <h2 className="font-semibold">Resources</h2>
          <ul className="mt-3 space-y-2 text-footer-muted">
            <li>
              <Link to="/find-a-ride-faqs" className="hover:text-footer-foreground">
                Find a Ride FAQs
              </Link>
            </li>
            <li>
              <Link to="/how-duri-works" className="hover:text-footer-foreground">
                How Duri Works
              </Link>
            </li>
            <li>
              <Link to="/safety" className="hover:text-footer-foreground">
                Safety guidelines
              </Link>
            </li>
            <li>
              <Link to="/help" className="hover:text-footer-foreground">
                Help centre
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-footer-border">
        <div className="container-duri flex flex-col gap-6 py-6 text-xs text-footer-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            ©&nbsp;2026{" "}
            <a
              href="https://www.hansaitechnosoft.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-footer-foreground"
            >
              HansAI Techno Soft Private Limited
            </a>
            . All rights reserved. · Governed by the laws of India · Jurisdiction: Telangana
          </p>
          <div className="flex items-center gap-3">
            <span>Follow us on</span>
            <ul className="flex flex-wrap items-center gap-3">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-footer-border text-footer-muted transition-colors hover:bg-footer-border hover:text-footer-foreground"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
