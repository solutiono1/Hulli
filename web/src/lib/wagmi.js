import { createConfig } from "@privy-io/wagmi";
import { http } from "wagmi";
import { base, baseSepolia } from "wagmi/chains";

// Base Sepolia (testnet) is listed first on purpose: it's the safe default
// for development so no real funds are at risk while building. Switch the
// default/active chain to `base` (mainnet) deliberately before the final
// demo, not by accident.
export const config = createConfig({
  chains: [baseSepolia, base],
  transports: {
    [baseSepolia.id]: http(),
    [base.id]: http(),
  },
});
