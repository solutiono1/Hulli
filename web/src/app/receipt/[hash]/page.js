"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePrivy } from "@privy-io/react-auth";
import {
  useBlock,
  useWaitForTransactionReceipt,
  useTransaction,
  useAccount,
} from "wagmi";
import { decodeEventLog, formatEther, formatUnits } from "viem";
import { ERC20_TRANSFER_EVENT } from "@/lib/erc20";
import { USDC_ADDRESS, USDC_DECIMALS, EXPLORER_TX_URL } from "@/lib/tokens";
import { CopyButton } from "@/components/app/ui";
import { ExternalLink, Printer } from "lucide-react";
import { Pill } from "@/components/landing/ui";

function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function Row({ label, copy, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt className="text-muted">{label}</dt>
      <dd className="flex items-center gap-3 text-right text-ink">
        {children}
        {copy ? <CopyButton value={copy} /> : null}
      </dd>
    </div>
  );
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
  const { chain, address: me } = useAccount();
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

  const { data: tx } = useTransaction({ hash });

  const { data: block } = useBlock({
    blockNumber: receipt?.blockNumber,
    query: { enabled: Boolean(receipt?.blockNumber) },
  });

  const transfer = useMemo(() => {
    if (!receipt) return null;
    const usdc = Object.values(USDC_ADDRESS).map((a) => a.toLowerCase());
    for (const log of receipt.logs) {
      if (!usdc.includes(log.address.toLowerCase())) continue;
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

  // Base charges an L2 execution fee plus an L1 data fee; both are on the receipt.
  const networkFee = receipt
    ? receipt.gasUsed * receipt.effectiveGasPrice + (receipt.l1Fee ?? 0n)
    : null;
  const mine = me?.toLowerCase();
  const direction = !transfer || !mine
    ? null
    : transfer.from.toLowerCase() === mine && transfer.to.toLowerCase() === mine
      ? "self"
      : transfer.from.toLowerCase() === mine
        ? "out"
        : transfer.to.toLowerCase() === mine
          ? "in"
          : null;
  const sign = direction === "out" ? "-" : direction === "in" ? "+" : "";
  const title =
    direction === "out" ? "Sent" : direction === "in" ? "Received" : "Transfer";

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
          className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-body hover:text-ink print:hidden"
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
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold text-ink">{title}</p>
                {receipt?.status === "success" ? (
                  <span className="flex items-center gap-2 text-[13px] font-semibold text-signal-green">
                    <span className="h-2 w-2 rounded-full bg-signal-green" />
                    Delivered
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-[13px] font-semibold text-signal-red">
                    <span className="h-2 w-2 rounded-full bg-signal-red" />
                    Failed
                  </span>
                )}
              </div>

              <p className="mt-4 text-[40px] font-semibold leading-none text-ink">
                {transfer
                  ? `${sign}${formatUnits(transfer.value, USDC_DECIMALS)}`
                  : "..."}
                <span className="ml-2 text-[18px] font-medium text-muted">
                  USDC
                </span>
              </p>

              <dl className="mt-6 divide-y divide-hairline border-t border-hairline text-[13px]">
                <Row label="Time">
                  {block
                    ? new Date(Number(block.timestamp) * 1000).toLocaleString()
                    : "-"}
                </Row>
                <Row label="Network">{chain?.name ?? "Base Sepolia"}</Row>
                <Row label="From" copy={transfer?.from}>
                  <span className="font-mono">
                    {transfer ? shortAddress(transfer.from) : "-"}
                  </span>
                </Row>
                <Row label="To" copy={transfer?.to}>
                  <span className="font-mono">
                    {transfer ? shortAddress(transfer.to) : "-"}
                  </span>
                </Row>
                <Row label="Network fee">
                  {networkFee !== null ? `${formatEther(networkFee)} ETH` : "-"}
                </Row>
                <Row label="Nonce">{tx ? String(tx.nonce) : "-"}</Row>
                <Row label="Block">
                  {receipt ? receipt.blockNumber.toString() : "-"}
                </Row>
                <Row label="Tx hash" copy={hash}>
                  <span className="font-mono">{shortAddress(hash)}</span>
                </Row>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 print:hidden">
                <a
                  href={EXPLORER_TX_URL(hash)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-kicker hover:underline"
                >
                  View on block explorer
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-kicker hover:underline"
                >
                  <Printer size={14} aria-hidden="true" />
                  Print or save as PDF
                </button>
              </div>
              <p className="mt-4 hidden text-[11px] text-muted print:block">
                Full transaction hash: <span className="font-mono">{hash}</span>
                <br />
                Verify it on {EXPLORER_TX_URL(hash)}
              </p>
            </>
          )}
        </div>

        <form
          onSubmit={saveNote}
          className="mt-5 rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)] print:hidden"
        >
          <p className="text-[15px] font-semibold text-ink">
            What was this for?
          </p>
          <p className="mt-1 text-xs text-muted">
            Optional. For this demo the note is saved only in this browser on
            this device, so nobody else can see it yet, the sender included.
            You can clear it any time in Settings.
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

        <Link href={homeHref} className="mt-6 flex print:hidden">
          <Pill as="span" variant="dark" className="w-full">
            {homeLabel}
          </Pill>
        </Link>
      </div>
    </div>
  );
}
