"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";
import { useAccount, useReadContract } from "wagmi";
import { formatUnits } from "viem";
import { ERC20_ABI } from "@/lib/erc20";
import { TESTNET_FAUCET_URL, USDC_ADDRESS, USDC_DECIMALS } from "@/lib/tokens";
import { Pill } from "@/components/landing/ui";

function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="text-[12px] font-semibold text-kicker hover:underline"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function Dashboard() {
  const { ready, authenticated, login, logout } = usePrivy();
  const { address, chain, isConnected } = useAccount();
  const usdcAddress = chain ? USDC_ADDRESS[chain.id] : undefined;

  const {
    data: rawBalance,
    isLoading: balanceLoading,
    refetch,
  } = useReadContract({
    address: usdcAddress,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: Boolean(address && usdcAddress),
      refetchInterval: 10_000,
    },
  });

  useEffect(() => {
    if (!document.hidden) refetch?.();
  }, [refetch]);

  if (!ready) {
    return (
      <div className="flex flex-1 items-center justify-center bg-background">
        <p className="text-sm text-muted">Loading your account...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-background px-6 text-center">
        <h1 className="font-serif text-3xl text-ink">
          Sign in to see your balance
        </h1>
        <p className="max-w-sm text-sm text-body">
          No wallet to connect. Sign in with your email and a Base wallet is
          created for you automatically.
        </p>
        <Pill variant="dark" onClick={login}>
          Get started
        </Pill>
      </div>
    );
  }

  const balance =
    rawBalance !== undefined
      ? formatUnits(rawBalance, USDC_DECIMALS)
      : undefined;

  return (
    <div className="flex flex-1 flex-col items-center bg-background px-6 py-16">
      <div className="w-full max-w-xl">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl text-ink">Your balance</h1>
          <button
            onClick={logout}
            className="text-[13px] text-muted hover:text-ink"
          >
            Sign out
          </button>
        </div>

        <div className="mt-6 rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
          {!isConnected ? (
            <p className="text-sm text-muted">
              Setting up your wallet, one moment...
            </p>
          ) : (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-kicker">
                {chain?.name ?? "Unknown network"}
              </p>
              <p className="mt-4 text-[48px] font-semibold leading-none text-ink">
                {balanceLoading && balance === undefined
                  ? "..."
                  : (balance ?? "0.00")}
                <span className="ml-2 text-[20px] font-medium text-muted">
                  USDC
                </span>
              </p>
              <p className="mt-2 text-xs text-muted">
                Read live from Base Sepolia. Not a cached or stored number.
              </p>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-chrome px-4 py-3">
                <span className="font-mono text-[13px] text-body">
                  {address ? shortAddress(address) : ""}
                </span>
                {address ? <CopyButton value={address} /> : null}
              </div>

              <Link href="/send" className="mt-4 inline-flex">
                <Pill variant="dark">Send &amp; get proof of delivery</Pill>
              </Link>
            </>
          )}
        </div>

        <div className="mt-5 rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
          <p className="text-[15px] font-semibold text-ink">
            Fund this wallet
          </p>
          <p className="mt-1 text-sm text-body">
            This is testnet. Get free testnet USDC from Circle&apos;s own
            faucet and send it to the address above, picking Base Sepolia as
            the network.
          </p>
          <a
            href={TESTNET_FAUCET_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex"
          >
            <Pill variant="dark">Open Circle&apos;s faucet</Pill>
          </a>
        </div>

        <div className="mt-5 rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)] opacity-70">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-semibold text-ink">
              Growth on this balance
            </p>
            <span className="rounded-full bg-chrome px-3 py-1 text-[11px] font-semibold text-muted">
              not yet built
            </span>
          </div>
          <p className="mt-2 text-sm text-body">
            Converting this into a yield-bearing stablecoin is still being
            decided. Real yield tokens live on Base mainnet, not testnet, so
            this is a real open question, not a hidden feature.
          </p>
        </div>
      </div>
    </div>
  );
}
