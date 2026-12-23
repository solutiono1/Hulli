<p align="center">
  <img src="docs/screenshots/landing-hero.jpg" width="880" alt="Hulli landing page: the tagline Turn stablecoin into spendable money, above a live screenshot of the dashboard" />
</p>

<h1 align="center">Hulli</h1>

<p align="center"><b>A stablecoin-in, local-currency-out rail for students, without the bank-freeze that P2P crypto trading causes.</b></p>

<p align="center">
  <a href="https://hulli-phi.vercel.app">Live demo</a> ·
  <a href="https://github.com/solutiono1/Hulli">Source</a> ·
  <a href="https://zura.com.ng/hackathon/beta-edition">Zura Hack: Beta Edition</a>
</p>

<p align="center"><sub>Fintech & Payments track, Base Sepolia testnet, NGN · KES · UGX · TZS</sub></p>

---

## The problem

Students already use stablecoins. Parents and diaspora relatives send USDT/USDC for tuition, freelancers get paid in USDC, scholarship bodies want faster payouts than their current rails give them. Adoption isn't the gap, the last mile is:

- Selling stablecoin peer-to-peer for naira (or shillings, or cedis) routinely **gets the recipient's bank account frozen**. This is the single most repeated complaint found in research, and it's not rare.
- Virtual dollar cards get suspended or degraded without warning.
- Fintech KYC holds funds for weeks with no explanation.
- Institutional disbursement (NELFUND, scholarship bodies) is late and opaque, and the student waiting has no visibility at all.
- Worst part: **whoever sent the money has no idea any of this happened.** No receipt, no confirmation it arrived, no proof it reached who it was for.

## How Hulli works

1. **Sign in, get a wallet.** Privy creates an embedded Base wallet on first sign-in: email, SMS, or Google. No seed phrase, no wallet picker, no extension to install.
2. **Receive stablecoin.** USDC lands on Base. Hulli never custodies it, it reads your balance live from the chain, it doesn't store it anywhere.
3. **It grows while it sits.** Idle balance routes into a yield-bearing position (sUSDS/sDAI on mainnet) so it grows because of the asset held, not because Hulli is paying interest. That distinction is the line between a stablecoin product and an unregistered security, and it's treated as a hard constraint, not marketing copy.
4. **Cash out through a licensed rail, not a P2P trade.** Redeeming hands the USDC to [Paycrest](https://paycrest.io), who already hold the licenses to pay out local currency. Because the payout comes from a licensed provider instead of a person on a P2P app, it doesn't look like crypto trading to a bank's fraud system, which is what actually causes the freezes today.
5. **Sender-side proof of delivery.** Whoever sent the money gets confirmation it arrived. Selective disclosure, not full spend surveillance, nobody wants their stablecoin balance broadcast to their parents.

Here's the actual signed-in dashboard, not a mockup. Balances read live from the chain, so a fresh testnet account genuinely shows zero until it's funded:

<p align="center">
  <img src="docs/screenshots/dashboard.jpg" width="880" alt="Hulli dashboard, signed in, showing a 0 USDC balance read live from Base Sepolia" />
</p>

## Proof, not promises

Every Send opens a receipt read straight from the chain, not from a database Hulli controls. The one below is real: 1 USDC moved from one testnet wallet to Hulli's demo vault, and the page reads that exact transaction back off Base Sepolia, down to the real block number, nonce, and network fee.

<p align="center">
  <img src="docs/screenshots/proof-of-delivery.jpg" width="880" alt="Proof-of-delivery receipt for a real Base Sepolia transaction, showing amount, time, from and to addresses, block number, and a link to view it on a block explorer" />
</p>

Anyone can take that transaction hash to [Blockscout](https://base-sepolia.blockscout.com) and verify it independently. Nothing on this page is something Hulli could fake even if it wanted to, and the page itself needs no sign-in to view, since the sender checking it may not even have a Hulli account.

## What's real right now

This is a hackathon build on Base Sepolia testnet. Being direct about what's actually wired up versus what's UI-only:

| Area | Status |
| --- | --- |
| Embedded wallet (Privy) | Live. Email/SMS sign-in create a real Base wallet. |
| Balance, corridors, wallet address | Live, read directly from the chain, nothing is hardcoded. |
| Growth / yield | Live on testnet, but it's a demo contract (`HulliDemoVault.sol`), not real yield. Deposit, redeem, and a `demoAccrue` function that only raises the exchange rate up to USDC it's actually holding, it can't show a number it can't pay out. The real thing (sUSDS/sDAI) only exists on mainnet. |
| Cash out (Paycrest) | Not live. Paycrest only issues production API access after business verification, which has no sandbox to build against in the meantime. The screen says exactly this instead of faking a payout that didn't happen. |
| Proof of delivery | Live for the on-chain leg: every Send opens a receipt read back from the chain (sender, recipient, amount, block, time) with a block-explorer link anyone can check. The optional "what was this for" note is stored on the device only for now, and there is no bank-payout event to attach yet because cash-out is not live. |
| Send | Live, real on-chain USDC transfer on Base Sepolia. |

Nothing in the product shows a number it can't back up. Where a feature isn't live, the screen says so plainly instead of a dead button or a faked state.

## Why this and not a P2P exchange

| | Busha / P2P exchanges | Virtual dollar cards | Hulli |
| --- | --- | --- | --- |
| Bank-freeze risk | High, looks like crypto trading to a bank | N/A | Low, payout comes from a licensed rail |
| Sender gets proof of delivery | No | No | Yes |
| Custodies your funds | Often | Yes | No, non-custodial. Paycrest never touches Hulli's balance sheet |
| Idle balance grows | No | No | Yes, required by design, never called "interest" |

## Corridors

NGN, KES, UGX, TZS, all four confirmed live on Paycrest's own active-corridor list. Ghana is explicitly not promised; it needs a different rail that isn't confirmed yet.

<p align="center">
  <img src="docs/screenshots/cash-out.jpg" width="880" alt="Cash-out page, honestly marked Not live yet because Paycrest business verification is pending, showing the four confirmed corridors" />
</p>

## Try it in two minutes

```bash
git clone https://github.com/solutiono1/Hulli.git
cd Hulli/web
npm install
cp .env.local.example .env.local   # add a free Privy app ID from dashboard.privy.io
npm run dev
```

Open `localhost:3000`, sign in with email, and Base Sepolia testnet USDC from [Circle's own faucet](https://faucet.circle.com) will show up live on the dashboard. No backend, no database, everything reads from the chain or from Privy's own session.

## Stack

- **Frontend**: Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4.
- **Wallets**: Privy embedded wallets + wagmi/viem.
- **Chain**: Base (Sepolia for this build; mainnet is the real target).
- **Demo vault**: `contracts/HulliDemoVault.sol`, deployed to Base Sepolia at `0x5324FDb5bD154BA2DAA0fD0B1a3b99Fe01574489`. Solidity, compiled with solc-js and deployed with viem directly, see [`contracts/README.md`](contracts/README.md) for why it avoids Hardhat's native binary.
- **Off-ramp (not yet live)**: Paycrest, with Fonbnk as a backup rail.

## What's not there yet

- Real yield (sUSDS/sDAI): the testnet vault proves the mechanism, not the real asset.
- Paycrest cash-out, pending their business verification.
- Proof of delivery for the bank-payout leg, which needs live cash-out first. The on-chain leg already works.
- Anything beyond NGN/KES/UGX/TZS.

## Credits

Built solo for Zura Hack: Beta Edition, with [Claude Code](https://claude.com/claude-code) as a coding assistant throughout. Everything else is open-source or public API: Next.js, React, Tailwind CSS, Privy, wagmi, viem, Base, and Paycrest.

## Repo layout

```
web/         Next.js app, everything a user touches
contracts/   HulliDemoVault.sol and its deploy scripts
internal/    Build notes, research, decisions, written for whoever picks this up next
```

## License

MIT.
