"use client";

import { useState } from "react";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";
import { useAccount } from "wagmi";
import { Pill } from "@/components/landing/ui";
import AppShell from "@/components/AppShell";
import { Card, SoonBadge } from "@/components/app/ui";
import { VAULT_ADDRESS } from "@/lib/vault";
import { USDC_ADDRESS } from "@/lib/tokens";

const SECTIONS = [
  { id: "account", title: "Account" },
  { id: "wallet", title: "Wallet" },
  { id: "network", title: "Network" },
  { id: "data", title: "Your data" },
];

function Row({ label, value, mono = false }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline py-3 last:border-0">
      <span className="text-[13px] text-muted">{label}</span>
      <span
        className={`text-[13px] text-ink ${mono ? "font-mono text-[12px]" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}

export default function SettingsPage() {
  const { ready, authenticated, login, logout, user } = usePrivy();
  const { address, chain } = useAccount();
  const [cleared, setCleared] = useState(false);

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
          Sign in to see your settings
        </h1>
        <Pill variant="dark" onClick={login}>
          Get started
        </Pill>
      </div>
    );
  }

  const email = user?.email?.address ?? user?.google?.email ?? null;
  const phone = user?.phone?.number ?? null;
  const usdc = chain ? USDC_ADDRESS[chain.id] : undefined;
  const vault = chain ? VAULT_ADDRESS[chain.id] : undefined;

  function clearLocalNotes() {
    const keys = Object.keys(localStorage).filter((k) =>
      k.startsWith("hulli-demo-purpose-"),
    );
    keys.forEach((k) => localStorage.removeItem(k));
    setCleared(true);
    setTimeout(() => setCleared(false), 2000);
  }

  return (
    <AppShell>
      <div>
        <h1 className="font-serif text-[28px] leading-tight text-ink">
          Settings
        </h1>
        <p className="mt-1 text-sm text-body">
          Preferences and account controls.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[180px_1fr]">
        <nav className="hidden lg:block">
          <div className="flex flex-col gap-1 border-l border-hairline">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="-ml-px border-l border-transparent px-4 py-1.5 text-[13px] text-body hover:border-kicker hover:text-ink"
              >
                {s.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex flex-col gap-6">
          <Card>
            <h2 id="account" className="scroll-mt-24 text-[17px] font-semibold text-ink">
              Account
            </h2>
            <p className="mt-1 text-sm text-body">
              Your sign-in is handled by Privy. Hulli never sees or stores a
              password.
            </p>
            <div className="mt-4">
              <Row label="Signed in as" value={email ?? phone ?? "Wallet only"} />
              <Row
                label="Sign-in method"
                value={email ? "Email" : phone ? "Phone" : "Social or wallet"}
              />
            </div>
            <button
              onClick={logout}
              className="mt-4 rounded-full border border-card-border px-5 py-2 text-[13px] font-semibold text-ink hover:bg-chrome"
            >
              Log out
            </button>
          </Card>

          <Card>
            <h2 id="wallet" className="scroll-mt-24 text-[17px] font-semibold text-ink">
              Wallet
            </h2>
            <p className="mt-1 text-sm text-body">
              Created for you on sign-in, held by Privy&apos;s embedded wallet.
              Hulli does not hold your keys or your funds.
            </p>
            <div className="mt-4">
              <Row label="Address" value={address ?? "Not ready yet"} mono />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span title="Coming soon">
                <Pill variant="light" disabled>
                  Export wallet
                </Pill>
              </span>
              <SoonBadge />
            </div>
          </Card>

          <Card>
            <h2 id="network" className="scroll-mt-24 text-[17px] font-semibold text-ink">
              Network
            </h2>
            <p className="mt-1 text-sm text-body">
              Hulli runs on Base. Everything here is testnet until the cash-out
              rail is approved.
            </p>
            <div className="mt-4">
              <Row label="Network" value={chain?.name ?? "Unknown"} />
              <Row label="Chain ID" value={chain?.id ?? "-"} />
              <Row label="USDC contract" value={usdc ?? "-"} mono />
              <Row label="Demo vault" value={vault ?? "Not deployed here"} mono />
            </div>
          </Card>

          <Card>
            <h2 id="data" className="scroll-mt-24 text-[17px] font-semibold text-ink">
              Your data
            </h2>
            <p className="mt-1 text-sm text-body">
              Hulli runs no backend database. The only thing stored on this
              device is the optional note you can attach to a receipt. Your
              transactions live on a public blockchain and cannot be deleted by
              anyone, including us.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={clearLocalNotes}
                className="rounded-full border border-card-border px-5 py-2 text-[13px] font-semibold text-ink hover:bg-chrome"
              >
                {cleared ? "Cleared" : "Clear notes saved on this device"}
              </button>
              <Link
                href="/privacy"
                className="text-[13px] font-semibold text-kicker hover:underline"
              >
                Privacy &amp; Cookie Policy
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
