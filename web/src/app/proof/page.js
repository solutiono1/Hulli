"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isHash } from "viem";
import PageGate from "@/components/app/PageGate";
import { Card, SoonBadge } from "@/components/app/ui";
import { Pill } from "@/components/landing/ui";

export default function ProofPage() {
  const router = useRouter();
  const [hash, setHash] = useState("");
  const [error, setError] = useState("");

  function lookUp(e) {
    e.preventDefault();
    const value = hash.trim();
    if (!isHash(value)) {
      setError("That is not a transaction hash. It starts 0x and is 66 characters.");
      return;
    }
    router.push(`/receipt/${value}`);
  }

  return (
    <PageGate
      title="Proof of delivery"
      subtitle="A receipt the sender can check themselves, without taking anyone's word for it."
    >
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <Card>
          <p className="text-[15px] font-semibold text-ink">
            Look up a transfer
          </p>
          <p className="mt-1 text-sm text-body">
            Paste the transaction hash from a send. The receipt is read from
            the chain when you open it, so it cannot be edited after the fact.
          </p>
          <p className="mt-2 text-sm text-body">
            Looking for your own payments?{" "}
            <Link href="/history" className="font-semibold text-kicker hover:underline">
              See all your transactions
            </Link>
          </p>
          <form onSubmit={lookUp} className="mt-4">
            <input
              value={hash}
              onChange={(e) => {
                setHash(e.target.value);
                setError("");
              }}
              placeholder="0x..."
              className="w-full rounded-xl border border-card-border bg-chrome px-4 py-3 font-mono text-[13px] text-ink outline-none focus:border-primary"
            />
            {error ? (
              <p className="mt-3 text-[13px] text-signal-red">{error}</p>
            ) : null}
            <Pill type="submit" variant="dark" className="mt-4 w-full">
              Open receipt
            </Pill>
          </form>
        </Card>

        <Card>
          <div className="flex items-start justify-between gap-3">
            <p className="text-[15px] font-semibold text-ink">
              Sent to the sender automatically
            </p>
            <SoonBadge />
          </div>
          <p className="mt-2 text-sm text-body">
            Today a receipt exists for every send and anyone with the link can
            verify it. What is not built yet is the part that pushes that link
            back to whoever sent the money, and lets the student choose what to
            disclose: that it arrived, and optionally what it was for.
          </p>
          <p className="mt-3 text-sm text-body">
            The disclosure stays a choice. Research was clear that students
            reject anything that reads as spend surveillance, so the sender
            sees arrival by default and the purpose only if it is shared.
          </p>
          <div className="mt-5 rounded-xl bg-chrome px-4 py-3">
            <p className="text-xs text-muted">
              The note you can attach to a receipt right now is saved on your
              own device only. It is not yet a real disclosure system.
            </p>
          </div>
        </Card>
      </div>
    </PageGate>
  );
}
