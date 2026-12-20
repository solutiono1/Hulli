"use client";

import PageGate from "@/components/app/PageGate";
import { Card, SoonBadge } from "@/components/app/ui";
import { Pill } from "@/components/landing/ui";

const CORRIDORS = [
  { code: "NGN", country: "Nigeria" },
  { code: "KES", country: "Kenya" },
  { code: "UGX", country: "Uganda" },
  { code: "TZS", country: "Tanzania" },
];

const STEPS = [
  {
    title: "Redeem to USDC",
    body: "Anything sitting in growth comes back to plain USDC on Base first.",
  },
  {
    title: "Hand off to a licensed rail",
    body: "The USDC goes to Paycrest, which is already licensed to pay out locally. Hulli never holds your money and never becomes the exchange.",
  },
  {
    title: "Local currency lands in a bank account",
    body: "Because the payout comes from a licensed provider rather than a person on a P2P app, it does not look like crypto trading to a bank's fraud system.",
  },
];

export default function CashOutPage() {
  return (
    <PageGate
      title="Cash out"
      subtitle="Stablecoin to local currency, without the P2P bank-freeze risk."
    >
      <Card className="mt-6 border-primary-tint bg-primary-tint/25">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-semibold text-ink">
              Not live yet
            </p>
            <p className="mt-2 max-w-xl text-sm text-body">
              Cash-out runs through Paycrest, and Paycrest only issues live API
              access once a business verification is approved. That application
              is in, and there is no sandbox to build against in the meantime,
              so this screen stays honest rather than simulating a payout that
              did not happen.
            </p>
          </div>
          <SoonBadge />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Pill variant="light" disabled>
            Start a cash-out
          </Pill>
          <span className="text-xs text-muted">
            Enabled the day the rail is approved.
          </span>
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <Card>
          <p className="text-[15px] font-semibold text-ink">
            How a cash-out will work
          </p>
          <ol className="mt-4 flex flex-col gap-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-chrome text-[11px] font-semibold text-kicker">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-ink">
                    {step.title}
                  </p>
                  <p className="mt-1 text-[13px] text-body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <p className="text-[15px] font-semibold text-ink">
            Where it will pay out
          </p>
          <p className="mt-1 text-sm text-body">
            These four are confirmed on Paycrest&apos;s own active-corridor
            list. Nothing else is promised until it is verified the same way.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {CORRIDORS.map((c) => (
              <div
                key={c.code}
                className="rounded-xl border border-card-border bg-chrome px-4 py-3"
              >
                <p className="text-[14px] font-semibold text-ink">{c.code}</p>
                <p className="mt-0.5 text-[12px] text-muted">{c.country}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageGate>
  );
}
