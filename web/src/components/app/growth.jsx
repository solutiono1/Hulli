"use client";

/* The demo vault reads and writes, shared by the dashboard's Growth card and
   the /growth page so both drive the same contract rather than drifting. */

import { useState } from "react";
import Link from "next/link";
import { useReadContract, useWriteContract } from "wagmi";
import { formatUnits, parseUnits } from "viem";
import { ERC20_ABI } from "@/lib/erc20";
import { USDC_DECIMALS } from "@/lib/tokens";
import { DEMO_ACCRUE_BPS, VAULT_ABI, VAULT_ADDRESS } from "@/lib/vault";
import { Pill } from "@/components/landing/ui";
import { Card } from "@/components/app/ui";

function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function useVault({ address, chain }) {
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

export function GrowthCard({ vault, usdcAddress }) {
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
