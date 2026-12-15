# Hulli — Research evidence base

Condensed findings from the research done 2026-12-14/15, across roughly ten parallel research passes. This is the evidence backing [PRD.md](PRD.md) and [DECISIONS.md](DECISIONS.md) — read those for what was *decided*; read this for *why*.

**Caveat that applies to all of it:** search access to raw Reddit/X threads was consistently weak throughout — most results lean on news coverage, academic papers, review sites, and vendor research quoting or paraphrasing social complaints rather than the original threads. Treat specific numbers (fees, user counts, funding figures) as directionally useful, not independently audited.

## The core problem (strongest signal)
- **Bank account freezes after P2P stablecoin cash-out** — the single strongest, most-repeated, most emotionally charged complaint found across all research. Pattern: sell USDT P2P → naira lands in bank account → account frozen/flagged days-to-weeks later, sometimes over nothing more than a remark containing "USDT" or a login from a different IP. One Lagos student-freelancer case: a 10-day hold blamed on a bank "system upgrade."
- **Stablecoins are already the de facto rail for tuition/support money, but it dead-ends in naira.** Nigerians already use USDT P2P specifically for tuition and family support because it beats both bank FX limits and remittance fees — but the recipient still has to sell P2P for NGN, with no receipt trail and zero visibility for the sender. This is the actual gap: stablecoin *in*, no clean stablecoin-aware *out* to local spend.
- **Institutional disbursement is chronically broken, not a one-off.** Nigeria's NELFUND (federal student loan fund) upkeep-allowance delays are a live, escalating, months-long crisis (NANS threatened to occupy its HQ; allowances unpaid since ~April 2026 as of this research). International scholars elsewhere reported stipends arriving months late, forcing borrowing for food/rent.
- **Virtual dollar cards fail repeatedly.** Chipper Cash, Carbon, Rise, Payday have all suspended or degraded service since 2022–24 due to chargeback fraud (the Union54 collapse) and FX volatility; non-refundable fail fees and up to 7-day holds on declines are documented.
- **Fintech KYC holds funds for weeks.** Payoneer-style accounts reportedly held $6,550 for 2 months "without explanation" in one documented case.
- **Cross-border tuition/remittance fee bleed is real but vendor-sourced** — Wise's own research claims US international students overpay ~$437M/year on transfers; treat the specific number as directional, not audited, since it's self-interested vendor data.

## Weaker or unconfirmed signals (don't build on these alone)
- **No-credit-history / proof-of-income gap** — structurally real (matches the thinking behind the user's Cachet project) but thin on direct student-voiced complaints; mostly inferred from lender policy pages, not felt frustration.
- **Parental control vs. financial independence tension** — weak signal. Despite multiple search attempts, no direct student venting was found; what exists is mostly parent-side marketing copy (Greenlight-style) framing monitoring as a positive, plus Nigeria building *more* official parent-visibility infrastructure (a NELFUND parent portal), not less. **Do not build a "financial independence from parents" pitch on this — the evidence doesn't support it.**
- **Non-working-student remittance/budgeting pain** — real (see institutional disbursement above) but less emotionally sharp than the working-student bank-freeze pattern.

## Competitor teardown
| Product | What it does | Gap / complaint found |
|---|---|---|
| **Busha** | Nigerian SEC-provisionally-licensed exchange + card | Slow/blocked withdrawals (23-hour hold case), KYC-gated cash-out (₦500K stuck pending upgrade), a reported ₦900K+ loss to "hidden rates" with no support response, custodial risk. No student focus. |
| **Talise.io** | Gasless USD-pegged stablecoin wallet on Sui; "Cheques" (claimable payment links) and "Streams" (continuous payments) | General consumer/cross-border framing, no sender-side visibility, small self-reported traction (~$28.5K volume, ~4K txns). No student focus. |
| **Paystack** | Dominant Nigerian payments brand; has a discounted "Paystack for Schools" tier | Trustpilot score notably poor (1.5/5) with held-payout complaints; the schools product is B2B2institution fee collection, not a tool for the student as an individual — doesn't touch the stablecoin bridging problem at all. |
| **Jeroid** | Real Lagos crypto/gift-card/bill-payment OTC exchange, $1B+ cumulative volume claimed, 500K+ users claimed | General crypto/gift-card exchange, not stablecoin-specific, no student angle. Possibly not what the user originally meant by the name — flagged. |
| **comparta.xyz** | Unknown | **Never found anywhere** in search — unlaunched, private, misspelled, or unindexed. Treat any assumption about it as unverified, not fact. |
| **usepagor.xyz / useiwa.xyz** | Private stablecoin payments/payroll; private savings circles | **Confirmed by the user to be his own earlier projects**, not competitors — reusable prior art. |
| Social-hustle payment-link products (Catlog, Vendy, WigWag by Stitch, iKhokha, Tendo, Paystack's Pay for Me) | Shareable payment links for social-media sellers | Already commoditized; none student-specific or stablecoin-aware. The mechanic itself isn't a wedge; a stablecoin/cross-border layer on top could be, later. |

## Infra / off-ramp feasibility
- **Paycrest** — non-custodial stablecoin→fiat payout protocol. Public v2 Sender API, rate lookup, bank-institution lookup. Own "Active Corridors" docs page confirms **NGN, KES, UGX, TZS** are currently live with bank + mobile-money channels. Supported settlement networks per its own docs: **Base, Arbitrum One, BNB Smart Chain** — Base explicitly recommended as primary. Does **not** support Circle's Arc.
- **Fonbnk** — airtime/mobile-money↔stablecoin ramp, has a genuine public sandbox (`sandbox-api.fonbnk.com`), simple auth. Claims 17 emerging markets (third-party, unverified at that scale). Backup rail, especially relevant for students without a bank account.
- **Paystack** (fiat-only, not a crypto ramp) — useful only for a web2/card-collection leg of a demo; its test mode needs no KYC, going live requires business verification.
- **Not realistically integrable in 6 days:** Yellow Card (best-documented API but sales-gated access, and its retail app reportedly shut down Jan 2026), Busha (KYB-gated), Juicyway (well-funded licensed MTO, no public developer API found), TransFi/Crossmint/Transak/Gaian (sales-led partner activation, no instant sandbox).
- **Regulatory framing that matters:** licensing requirements (Nigeria's SEC registration, Kenya's VASP Act 2025) apply to *being* the exchange/custodian — not to being a thin technology layer calling an already-licensed provider's API without ever custodying funds. That's the design pattern Hulli uses.

## Chain research
- **Circle's Arc** — real, mainnet live since 16 Sept 2026, EVM-compatible, proof-of-authority with a permissioned validator set (BlackRock, DTCC, Mastercard, Visa, Galaxy, GlobalPay among founding validators). Gas paid in USDC. An ARC token exists (10B minted) but is **not publicly tradeable** — institutional/enterprise positioning, not a quick indie build. Aave, Morpho, Uniswap reportedly already live on it.
- **USDG (Global Dollar)** — a completely separate stablecoin, issued by Paxos, governed by the Global Dollar Network consortium (Paxos, **Robinhood** as a founding distributor/member — not the issuer —, Kraken, Galaxy, Anchorage, Bullish, Nuvei, and 19+ more added since). Runs on its own "Robinhood Chain" and Solana. **Arc and USDG/Robinhood Chain are unrelated, competing ecosystems** — an earlier assumption linking them was incorrect and is now corrected.
- **Base** confirmed as the deepest USDC-liquidity chain for the yield ecosystem: Aave ~3.6% APY, Morpho curated vaults ~4.5–6.5% APY on Base; Base lending TVL reported ~$2.75–3.3B with USDC ~85% of Base's stablecoin market cap.
- Checked specifically whether any off-ramp supports Arc for NGN/KES/UGX/TZS: **no verified match.** Yellow Card is the only candidate even loosely connected (one unverified third-party claim of "live on Arc mainnet"), and its API access is sales-gated regardless. Circle's own roadmap still lists native Arc support for its payment network as "planned," not shipped.

## Yield / DeFi feasibility
- **Safest, most 6-day-feasible option:** holding a yield-bearing stablecoin/token — **sDAI** (Sky/MakerDAO, being migrated toward **sUSDS**), **sUSDe** (Ethena), or **USDY** (Ondo). Many implement ERC-4626 (`convertToAssets`), so integration is "hold the token, read its redeemable value" — no lending UI or matching engine we operate.
  - Caveats: sUSDe's APY is volatile and disputed across sources (3–4% vs ~9.4% depending on date/source — never hardcode a number in the demo). USDY is non-US-persons only (fits an Africa-first user base but would need geofencing if ever expanding to the US). sDAI is being phased toward sUSDS per Sky's own migration — sUSDS may be the more future-proof pick.
- **Moderate-effort option, still plausible:** Aave or Morpho directly on Base. Aave publishes an SDK + React hooks and a "Stable Vaults for fintechs" product ("one integration, Aave manages the rest") — the more demo-feasible of the two if time allows. Morpho's current SDK is viem-based; its older Aave-optimizer SDK is explicitly unmaintained, avoid it.
- **Not realistic for 6 days:** running our own lending/matching logic, or any partner-platform wrapper that itself needs a sales relationship.
- **Regulatory red flags (the part that actually matters):**
  - US: SEC staff guidance (April 2025) exempts fully-reserved, *non-yield* USD stablecoins from securities treatment — yield-bearing variants are explicitly excluded from that exemption and assessed case-by-case under Howey/Reves. Terraform/Anchor is cited precedent for courts treating a stablecoin-plus-yield combination as an investment contract.
  - EU: MiCA bars stablecoin *issuers* from paying interest; the ECB is actively pushing (Sept 2026 proposal, not yet enacted) to extend that ban to lending, borrowing, and staking too — a live, moving target, not settled law.
  - Africa/Nigeria-specific: not confirmed either way in this research pass — an open risk, not yet resolved.
- **Open technical dependency:** whether Paycrest can off-ramp directly from a yield-bearing token, or whether a conversion step back to plain USDC/USDT is required first, was not confirmed in this research. Verify directly against Paycrest's docs/support before building the cash-out flow.

## GTM / business model benchmarks
| Company | Revenue model | Notable detail |
|---|---|---|
| Wise | ~0.5% avg fee + interest on balances | 50% of net revenue now non-cross-border |
| Payoneer | Transaction fees + FX spread + interest | B2B segment ~30% of revenue ex-interest, fastest growing |
| Paystack | 1.5%+₦100 local (capped ₦2,000) | Discounted schools tier: 0.7% capped ₦1,500 — proof a schools/institutional pricing tier is an established pattern |
| Juicyway (closest real analog) | Transaction fees + FX spread, non-custodial-ish via Bridge/Access Bank/Lead Bank | Licensed IMTO Nigeria/MSB Canada/API UK; outside estimate ~2% take rate → ~$30M revenue off $1.3B volume, $3M pre-seed, 4,000 customers |
| MPOWER / Prodigy Finance | Lending interest (11–15% APR), no collateral, assesses future potential not credit score | Origination fee rolled into loan |
| Greenlight | Subscription ($5.99–$24.98/mo) + interchange + **B2B bank-partner fees** | 150+ bank/credit-union partners pay to co-brand; partner banks often cover the subscription for their own customers |
| Zolve | Interchange + lending interest, cost in INR / revenue in USD arbitrage | 750K customers, $1.2B processed; launched a campus ambassador program (no verified funnel metrics found) |
| Remitly | Fee + FX spread, obsessive CAC/LTV/payback discipline | Diaspora-targeted marketing; 2025 WhatsApp integration on dense-diaspora corridors |
| Chipper Cash | Free/cheap transfer as acquisition hook → upsell later | Pan-African from day one; diaspora corridors cited as key differentiator |

**GTM tactics found:** price-as-the-wedge (Chipper Cash beat M-Pesa's ~2% fee by being near-free, word of mouth did the rest); diaspora WhatsApp groups are simultaneously the incumbent behavior to displace *and* a distribution channel (Remitly/Pesa/Lemonade building directly into WhatsApp); B2B2C embedded distribution (Greenlight's bank-partner channel) is the clearest path from scrappy consumer app to real defensibility; fee *transparency* lowers price sensitivity more than the fee level itself (IMF data: a 10% fee cut produces <1% volume increase — aggregate demand is fairly fee-inelastic).

## Naming research
Full detail in [DECISIONS.md](DECISIONS.md). Summary: rejected Hooli/Hoolia (Silicon Valley parody company; Hoolia has no verifiable meaning). Landed on Hawaiian *huli* ("to turn/convert") as the conceptual anchor, respelled **Hulli** to clear a live US trademark on "HULI" (Class 36, financial services) and an existing Beijing fintech company (Huli.com). Backup mythology/place-name options researched: Eshu (Yoruba, strongest cultural fit for the Nigerian market), Hermes, Janus, Iris, Bifrost, Heimdall, Bosphorus, Timbuktu, Zanzibar, Gibraltar.
