import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { base, baseSepolia } from "wagmi/chains";

// Base Sepolia (testnet) is listed first on purpose: it's the safe default
// for development so no real funds are at risk while building. Switch the
// default/active chain to `base` (mainnet) deliberately before the final
// demo, not by accident.
export const config = getDefaultConfig({
  appName: "Hulli",
  projectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ||
    "REPLACE_WITH_WALLETCONNECT_PROJECT_ID",
  chains: [baseSepolia, base],
  ssr: true,
});
