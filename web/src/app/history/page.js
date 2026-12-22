"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";
import { formatUnits } from "viem";
import { ArrowDownLeft, ArrowUpRight, Repeat, ChevronRight, X } from "lucide-react";
import PageGate from "@/components/app/PageGate";
import { Card } from "@/components/app/ui";
import { USDC_DECIMALS } from "@/lib/tokens";
import { describeTransfer, shortAddress } from "@/lib/history";

const ICONS = { in: ArrowDownLeft, out: ArrowUpRight, self: Repeat };

function formatTime(iso) {
  if (!iso) return "Confirming...";
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function useHistory(address) {
  const [state, setState] = useState({ status: "idle", items: [], error: "" });

  useEffect(() => {
    if (!address) return;
    let cancelled = false;
    async function load() {
      setState((s) => ({ ...s, status: "loading", error: "" }));
      try {
        const res = await fetch(`/api/history?address=${address}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Couldn't load history.");
        if (!cancelled) {
          setState({
            status: "ready",
            items: data.items,
            truncated: data.truncated,
            error: "",
          });
        }
      } catch (err) {
        if (!cancelled) setState({ status: "error", items: [], error: err.message });
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [address]);

  return state;
}

export default function HistoryPage() {
  return (
    <PageGate
      title="Transactions"
      subtitle="Every USDC payment in and out of your wallet, read from the chain. Tap one for its receipt."
    >
      <Suspense
        fallback={
          <Card className="mt-6">
            <p className="text-sm text-muted">Loading your transactions...</p>
          </Card>
        }
      >
        <HistoryList />
      </Suspense>
    </PageGate>
  );
}

/* Matches the header's global search (AppShell's SearchBar), which sends
   whoever's typing here via a ?q= param rather than a separate index, since
   this is the only page with real data to search. Checks against the same
   label/counterparty text the list itself renders, plus the raw amount, so
   a match always explains itself when you look at the row it found. */
function matchesQuery(t, d, amount, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    d.label.toLowerCase().includes(q) ||
    d.counterparty?.toLowerCase().includes(q) ||
    shortAddress(d.counterparty).toLowerCase().includes(q) ||
    amount.includes(q)
  );
}

function HistoryList() {
  const { address } = useAccount();
  const { status, items, truncated, error } = useHistory(address);
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  if (!address || status === "idle" || status === "loading") {
    return (
      <Card className="mt-6">
        <p className="text-sm text-muted">Loading your transactions...</p>
      </Card>
    );
  }

  if (status === "error") {
    return (
      <Card className="mt-6">
        <p className="text-sm text-signal-red">{error}</p>
        <p className="mt-2 text-sm text-body">
          Your money is fine. Only the list couldn&apos;t load. You can still open
          any receipt from{" "}
          <Link href="/proof" className="underline">
            Proof of delivery
          </Link>{" "}
          with its transaction hash.
        </p>
      </Card>
    );
  }

  if (items.length === 0) {
    return (
      <Card className="mt-6">
        <p className="text-[15px] font-semibold text-ink">No transactions yet</p>
        <p className="mt-1 text-sm text-body">
          When USDC arrives in your wallet or you send some, it shows up here.
        </p>
      </Card>
    );
  }

  const annotated = items.map((t) => ({
    t,
    d: describeTransfer(t, address),
    amount: formatUnits(BigInt(t.value), USDC_DECIMALS),
  }));
  const filtered = query
    ? annotated.filter(({ t, d, amount }) => matchesQuery(t, d, amount, query))
    : annotated;

  return (
    <>
      {query ? (
        <div className="mt-6 flex items-center justify-between rounded-xl bg-chrome px-4 py-2.5 text-[13px] text-body">
          <span>
            {filtered.length === 0
              ? `No transactions match "${query}"`
              : `${filtered.length} transaction${filtered.length === 1 ? "" : "s"} matching "${query}"`}
          </span>
          <button
            onClick={() => router.replace("/history", { scroll: false })}
            className="flex items-center gap-1 font-semibold text-kicker hover:underline"
          >
            <X size={14} strokeWidth={2} aria-hidden="true" />
            Clear
          </button>
        </div>
      ) : null}
      {filtered.length === 0 ? null : (
        <Card className={`${query ? "mt-3" : "mt-6"} p-0`}>
          <ul className="divide-y divide-hairline">
            {filtered.map(({ t, d }) => {
              const Icon = ICONS[d.kind];
              return (
                <li key={`${t.hash}-${t.logIndex}`}>
                  <Link
                    href={`/receipt/${t.hash}`}
                    className="flex items-center gap-4 px-7 py-4 hover:bg-chrome/60"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        d.kind === "in" ? "bg-signal-green-bg text-signal-green" : "bg-chrome text-ink"
                      }`}
                    >
                      <Icon size={18} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-ink">
                        {d.label}
                      </span>
                      <span className="block truncate text-[12px] text-muted">
                        {d.kind === "in" ? "From" : "To"}{" "}
                        <span className="font-mono">{shortAddress(d.counterparty)}</span>
                        {" · "}
                        {formatTime(t.timestamp)}
                      </span>
                    </span>
                    <span
                      className={`text-[15px] font-semibold ${
                        d.kind === "in" ? "text-signal-green" : "text-ink"
                      }`}
                    >
                      {d.sign}
                      {formatUnits(BigInt(t.value), USDC_DECIMALS)} USDC
                    </span>
                    <ChevronRight size={16} className="text-muted" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          {truncated ? (
            <p className="border-t border-hairline px-7 py-4 text-xs text-muted">
              Showing your most recent transactions. Older ones are on the block
              explorer.
            </p>
          ) : null}
        </Card>
      )}
    </>
  );
}
