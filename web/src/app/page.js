"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";

const CORRIDORS = [
  { code: "NGN", label: "Nigeria" },
  { code: "KES", label: "Kenya" },
  { code: "UGX", label: "Uganda" },
  { code: "TZS", label: "Tanzania" },
];

function Step({ number, title, status, children }) {
  const isLive = status === "live";
  return (
    <div className="flex gap-4 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
          isLive
            ? "bg-emerald-600 text-white"
            : "bg-zinc-200 text-zinc-500 dark:bg-zinc-800"
        }`}
      >
        {number}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
            {title}
          </h3>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
              isLive
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            {isLive ? "live" : "coming next"}
          </span>
        </div>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {children}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-1 flex-col gap-10 px-6 py-20">
        <header className="flex flex-col gap-3">
          <span className="text-sm font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
            Hulli
          </span>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
            Turn stablecoins into spendable money, without the bank freeze.
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            A parent, client, or diaspora relative sends stablecoin. A student
            gets it as safe, legitimate local currency — and whoever sent it
            gets proof it arrived. Built on Base, cashed out through Paycrest.
          </p>
        </header>

        <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div>
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
              {isConnected ? "Wallet connected" : "Connect a wallet to start"}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Base Sepolia for now — switch to Base mainnet before the live demo.
            </p>
          </div>
          <ConnectButton />
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            How it works
          </h2>
          <Step number="1" title="Wallet connects on Base" status="live">
            Working now via RainbowKit — the only fully wired-up piece so
            far. Everything below is still being built; nothing here fakes a
            result it hasn&apos;t actually produced.
          </Step>
          <Step
            number="2"
            title="Balance earns yield just by sitting there"
            status="pending"
          >
            Held as a yield-bearing stablecoin (not plain USDC) so it grows on
            its own — never framed as interest, because it isn&apos;t.
          </Step>
          <Step
            number="3"
            title="Cash out to local currency via Paycrest"
            status="pending"
          >
            Redeem the yield token back to USDC, then off-ramp through
            Paycrest — never a P2P trade, so it never reads as crypto trading
            to a bank&apos;s fraud system.
          </Step>
          <Step
            number="4"
            title="Sender gets proof it arrived"
            status="pending"
          >
            Selective disclosure, not full spend surveillance — the sender
            sees it landed, not every line of the student&apos;s spending.
          </Step>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            MVP corridors
          </h2>
          <div className="flex flex-wrap gap-2">
            {CORRIDORS.map((c) => (
              <span
                key={c.code}
                className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
              >
                {c.code} · {c.label}
              </span>
            ))}
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Confirmed live on Paycrest&apos;s own active-corridors list. No
            other currency is promised here until it&apos;s actually verified.
          </p>
        </section>
      </main>
    </div>
  );
}
