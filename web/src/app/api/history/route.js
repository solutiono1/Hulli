import { NextResponse } from "next/server";
import { getAddress, isAddress } from "viem";
import { baseSepolia } from "wagmi/chains";
import { USDC_ADDRESS } from "@/lib/tokens";

/* Transaction history needs an index of past transfers, which a plain RPC
   node can't give cheaply (it would mean scanning every block). Blockscout is
   Base Sepolia's public explorer and indexes every USDC Transfer event, so
   this route asks it for the signed-in wallet's USDC transfers and returns
   them as-is. It runs on the server so the browser never hits a CORS wall.
   Nothing here is stored or invented: an empty chain history is an empty
   list. */
const BLOCKSCOUT = "https://base-sepolia.blockscout.com/api/v2";
const MAX_PAGES = 4;

export async function GET(request) {
  const raw = request.nextUrl.searchParams.get("address") ?? "";
  if (!isAddress(raw)) {
    return NextResponse.json({ error: "Not a wallet address." }, { status: 400 });
  }
  const address = getAddress(raw);
  const usdc = USDC_ADDRESS[baseSepolia.id].toLowerCase();

  const items = [];
  let params = null;
  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      const url = new URL(`${BLOCKSCOUT}/addresses/${address}/token-transfers`);
      url.searchParams.set("type", "ERC-20");
      url.searchParams.set("token", USDC_ADDRESS[baseSepolia.id]);
      if (params) {
        for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
      }
      const res = await fetch(url, { cache: "no-store", headers: { accept: "application/json" } });
      if (!res.ok) throw new Error(`Explorer answered ${res.status}`);
      const data = await res.json();
      for (const t of data.items ?? []) {
        if (t.token?.address_hash?.toLowerCase() !== usdc) continue;
        items.push({
          hash: t.transaction_hash,
          logIndex: t.log_index,
          block: t.block_number,
          timestamp: t.timestamp,
          from: t.from?.hash,
          to: t.to?.hash,
          value: t.total?.value ?? "0",
          method: t.method ?? null,
        });
      }
      params = data.next_page_params;
      if (!params) break;
    }
  } catch (err) {
    return NextResponse.json(
      { error: `Couldn't reach the block explorer: ${err.message}` },
      { status: 502 },
    );
  }

  return NextResponse.json({ address, items, truncated: Boolean(params) });
}
