"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";

const CORRIDORS = [
  { code: "NGN", label: "Nigeria" },
  { code: "KES", label: "Kenya" },
  { code: "UGX", label: "Uganda" },
  { code: "TZS", label: "Tanzania" },
];

const STEPS = [
  {
    number: "1",
    title: "Connect your wallet",
    status: "live",
    tint: "bg-tint-lavender",
    body: "Working now, on Base. The only fully wired-up piece so far — everything below is still being built, and says so.",
  },
  {
    number: "2",
    title: "Your balance grows, just by holding it",
    status: "pending",
    tint: "bg-tint-peach",
    body: "Held as a yield-bearing stablecoin, not plain USDC — it grows on its own. Never framed as interest, because it isn't.",
  },
  {
    number: "3",
    title: "Cash out to local currency",
    status: "pending",
    tint: "bg-tint-mint",
    body: "Redeemed back to USDC, then off-ramped through Paycrest — never a P2P trade, so it never reads as crypto trading to a bank's fraud system.",
  },
  {
    number: "4",
    title: "Whoever sent it gets proof",
    status: "pending",
    tint: "bg-tint-pink",
    body: "Selective disclosure, not full spend surveillance — the sender sees it landed, not every line of your spending.",
  },
];

function Pill({ children, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors";
  // Each variant is a complete, self-contained color treatment. Never pass a
  // variant AND a conflicting color className together — Tailwind resolves
  // same-specificity class conflicts by stylesheet order, not by which class
  // appears later in this string, so stacking two "bg-*" utilities is
  // fragile and was rendering unpredictably. Add a new variant instead.
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-soft",
    soft: "bg-primary/10 text-primary hover:bg-primary/15",
    ghost: "bg-white text-primary hover:bg-primary/5",
    inverse: "bg-white text-primary hover:bg-white/90",
    inverseSoft: "bg-white/15 text-white hover:bg-white/25",
  };
  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

function StepCard({ step }) {
  const isLive = step.status === "live";
  return (
    <div
      className={`${step.tint} flex flex-col gap-3 rounded-[28px] p-6 transition-transform hover:-translate-y-1`}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
          {step.number}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isLive ? "bg-primary text-white" : "bg-white/70 text-muted"
          }`}
        >
          {isLive ? "live" : "coming next"}
        </span>
      </div>
      <h3 className="text-lg font-semibold tracking-tight text-foreground">
        {step.title}
      </h3>
      <p className="text-sm leading-relaxed text-foreground/70">
        {step.body}
      </p>
    </div>
  );
}

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="flex flex-1 flex-col bg-background font-sans">
      {/* Top bar */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-lg font-bold tracking-tight text-foreground">
          Hulli
        </span>
        <ConnectButton />
      </header>

      {/* Hero */}
      <section className="bg-primary-soft">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-6 py-24 text-left">
          <Pill variant="inverseSoft">Built for Zura Hack: Beta Edition</Pill>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tighter text-white sm:text-6xl">
            Turn stablecoin into spendable money, without the bank freeze.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-white/80">
            A parent, client, or diaspora relative sends stablecoin. You get
            it as safe, legitimate local currency — and whoever sent it gets
            proof it arrived.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <ConnectButton.Custom>
              {({ account, openConnectModal }) => (
                <button onClick={openConnectModal}>
                  <Pill variant="inverse">
                    {account ? "Wallet connected" : "Connect wallet to start"}
                  </Pill>
                </button>
              )}
            </ConnectButton.Custom>
            <span className="text-sm text-white/60">
              Base Sepolia for now — mainnet before the live demo.
            </span>
          </div>
        </div>
      </section>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 py-20">
        {/* How it works */}
        <section className="flex flex-col gap-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">
            How it works
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {STEPS.map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </div>
        </section>

        {/* Corridors — single accent-color moment */}
        <section className="flex flex-col items-start gap-4 rounded-[28px] bg-accent/90 px-8 py-10">
          <span className="rounded-full bg-foreground/90 px-3 py-1 text-xs font-semibold text-background">
            Built for Africa first
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Live on four corridors from day one
          </h2>
          <div className="flex flex-wrap gap-2">
            {CORRIDORS.map((c) => (
              <span
                key={c.code}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-foreground"
              >
                {c.code} · {c.label}
              </span>
            ))}
          </div>
          <p className="text-sm text-foreground/70">
            Confirmed live on Paycrest&apos;s own active-corridors list. No
            other currency is promised until it&apos;s actually verified.
          </p>
        </section>

        {/* Trust / non-custodial — navy accent, reserved for this one moment */}
        <section className="flex flex-col gap-4 rounded-[28px] bg-navy px-8 py-12 text-white">
          <h2 className="text-2xl font-bold tracking-tight">
            We never hold your money.
          </h2>
          <p className="max-w-xl text-white/70 leading-relaxed">
            Every cash-out routes through Paycrest&apos;s own licensed rails —
            Hulli never custodies funds. That&apos;s not just a compliance
            choice, it&apos;s what keeps your cash-out from ever looking like
            P2P crypto trading to your bank&apos;s fraud system.
          </p>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-6 py-10 text-xs text-muted">
        Hulli — a Zura Hack: Beta Edition entry. Nothing here claims to be
        finished until it is.
      </footer>
    </div>
  );
}
