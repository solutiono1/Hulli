"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { formatUnits, parseUnits } from "viem";
import { ERC20_ABI } from "@/lib/erc20";
import { TESTNET_FAUCET_URL, USDC_ADDRESS, USDC_DECIMALS } from "@/lib/tokens";
import { DEMO_ACCRUE_BPS, VAULT_ABI, VAULT_ADDRESS } from "@/lib/vault";
import { Pill } from "@/components/landing/ui";
import AppShell from "@/components/AppShell";
import { Card, StatCard, SoonBadge } from "@/components/app/ui";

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

function useVault({ address, chain }) {
  const vaultAddress = chain ? VAULT_ADDRESS[chain.id] : undefined;
  const enabled = Boolean(address && vaultAddress);

  const { data: shares, refetch: refetchShares } = useReadContract({
    address: vaultAddress,
    abi: VAULT_ABI,
    functionName: "sharesOf",
    args: address ? [address] : undefined,
    query: { enabled, refetchInterval: 10_000 },
  });

  const { data: redeemable, refetch: refetchRedeemable } = useReadContract({
    address: vaultAddress,
    abi: VAULT_ABI,
    functionName: "convertToAssets",
    args: shares !== undefined ? [shares] : undefined,
    query: { enabled: enabled && shares !== undefined, refetchInterval: 10_000 },
  });

  const { data: reserveAvailable, refetch: refetchReserve } = useReadContract({
    address: vaultAddress,
    abi: VAULT_ABI,
    functionName: "reserveAvailable",
    query: { enabled, refetchInterval: 10_000 },
  });

  async function refetchAll() {
    await Promise.all([refetchShares(), refetchRedeemable(), refetchReserve()]);
  }

  return { vaultAddress, shares, redeemable, reserveAvailable, refetchAll };
}

function GrowthCard({ vault, usdcAddress }) {
  const { vaultAddress, shares, redeemable, reserveAvailable, refetchAll } =
    vault;
  const { writeContractAsync } = useWriteContract();
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");

  async function handleDeposit(e) {
    e.preventDefault();
    const value = Number(amount);
    if (!value || value <= 0 || !vaultAddress) return;
    const units = parseUnits(amount, USDC_DECIMALS);
    setBusy("deposit");
    setNote("");
    try {
      await writeContractAsync({
        address: usdcAddress,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [vaultAddress, units],
      });
      await writeContractAsync({
        address: vaultAddress,
        abi: VAULT_ABI,
        functionName: "deposit",
        args: [units],
      });
      setAmount("");
      setNote("Deposited.");
      await refetchAll();
    } catch (err) {
      setNote(err?.shortMessage || err?.message || "Deposit failed.");
    } finally {
      setBusy("");
    }
  }

  async function handleRedeem() {
    if (!shares || shares === 0n || !vaultAddress) return;
    setBusy("redeem");
    setNote("");
    try {
      await writeContractAsync({
        address: vaultAddress,
        abi: VAULT_ABI,
        functionName: "redeem",
        args: [shares],
      });
      setNote("Redeemed to USDC.");
      await refetchAll();
    } catch (err) {
      setNote(err?.shortMessage || err?.message || "Redeem failed.");
    } finally {
      setBusy("");
    }
  }

  async function handleAccrue() {
    if (!vaultAddress) return;
    setBusy("accrue");
    setNote("");
    try {
      await writeContractAsync({
        address: vaultAddress,
        abi: VAULT_ABI,
        functionName: "demoAccrue",
        args: [DEMO_ACCRUE_BPS],
      });
      setNote("Simulated a day of growth.");
      await refetchAll();
    } catch (err) {
      setNote(err?.shortMessage || err?.message || "Couldn't accrue growth.");
    } finally {
      setBusy("");
    }
  }

  if (!vaultAddress) {
    return (
      <Card className="opacity-70">
        <p className="text-[15px] font-semibold text-ink">
          Growth on this balance
        </p>
        <p className="mt-2 text-sm text-body">
          No demo vault deployed on this network yet.
        </p>
      </Card>
    );
  }

  const hasReserve = Boolean(reserveAvailable && reserveAvailable > 0n);

  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold text-ink">
          Growth on this balance
        </p>
        <span className="rounded-full bg-chrome px-3 py-1 text-[11px] font-semibold text-muted">
          testnet demo
        </span>
      </div>
      <p className="mt-2 text-sm text-body">
        A real contract on Base Sepolia, not a real yield source. The real
        thing (sUSDS or sDAI) only exists on Base mainnet. This exists so the
        demo can show a balance that grows without faking a number.
      </p>

      <p className="mt-5 text-[32px] font-semibold leading-none text-ink">
        {redeemable !== undefined
          ? formatUnits(redeemable, USDC_DECIMALS)
          : "0.00"}
        <span className="ml-2 text-[16px] font-medium text-muted">
          USDC in the vault
        </span>
      </p>

      <form onSubmit={handleDeposit} className="mt-5 flex gap-2">
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount to deposit"
          inputMode="decimal"
          className="w-full rounded-xl border border-card-border bg-chrome px-4 py-3 text-[13px] text-ink outline-none focus:border-primary"
        />
        <Pill type="submit" variant="dark" disabled={busy === "deposit"}>
          {busy === "deposit" ? "..." : "Deposit"}
        </Pill>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        <Pill
          variant="light"
          onClick={handleRedeem}
          disabled={busy === "redeem" || !shares}
        >
          {busy === "redeem" ? "..." : "Redeem all"}
        </Pill>
        <Pill
          variant="light"
          onClick={handleAccrue}
          disabled={busy === "accrue" || !hasReserve}
        >
          {busy === "accrue" ? "..." : "Simulate a day's growth"}
        </Pill>
      </div>

      {!hasReserve ? (
        <p className="mt-3 text-xs text-muted">
          Growth is paused: the demo reserve is empty. Send a little USDC to
          the vault address ({shortAddress(vaultAddress)}) via{" "}
          <Link href="/send" className="underline">
            Send
          </Link>{" "}
          to back it.
        </p>
      ) : null}

      {note ? <p className="mt-3 text-xs text-body">{note}</p> : null}
    </Card>
  );
}

function BalanceOverTime() {
  return (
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
        <SoonBadge />
      </div>
      <div className="mt-5 flex flex-1 items-center justify-center rounded-xl border border-dashed border-card-border bg-chrome/60 px-6 py-10 text-center">
        <p className="max-w-[260px] text-xs text-muted">
          No history to chart yet. Hulli does not store your balance, so this
          fills in once there is on-chain history to read.
        </p>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { ready, authenticated, login } = usePrivy();
  const { address, chain, isConnected } = useAccount();
  const usdcAddress = chain ? USDC_ADDRESS[chain.id] : undefined;
  const vault = useVault({ address, chain });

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
  const inVault =
    vault.redeemable !== undefined
      ? formatUnits(vault.redeemable, USDC_DECIMALS)
      : undefined;

  return (
    <AppShell>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] leading-tight text-ink">
            Your money
          </h1>
          <p className="mt-1 text-sm text-body">
            Everything you hold, read live from {chain?.name ?? "the chain"}.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span title="Coming soon">
            <Pill variant="light" disabled>
              New cash-out
            </Pill>
          </span>
          <Link href="/send">
            <Pill variant="dark">Send</Pill>
          </Link>
        </div>
      </div>

      {!isConnected ? (
        <Card className="mt-6">
          <p className="text-sm text-muted">
            Setting up your wallet, one moment...
          </p>
        </Card>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <StatCard
                label="Balance"
                value={
                  balanceLoading && balance === undefined
                    ? "..."
                    : (balance ?? "0.00")
                }
                unit="USDC"
                note="Live from the chain"
              />
              <StatCard
                label="In growth"
                value={inVault ?? "0.00"}
                unit="USDC"
                note="Testnet demo vault"
              />
              <StatCard
                label="Cashed out"
                value="-"
                note="Needs Paycrest approval"
                soon
              />
              <StatCard
                label="Corridors"
                value="4"
                unit="confirmed"
                note="NGN KES UGX TZS"
              />
            </div>

            <BalanceOverTime />
          </div>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <Card>
              <p className="text-[15px] font-semibold text-ink">Your wallet</p>
              <p className="mt-1 text-sm text-body">
                Created for you on sign-in. No seed phrase to keep, no wallet
                to connect.
              </p>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-chrome px-4 py-3">
                <span className="font-mono text-[13px] text-body">
                  {address ? shortAddress(address) : ""}
                </span>
                {address ? <CopyButton value={address} /> : null}
              </div>
              <p className="mt-4 text-sm text-body">
                This is testnet. Get free testnet USDC from Circle&apos;s own
                faucet, picking Base Sepolia as the network.
              </p>
              <a
                href={TESTNET_FAUCET_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex"
              >
                <Pill variant="dark">Open Circle&apos;s faucet</Pill>
              </a>
            </Card>

            <GrowthCard vault={vault} usdcAddress={usdcAddress} />
          </div>
        </>
      )}
    </AppShell>
  );
}
