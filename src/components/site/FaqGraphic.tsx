import { MessageCircleQuestion, Sparkles, ShieldCheck } from "lucide-react";

/** Decorative FAQ illustration — chat bubbles answering common ride questions. */
export function FaqGraphic() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-sm rounded-3xl border border-border bg-card p-6 shadow-card"
    >
      <div className="absolute -right-3 -top-3 grid size-11 place-items-center rounded-2xl bg-guest text-background shadow-raised">
        <MessageCircleQuestion className="size-5" />
      </div>
      <div className="space-y-3">
        <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-guest-soft px-4 py-2.5 text-xs font-semibold text-guest-foreground">
          How do I book a seat?
        </div>
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-foreground px-4 py-2.5 text-xs text-background">
          Search your route, pick a ride, tap book — done.
        </div>
        <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-guest-soft px-4 py-2.5 text-xs font-semibold text-guest-foreground">
          Are Hosts verified?
        </div>
        <div className="ml-auto flex w-fit max-w-[85%] items-center gap-1.5 rounded-2xl rounded-tr-sm bg-foreground px-4 py-2.5 text-xs text-background">
          <ShieldCheck className="size-3.5 shrink-0" /> Yes — ID &amp; vehicle checks.
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5">
        <Sparkles className="size-4 text-guest" />
        <span className="text-xs text-muted-foreground">Ask anything about Duri…</span>
        <span className="ml-auto size-2 animate-pulse rounded-full bg-guest" />
      </div>
    </div>
  );
}
