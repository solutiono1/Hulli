"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider } from "@privy-io/wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { base, baseSepolia } from "wagmi/chains";
import { config } from "@/lib/wagmi";
import PrivyErrorBoundary from "@/components/PrivyErrorBoundary";

const queryClient = new QueryClient();

const PRIVY_APP_ID = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
const PRIVY_PLACEHOLDER = "REPLACE_WITH_PRIVY_APP_ID";

// A dummy app ID, same shape Privy's own IDs take (a cuid2), so the SDK's
// format check accepts it and mounts normally. It is never used to talk to
// Privy's servers for anything real — login attempts against it just fail
// cleanly in the UI — it exists purely so every page that calls a Privy hook
// (useWallets, usePrivy, etc.) always has a provider to read from.
const PRIVY_DUMMY_ID = "clxxxxxxxxxxxxxxxxxxxxxxx";

// A missing or placeholder app ID means Privy was never actually configured
// for this deployment (e.g. the environment variable wasn't saved before the
// build ran). Previously that string went straight to PrivyProvider, which
// rejects it and throws synchronously, taking the ENTIRE site down at build
// time over one misconfigured variable (it crashed prerendering the
// auto-generated /_not-found page, failing the whole deploy). Falling back to
// a well-formed dummy ID instead keeps every page working; sign-in itself
// will visibly fail rather than being faked as working.
const isPrivyConfigured = Boolean(PRIVY_APP_ID) && PRIVY_APP_ID !== PRIVY_PLACEHOLDER;

if (!isPrivyConfigured && typeof window !== "undefined") {
  console.error(
    "NEXT_PUBLIC_PRIVY_APP_ID is missing or still the placeholder value. Sign-in is disabled until a real Privy app ID is set."
  );
}

const rest = ({ children }) => (
  <QueryClientProvider client={queryClient}>
    <WagmiProvider config={config}>{children}</WagmiProvider>
  </QueryClientProvider>
);

// Students sign in with email/phone/social and get a Base wallet created for
// them invisibly, no seed phrase, no wallet picker, no "connect wallet" step.
// That's the whole point of Hulli: web2-native people never have to know
// they're touching a blockchain. See internal/ARCHITECTURE.md.
export default function Providers({ children }) {
  return (
    <PrivyErrorBoundary fallback={rest({ children })}>
      <PrivyProvider
        appId={isPrivyConfigured ? PRIVY_APP_ID : PRIVY_DUMMY_ID}
        config={{
          loginMethods: ["email", "sms", "google"],
          embeddedWallets: {
            ethereum: {
              createOnLogin: "users-without-wallets",
            },
          },
          defaultChain: baseSepolia,
          supportedChains: [baseSepolia, base],
          appearance: {
            theme: "light",
            accentColor: "#F5A94E",
          },
        }}
      >
        {rest({ children })}
      </PrivyProvider>
    </PrivyErrorBoundary>
  );
}
