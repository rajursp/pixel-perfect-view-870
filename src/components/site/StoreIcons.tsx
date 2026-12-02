import { DURI_APP_STORES } from "@/lib/app-stores";
import { cn } from "@/lib/utils";

export function GooglePlayIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className="fill-marketplace-blue" d="M3 2.5 13 12 3 21.5Z" />
      <path className="fill-marketplace-green" d="m3 2.5 13.5 7.7L13 12Z" />
      <path className="fill-marketplace-red" d="m3 21.5 13.5-7.7L13 12Z" />
      <path className="fill-marketplace-yellow" d="m16.5 10.2 3.8 2.2a.7.7 0 0 1 0 1.2l-3.8 2.2L13 12Z" transform="translate(0 -1)" />
    </svg>
  );
}

export function AppStoreIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="5" className="fill-marketplace-blue" />
      <g className="stroke-marketplace-foreground" fill="none" strokeWidth="1.8" strokeLinecap="round">
        <path d="m9 5 7.5 13M14 5 6.5 18M5 15h14" />
      </g>
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className="fill-whatsapp" d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.3A10 10 0 1 0 12 2Z" />
      <path className="fill-marketplace-foreground" d="M8.2 6.7c-.3-.2-.8-.2-1 .1-.6.6-.9 1.2-.8 2 .3 2.8 3.8 6.7 7.3 7.8 1.4.4 2.6-.1 3.2-1.2.2-.4.3-.8 0-1l-2.2-1c-.3-.1-.5 0-.7.3l-.7.8c-.2.2-.4.2-.7.1-1.7-.7-3-1.9-3.8-3.5-.1-.2-.1-.4.1-.6l.6-.7c.2-.3.3-.5.1-.8Z" />
    </svg>
  );
}

const badgeTone = {
  dark: { link: "border-footer-border text-footer-foreground hover:bg-footer-border", hint: "text-footer-muted" },
  light: { link: "border-border bg-card text-foreground hover:bg-surface", hint: "text-muted-foreground" },
} as const;

/** The one pair of store buttons used everywhere: footer, download page and app prompts. */
export function StoreBadges({
  tone = "light",
  className,
}: {
  tone?: keyof typeof badgeTone;
  className?: string;
}) {
  const t = badgeTone[tone];
  const link = cn("inline-flex items-center gap-2 rounded-md border px-3 py-2 text-left transition-colors", t.link);
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)} data-testid="store-badges">
      <a
        href={DURI_APP_STORES.android}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Duri on Google Play"
        className={link}
      >
        <GooglePlayIcon />
        <span className="text-xs leading-tight">
          <span className={cn("block", t.hint)}>Get it on</span>
          <span className="block font-semibold">Google Play</span>
        </span>
      </a>
      <a
        href={DURI_APP_STORES.ios}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Duri on the App Store"
        className={link}
      >
        <AppStoreIcon />
        <span className="text-xs leading-tight">
          <span className={cn("block", t.hint)}>Download on the</span>
          <span className="block font-semibold">App Store</span>
        </span>
      </a>
    </div>
  );
}
