"use client";

/* The product shot on the landing page is a real screenshot of this route,
   not a drawing of a dashboard. It renders the same AppShell and the same
   card components the signed-in app uses; only the numbers are illustrative,
   which the landing page says in as many words. Not linked from anywhere and
   marked noindex in layout.js. */

import { Pill } from "@/components/landing/ui";
import AppShell from "@/components/AppShell";
import { Card, StatCard, SoonBadge } from "@/components/app/ui";

const POINTS = [
  18, 24, 22, 30, 28, 36, 34, 42, 46, 44, 52, 58, 56, 64, 70, 68, 76, 82, 88,
  92,
];

function Sparkline() {
  const width = 460;
  const height = 150;
  const max = Math.max(...POINTS);
  const step = width / (POINTS.length - 1);
  const coords = POINTS.map((p, i) => [
    i * step,
    height - (p / max) * (height - 12) - 6,
  ]);
  const line = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `${line} ${width},${height} 0,${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-[150px] w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hulli-spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7B96B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F7B96B" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#hulli-spark)" />
      <polyline
        points={line}
        fill="none"
        stroke="#E09B45"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Preview() {
  return (
    <AppShell demoEmail="amara@student.ng" demoAddress="0x228C4f9a7E31b5D0c2A8E6f1B9d4C7a3E5b2f759">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] leading-tight text-ink">
            Your money
          </h1>
          <p className="mt-1 text-sm text-body">
            Everything you hold, read live from Base.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Pill variant="light" disabled>
            New cash-out
          </Pill>
          <Pill variant="dark">Send</Pill>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            label="Balance"
            value="248.60"
            unit="USDC"
            note="Live from the chain"
          />
          <StatCard
            label="In growth"
            value="5.12"
            unit="USDC"
            note="Grows while it sits"
          />
          <StatCard
            label="Cashed out"
            value="180,400"
            unit="NGN"
            note="3 payouts"
          />
          <StatCard
            label="Corridors"
            value="4"
            unit="live"
            note="NGN KES UGX TZS"
          />
        </div>

        <Card className="flex h-full flex-col">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[15px] font-semibold text-ink">
                Balance over time
              </p>
              <p className="mt-1 text-sm text-body">
                Grows while it sits, because of the asset held.
              </p>
            </div>
            <span className="rounded-full bg-chrome px-3 py-1 text-[11px] font-semibold text-muted">
              This year
            </span>
          </div>
          <div className="mt-6 flex-1">
            <Sparkline />
            <div className="mt-2 flex justify-between text-[11px] text-muted">
              <span>Jan</span>
              <span>Apr</span>
              <span>Jul</span>
              <span>Oct</span>
              <span>Dec</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <Card>
          <p className="text-[15px] font-semibold text-ink">Your wallet</p>
          <p className="mt-1 text-sm text-body">
            Created for you on sign-in. No seed phrase to keep, no wallet to
            connect.
          </p>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-chrome px-4 py-3">
            <span className="font-mono text-[13px] text-body">
              0x228C...f759
            </span>
            <span className="text-[12px] font-semibold text-kicker">Copy</span>
          </div>
          <p className="mt-4 text-sm text-body">
            Top up from a sender, or move funds in from any Base wallet.
          </p>
          <span className="mt-4 inline-flex">
            <Pill variant="dark">Add funds</Pill>
          </span>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-semibold text-ink">
              Growth on this balance
            </p>
            <SoonBadge label="2.1% this month" />
          </div>
          <p className="mt-2 text-sm text-body">
            Your balance grows because of the asset it is held in. Nothing is
            lent out and nothing is promised as interest.
          </p>
          <p className="mt-5 text-[32px] font-semibold leading-none text-ink">
            5.12
            <span className="ml-2 text-[16px] font-medium text-muted">
              USDC earned
            </span>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Pill variant="dark">Move to balance</Pill>
            <Pill variant="light">See history</Pill>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
