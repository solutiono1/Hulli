"use client";

import { usePrivy } from "@privy-io/react-auth";
import { Pill } from "@/components/landing/ui";
import AppShell from "@/components/AppShell";

/* Every signed-in page needs the same three states, so they live here rather
   than being copied into each one. */
export default function PageGate({ title, subtitle, children }) {
  const { ready, authenticated, login } = usePrivy();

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
        <h1 className="font-serif text-3xl text-ink">Sign in to continue</h1>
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

  return (
    <AppShell>
      <div>
        <h1 className="font-serif text-[28px] leading-tight text-ink">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1 text-sm text-body">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </AppShell>
  );
}
