# Hulli — Architecture

Status: **chain and off-ramp are locked; application stack is not yet decided for this project** — don't assume it inherits Cachet's stack (Rust/near-sdk + SvelteKit) just because that was the prior hackathon's choice; Hulli is a different chain (Base/EVM) and a different problem. Confirm the stack explicitly before deep implementation starts. This file should be updated the moment stack decisions are made.

## Locked infrastructure

### Chain: Base
EVM-compatible L2. Chosen because Paycrest (the off-ramp) explicitly supports it as its recommended primary network, and it has the deepest USDC liquidity of the realistic options for the yield feature. See [DECISIONS.md](DECISIONS.md) for why Arc was rejected.

### Off-ramp: Paycrest (primary), Fonbnk (backup)
Non-custodial stablecoin→fiat payout protocols. We never hold user funds — every cash-out routes through their already-licensed rails. Paycrest's v2 Sender API handles order creation, rate lookup, and bank/institution lookup for the supported corridors (NGN, KES, UGX, TZS).

**Resolved 2026-12-15: Paycrest's cash-out flow is two steps, not one.** Confirmed directly from Paycrest's own docs (docs.paycrest.io/resources/supported-stablecoins, docs.paycrest.io/implementation-guides/smart-contract-interaction): its supported payout assets on Base are **plain USDT, USDC, and cNGN only** — no yield-bearing token (sDAI/sUSDS/USDY) appears anywhere in its supported-assets list. So the cash-out flow is:
1. **Redeem** the yield-bearing token back to plain USDC on Base (via the token's own ERC-4626-style `redeem`/`withdraw` call).
2. **Then** call Paycrest's Sender API with that plain USDC to off-ramp to NGN/KES/UGX/TZS.
This is a clean two-step flow, not a blocker — just don't design the UI as if cash-out is a single Paycrest call from the yield token directly.

### Yield: a yield-bearing stablecoin token — required feature
Candidates, in order of preference pending direct technical check:
1. **sUSDS** (Sky/MakerDAO's successor to sDAI) — likely the more future-proof pick given Sky's own migration away from sDAI.
2. **sDAI** (Sky/MakerDAO) — well-established, ERC-4626-style redeemable value.
3. **USDY** (Ondo) — non-US-persons only; fine for an Africa-first MVP, would need geofencing if ever expanding to US users.

Mechanism: the student's balance sits in the yield token; its redeemable value (via `convertToAssets` or equivalent) increases over time with no lending UI or matching engine we operate. **Never surface this as "interest" or an APY promise in the product copy** — surface it as the balance growing because of the asset held. See [DECISIONS.md](DECISIONS.md) for the regulatory reasoning.

Not in scope for MVP: active Aave/Morpho lending integration (a real roadmap item, not a demo-day feature).

### Wallet UX: Privy embedded wallets, required, not a connect-wallet flow
**Resolved 2026-12-19.** Students sign in with email/phone/Google via Privy (`@privy-io/react-auth` + `@privy-io/wagmi`); Privy creates a Base wallet for them invisibly on first login (`embeddedWallets.createOnLogin: "users-without-wallets"`). No seed phrase, no wallet picker, no "connect wallet" button in the student-facing flow.

This isn't a UI preference, it's load-bearing for the whole thesis: Hulli exists to bridge web2-native students into stablecoin rails without requiring them to already understand wallets. An earlier build mistakenly shipped RainbowKit's raw connect-wallet modal as the hero CTA, which silently assumed every visitor already owned a self-custody wallet. That was a stub left over from proving the Base chain connection worked, not a real onboarding decision, and it contradicted the product's core bridge thesis. RainbowKit has been fully removed (`npm uninstall @rainbow-me/rainbowkit`) in favor of Privy.

Open question for later, not blocking the MVP demo: whether the sender side (diaspora relative, business) should get a separate "connect existing wallet" option for people who already hold stablecoin, versus going through the same embedded-wallet email flow. Default for now: same Privy flow for both sides, since it works for either case and avoids maintaining two auth systems under time pressure.

## Not yet decided — resolve before/while building
- **Frontend framework.** No decision made for this project specifically.
- **Backend / API layer**, if any — depends on how much logic can live client-side vs. needs a server (e.g. for coordinating sender → Paycrest order → student notification).
- **Database/storage**, if any, for transaction history and proof-of-delivery records — needs to support the "legible, bank-safe-looking transaction history" requirement from [PRD.md](PRD.md).
- **Proof-of-delivery mechanism** — needs a concrete technical design: likely an on-chain or signed-attestation record the sender can check, with the student controlling what's disclosed (selective disclosure, not full visibility). Look at how Cachet and iwa implemented their disclosure/privacy logic before designing this from scratch — it's directly reusable prior art.
- **Hosting/deployment target** for the demo.

## Design principles that constrain the architecture
- **Non-custodial, always.** Never hold user funds ourselves — this is both a regulatory necessity (avoids VASP/money-transmitter licensing) and part of what makes the product bank-freeze-safe (the cash-out never looks like P2P crypto trading).
- **Selective disclosure, not full surveillance.** The sender-visibility feature must let the student control what's shared, not expose everything by default — research found "parental monitoring" framing tests poorly with students.
- **No mock data, no dead buttons presented as finished.** If a corridor/feature isn't actually wired up, it should visibly say "coming soon," not fake success.
