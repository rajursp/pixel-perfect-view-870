import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Mail, Phone, Clock, Building2, Car, CalendarClock, Leaf, ShieldCheck, Headphones, Route, MapPinned, type LucideIcon } from "lucide-react";
import logoDark from "@/assets/duri-logo-dark.png.asset.json";
import { intercityRoutes, commuteCities } from "@/lib/duri-data";
import { AppStoreIcon, GooglePlayIcon, WhatsAppIcon } from "@/components/site/StoreIcons";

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

type FooterPath =
  | "/partners"
  | "/rewards"
  | "/members"
  | "/admin"
  | "/about"
  | "/news"
  | "/benefits"
  | "/corporate-carpool"
  | "/how-duri-works"
  | "/find-a-ride"
  | "/host"
  | "/my-rides"
  | "/daily-commute"
  | "/commute-calculator"
  | "/legal"
  | "/legal/terms"
  | "/legal/privacy"
  | "/legal/cancellation"
  | "/help";

type FooterItem =
  { label: string; to: FooterPath; hash?: string } | { label: string; href: string };

const sections: { title: string; icon: LucideIcon; items: FooterItem[] }[] = [
  {
    title: "Company",
    icon: Building2,
    items: [
      { label: "About Us", to: "/about" },
      { label: "News", to: "/news" },
      { label: "How Duri Works", to: "/how-duri-works" },
      { label: "Duri Benefits", to: "/benefits" },
    ],
  },
  {
    title: "Ride & Host",
    icon: Car,
    items: [
      { label: "Find a Ride", to: "/find-a-ride" },
      { label: "Share a Ride", to: "/host" },
      { label: "My Rides", to: "/my-rides" },
    ],
  },
  {
    title: "Commute",
    icon: CalendarClock,
    items: [
      { label: "Daily Commute", to: "/daily-commute" },
      { label: "Corporate Carpool", to: "/corporate-carpool" },
      { label: "Commute Calculator", to: "/commute-calculator" },
      { label: "Add Company", to: "/corporate-carpool", hash: "lets-talk" },
    ],
  },
  {
    title: "Green Mobility",
    icon: Leaf,
    items: [
      { label: "Partners", to: "/partners" },
      { label: "Rewards", to: "/rewards" },
      { label: "Members", to: "/members" },
      { label: "Admin", to: "/admin" },
    ],
  },
  {
    title: "Trust & Legal",
    icon: ShieldCheck,
    items: [
      { label: "Terms and Conditions", to: "/legal/terms" },
      { label: "Privacy Policy", to: "/legal/privacy" },
      { label: "Cancellation Policy", to: "/legal/cancellation" },
      { label: "Account Deletion", to: "/legal", hash: "account-deletion" },
      { label: "Trip Insurance", to: "/legal", hash: "trip-insurance" },
      { label: "Payment Terms and Conditions", to: "/legal", hash: "payment-terms" },
    ],
  },
  {
    title: "Help & Support",
    icon: Headphones,
    items: [
      { label: "Report an Issue", to: "/help", hash: "report-title" },
      { label: "My Support Tickets", to: "/help" },
      { label: "WhatsApp Support", href: whatsappUrl },
    ],
  },
];

const linkClass = "hover:text-footer-foreground";

/** Phones show every section, each collapsed until tapped. */
const mobileSections = sections;

function FooterLink({ item }: { item: FooterItem }) {
  if ("href" in item) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-2`}>
        {item.href === whatsappUrl && <WhatsAppIcon className="size-4 shrink-0" />}
        {item.label}
      </a>
    );
  }
  return (
    <Link to={item.to} {...(item.hash ? { hash: item.hash } : {})} className={linkClass}>
      {item.label}
    </Link>
  );
}

export function Footer() {
  const pathname = useLocation({ select: (location) => location.pathname });
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="hidden border-b border-footer-border md:block" data-testid="routes-footer">
        <div className="container-duri grid gap-10 py-12 text-sm lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <nav aria-label="Popular Intercity Routes">
            <h2 className="flex items-center gap-2.5 font-semibold"><Route aria-hidden="true" className="size-5 shrink-0 text-guest" />Popular Intercity Routes</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-footer-muted sm:grid-cols-2 md:grid-cols-3">
              {intercityRoutes.map((r) => (
                <li key={r.slug}>
                  <Link to="/rideshare/$route" params={{ route: r.slug }} className={linkClass}>
                    {r.from} to {r.to}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Popular Intracity Commutes">
            <h2 className="flex items-center gap-2.5 font-semibold"><MapPinned aria-hidden="true" className="size-5 shrink-0 text-host" />Popular Intracity Commutes</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-footer-muted sm:grid-cols-2 lg:grid-cols-1">
              {commuteCities.map((c) => (
                <li key={c.slug}>
                  <Link to="/daily-commute/$city" params={{ city: c.slug }} className={linkClass}>
                    {c.name} commute carpool
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="container-duri py-10 md:py-14" data-testid="main-footer">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12">
          <div className="space-y-6">
          <div>
            <img src={logoDark.url} alt="Duri Ridesharing App" className="h-20 w-auto" />
            <p className="mt-4 max-w-sm text-sm text-footer-muted">
              Duri is the community mobility network that unlocks unused transportation capacity
              through trusted intercity ridesharing and daily commutes. Share to save.
            </p>
          </div>

          <ul className="hidden space-y-2 text-sm md:block">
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
            <li className="flex items-center gap-2 text-footer-muted">
              <Clock size={16} aria-hidden="true" /> Available hrs: 8 AM to 10 PM IST
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-md border border-footer-border px-3 py-2 text-sm font-medium hover:bg-footer-border"
              >
                <WhatsAppIcon className="size-5" /> Share on WhatsApp
              </a>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://play.google.com/store/apps/details?id=com.hst.duriapp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get Duri on Google Play"
              className="inline-flex items-center gap-2 rounded-md border border-footer-border px-3 py-2 hover:bg-footer-border"
            >
              <GooglePlayIcon />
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
              <AppStoreIcon />
              <span className="text-xs leading-tight">
                <span className="block text-footer-muted">Download on the</span>
                <span className="block font-semibold">App Store</span>
              </span>
            </a>
          </div>
          </div>

        <div
          key={pathname}
          className="border-t border-footer-border text-sm md:hidden"
          data-testid="mobile-footer-sections"
        >
          {mobileSections.map((section) => (
            <details key={section.title} className="group border-b border-footer-border">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-3">
                  <section.icon aria-hidden="true" className="size-5 shrink-0 text-host" />
                  {section.title}
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-footer-muted transition-transform group-open:rotate-180"
                />
              </summary>
              <ul className="space-y-3 pb-5 text-footer-muted">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="hidden gap-x-6 gap-y-10 text-sm md:grid md:grid-cols-3">
          {sections.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="flex items-center gap-2.5 font-semibold">
                <section.icon aria-hidden="true" className="size-5 shrink-0 text-host" />
                {section.title}
              </h2>
              <ul className="mt-3 space-y-2 text-footer-muted">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 text-xs text-footer-muted sm:flex-row sm:items-center sm:justify-between">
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
