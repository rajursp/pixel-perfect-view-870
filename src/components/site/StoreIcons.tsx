export function GooglePlayIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M3.6 2.3 13.9 12 3.6 21.7A1.8 1.8 0 0 1 3 20.4V3.6a1.8 1.8 0 0 1 .6-1.3Zm11.6 11 2.9 2.7-3.4 1.9-2.4-2.3 2.9-2.3Zm0-2.6-2.9-2.3L14.7 6l3.4 1.9-2.9 2.8Zm4.6-2 1.6.9c1.1.6 1.1 2.2 0 2.8l-1.6.9-3-2.3 3-2.3Z" />
    </svg>
  );
}

export function AppStoreIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.2.5-.8.8-1.6 1-2.1-2.1-.8-2.4-3.7-2.4-3.9ZM14.3 5.9c.6-.8 1-1.8.9-2.9-1 .1-2.1.7-2.7 1.4-.6.7-1 1.7-.9 2.7 1 .1 2.1-.5 2.7-1.2Z" />
    </svg>
  );
}