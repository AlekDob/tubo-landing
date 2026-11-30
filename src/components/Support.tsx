import { SUPPORT } from "@/lib/site";
import { SectionLabel } from "./SectionLabel";

// "Buy Tubo a coffee": each choice is a Stripe Payment Link (hosted checkout, no server code).
// data-track/data-amount feed OpenPanel's trackAttributes: event `support_click`.
export function Support() {
  return (
    <section id="support" className="scroll-mt-20 border-t border-line px-4 py-28 sm:px-6 md:py-36">
      <div className="reveal mx-auto max-w-3xl text-center">
        <div className="flex justify-center"><SectionLabel>Support</SectionLabel></div>
        <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
          Tubo is free.
          <span className="block font-serif font-normal italic text-accent">Coffee keeps it going.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          No ads, no subscription, no tracking. If Tubo earned a spot on your desktop, buy it a coffee.
          It pays for the Apple developer account and the time that goes into every new version.
        </p>
        <ul className="mt-12 grid gap-3 sm:grid-cols-3">
          {SUPPORT.tiers.map((tier) => <TierCard key={tier.amount} {...tier} />)}
        </ul>
        <p className="mt-6 text-sm text-muted">
          <a href={SUPPORT.customUrl} data-track="support_click" data-amount="custom" className="text-foreground underline underline-offset-4 hover:text-accent">
            Or choose your own amount
          </a>
        </p>
        <p className="mt-8 text-xs text-faint">Secure checkout by Stripe · Card, Apple Pay and Google Pay</p>
      </div>
    </section>
  );
}

type Tier = (typeof SUPPORT.tiers)[number];

function TierCard({ cups, amount, label, url }: Tier) {
  return (
    <li>
      <a
        href={url}
        data-track="support_click"
        data-amount={amount}
        className="group flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface px-6 py-8 transition hover:-translate-y-1 hover:border-accent/50"
      >
        <span className="flex gap-1 text-accent" aria-hidden>
          {Array.from({ length: cups }, (_, i) => <CupIcon key={i} />)}
        </span>
        <span className="text-sm text-muted">{label}</span>
        <span className="text-3xl font-semibold tracking-tight">€{amount}</span>
      </a>
    </li>
  );
}

export function CupIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8zM6 2v2M10 2v2M14 2v2" />
    </svg>
  );
}
