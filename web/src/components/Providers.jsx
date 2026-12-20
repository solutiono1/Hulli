"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider } from "@privy-io/wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { base, baseSepolia } from "wagmi/chains";
import { config } from "@/lib/wagmi";

const queryClient = new QueryClient();

// Students sign in with email/phone/social and get a Base wallet created for
// them invisibly, no seed phrase, no wallet picker, no "connect wallet" step.
// That's the whole point of Hulli: web2-native people never have to know
// they're touching a blockchain. See internal/ARCHITECTURE.md.
export default function Providers({ children }) {
  return (
    <PrivyProvider
      appId={
        process.env.NEXT_PUBLIC_PRIVY_APP_ID || "REPLACE_WITH_PRIVY_APP_ID"
      }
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
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={config}>{children}</WagmiProvider>
      </QueryClientProvider>
    </PrivyProvider>
  );
}
