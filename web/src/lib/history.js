import { VAULT_ADDRESS } from "@/lib/vault";
import { baseSepolia } from "wagmi/chains";

const VAULT = VAULT_ADDRESS[baseSepolia.id]?.toLowerCase();

/* Turns one USDC transfer into how it reads from the signed-in wallet's side.
   Vault transfers are labelled as growth moves, not as payments to a stranger. */
export function describeTransfer(t, me) {
  const mine = me.toLowerCase();
  const from = t.from?.toLowerCase();
  const to = t.to?.toLowerCase();
  if (from === mine && to === mine) {
    return { kind: "self", label: "Sent to yourself", sign: "", counterparty: t.to };
  }
  if (from === mine) {
    if (to === VAULT) {
      return t.method === "deposit"
        ? { kind: "out", label: "Moved into growth", sign: "-", counterparty: t.to }
        : { kind: "out", label: "Sent to the growth reserve", sign: "-", counterparty: t.to };
    }
    return { kind: "out", label: "Sent", sign: "-", counterparty: t.to };
  }
  if (from === VAULT) {
    return { kind: "in", label: "Redeemed from growth", sign: "+", counterparty: t.from };
  }
  return { kind: "in", label: "Received", sign: "+", counterparty: t.from };
}

export function shortAddress(address) {
  return address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "";
}
