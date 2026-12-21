"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePrivy } from "@privy-io/react-auth";
import {
  useBlock,
  useWaitForTransactionReceipt,
  useAccount,
} from "wagmi";
import { decodeEventLog, formatUnits } from "viem";
import { ERC20_TRANSFER_EVENT } from "@/lib/erc20";
import { USDC_DECIMALS, EXPLORER_TX_URL } from "@/lib/tokens";
import { Pill } from "@/components/landing/ui";

function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function purposeStorageKey(hash) {
  return `hulli-demo-purpose-${hash}`;
}

export default function Receipt() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center bg-background">
          <p className="text-sm text-muted">Loading...</p>
        </div>
      }
    >
      <ReceiptContent />
    </Suspense>
  );
}

function ReceiptContent() {
  const { hash } = useParams();
  const { chain } = useAccount();
  // A sender who opens a shared receipt link may not have a Hulli account,
  // so only signed-in users are pointed at the dashboard.
  const { ready, authenticated } = usePrivy();
  const signedIn = ready && authenticated;
  const homeHref = signedIn ? "/dashboard" : "/";
  const homeLabel = signedIn ? "Back to dashboard" : "Go to Hulli";

  const {
    data: receipt,
    isLoading,
    isError,
  } = useWaitForTransactionReceipt({ hash });

  const { data: block } = useBlock({
    blockNumber: receipt?.blockNumber,
    query: { enabled: Boolean(receipt?.blockNumber) },
  });

  const transfer = useMemo(() => {
    if (!receipt) return null;
    for (const log of receipt.logs) {
      try {
        const decoded = decodeEventLog({
          abi: [ERC20_TRANSFER_EVENT],
          data: log.data,
          topics: log.topics,
        });
        if (decoded.eventName === "Transfer") return decoded.args;
      } catch {
        // not a Transfer log, skip
      }
    }
    return null;
  }, [receipt]);

  const savedNote = useMemo(() => {
    if (typeof window === "undefined" || !hash) return null;
    const raw = localStorage.getItem(purposeStorageKey(hash));
    return raw ? JSON.parse(raw) : null;
  }, [hash]);

  const [purpose, setPurpose] = useState(savedNote?.purpose ?? "");
  const [disclosed, setDisclosed] = useState(Boolean(savedNote?.disclosed));
  const [saved, setSaved] = useState(false);

  function saveNote(e) {
    e.preventDefault();
    localStorage.setItem(
      purposeStorageKey(hash),
      JSON.stringify({ purpose, disclosed }),
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="flex flex-1 flex-col items-center bg-background px-6 py-16">
      <div className="w-full max-w-xl">
        <Link
          href={homeHref}
          className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-body hover:text-ink"
        >
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          {homeLabel}
        </Link>
        <h1 className="font-serif text-2xl text-ink">Proof of delivery</h1>
        <p className="mt-2 text-sm text-body">
          Read live from {chain?.name ?? "the chain"}. Anyone can verify this
          independently on a block explorer.
        </p>

        <div className="mt-6 rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
          {isLoading ? (
            <p className="text-sm text-muted">Waiting for confirmation...</p>
          ) : isError ? (
            <p className="text-sm text-signal-red">
              Couldn&apos;t find this transaction.
            </p>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-signal-green" />
                <span className="text-[13px] font-semibold text-signal-green">
                  Delivered
                </span>
              </div>

              <p className="mt-4 text-[40px] font-semibold leading-none text-ink">
                {transfer ? formatUnits(transfer.value, USDC_DECIMALS) : "..."}
                <span className="ml-2 text-[18px] font-medium text-muted">
                  USDC
                </span>
              </p>

              <dl className="mt-6 space-y-3 text-[13px]">
                <div className="flex justify-between">
                  <dt className="text-muted">From</dt>
                  <dd className="font-mono text-ink">
                    {transfer ? shortAddress(transfer.from) : "-"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">To</dt>
                  <dd className="font-mono text-ink">
                    {transfer ? shortAddress(transfer.to) : "-"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Block</dt>
                  <dd className="text-ink">
                    {receipt ? receipt.blockNumber.toString() : "-"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Time</dt>
                  <dd className="text-ink">
                    {block
                      ? new Date(Number(block.timestamp) * 1000).toLocaleString()
                      : "-"}
                  </dd>
                </div>
              </dl>

              <a
                href={EXPLORER_TX_URL(hash)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block text-[13px] font-semibold text-kicker hover:underline"
              >
                View on block explorer
              </a>
            </>
          )}
        </div>

        <form
          onSubmit={saveNote}
          className="mt-5 rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
        >
          <p className="text-[15px] font-semibold text-ink">
            What was this for?
          </p>
          <p className="mt-1 text-xs text-muted">
            Optional, and up to the recipient to share. Saved on this device
            only for this demo, not yet a persisted disclosure system.
          </p>
          <input
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="e.g. Tuition"
            className="mt-3 w-full rounded-xl border border-card-border bg-chrome px-4 py-3 text-[13px] text-ink outline-none focus:border-primary"
          />
          <label className="mt-3 flex items-center gap-2 text-[13px] text-body">
            <input
              type="checkbox"
              checked={disclosed}
              onChange={(e) => setDisclosed(e.target.checked)}
            />
            Share this note with the sender
          </label>
          <button
            type="submit"
            className="mt-4 text-[13px] font-semibold text-kicker hover:underline"
          >
            {saved ? "Saved" : "Save"}
          </button>
        </form>

        <Link href={homeHref} className="mt-6 flex">
          <Pill as="span" variant="dark" className="w-full">
            {homeLabel}
          </Pill>
        </Link>
      </div>
    </div>
  );
}
