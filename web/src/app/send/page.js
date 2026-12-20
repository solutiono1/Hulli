"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { useAccount, useWriteContract } from "wagmi";
import { isAddress, parseUnits } from "viem";
import { ERC20_ABI } from "@/lib/erc20";
import { USDC_ADDRESS, USDC_DECIMALS } from "@/lib/tokens";
import { Pill } from "@/components/landing/ui";

export default function Send() {
  const { ready, authenticated, login } = usePrivy();
  const { chain } = useAccount();
  const { writeContractAsync } = useWriteContract();
  const router = useRouter();

  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const usdcAddress = chain ? USDC_ADDRESS[chain.id] : undefined;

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
        <h1 className="font-serif text-3xl text-ink">Sign in to send USDC</h1>
        <Pill variant="dark" onClick={login}>
          Get started
        </Pill>
      </div>
    );
  }

  async function handleSend(e) {
    e.preventDefault();
    setError("");

    if (!isAddress(to)) {
      setError("That doesn't look like a wallet address.");
      return;
    }
    const value = Number(amount);
    if (!value || value <= 0) {
      setError("Enter an amount greater than 0.");
      return;
    }
    if (!usdcAddress) {
      setError("No USDC contract known for this network.");
      return;
    }

    setSending(true);
    try {
      const hash = await writeContractAsync({
        address: usdcAddress,
        abi: ERC20_ABI,
        functionName: "transfer",
        args: [to, parseUnits(amount, USDC_DECIMALS)],
      });
      router.push(`/receipt/${hash}`);
    } catch (err) {
      setError(err?.shortMessage || err?.message || "Transfer failed.");
      setSending(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center bg-background px-6 py-16">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-2xl text-ink">Send USDC</h1>
        <p className="mt-2 text-sm text-body">
          A real transfer on {chain?.name ?? "this network"}. You&apos;ll get
          a proof-of-delivery link once it confirms.
        </p>

        <form
          onSubmit={handleSend}
          className="mt-6 rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
        >
          <label className="block text-[13px] font-semibold text-ink">
            Recipient address
          </label>
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="0x..."
            className="mt-2 w-full rounded-xl border border-card-border bg-chrome px-4 py-3 font-mono text-[13px] text-ink outline-none focus:border-primary"
          />

          <label className="mt-5 block text-[13px] font-semibold text-ink">
            Amount (USDC)
          </label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="10.00"
            inputMode="decimal"
            className="mt-2 w-full rounded-xl border border-card-border bg-chrome px-4 py-3 text-[13px] text-ink outline-none focus:border-primary"
          />

          {error ? (
            <p className="mt-4 text-[13px] text-signal-red">{error}</p>
          ) : null}

          <Pill
            type="submit"
            variant="dark"
            disabled={sending}
            className="mt-6 w-full"
          >
            {sending ? "Sending..." : "Send"}
          </Pill>
        </form>
      </div>
    </div>
  );
}
