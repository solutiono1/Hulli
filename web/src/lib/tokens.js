import { base, baseSepolia } from "wagmi/chains";

/* Circle's own USDC contracts. Verified directly against each chain's RPC
   (eth_call to symbol() returns "USDC", eth_chainId matches) before use here,
   not copied from memory. See internal/BUILDPLAN.md, 2026-12-20 entry. */
export const USDC_ADDRESS = {
  [baseSepolia.id]: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
  [base.id]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
};

export const USDC_DECIMALS = 6;

export const TESTNET_FAUCET_URL = "https://faucet.circle.com";

// Verified live (loads a real address page, Cloudflare bot-check aside).
export const EXPLORER_TX_URL = (hash) => `https://sepolia.basescan.org/tx/${hash}`;
