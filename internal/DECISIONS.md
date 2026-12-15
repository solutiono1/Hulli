# Hulli — Decision log

Every locked decision, with the reasoning and the alternatives rejected along the way. If a decision changes later, add a new dated entry rather than silently editing history — keep the trail.

## Idea / problem (2026-12-14/15)
**Locked:** a stablecoin-in → bank-freeze-proof local-currency-out rail for students, with sender-side proof-of-delivery and required yield on idle balance.

Explored and rejected as the core wedge:
- **Freelancer invoicing in stablecoins** — too close to being "just invoicing," didn't differentiate enough once deeper research ran.
- **Transparent ajo/esusu (rotating savings) on-chain** — directly matches one of Zura's own track examples, which cuts both ways: strong signal it's wanted, but also the most likely to be the most crowded entry in the track.
- **Stablecoin remittance + spending tracker for diaspora-supported students** — folded into the final idea rather than standing alone.
- **"Payment link for social-media sellers"** — researched specifically because the user asked for it; found the space already served (Paystack's Pay for Me, Catlog, Vendy, WigWag, iKhokha, Tendo), none student-specific or stablecoin-aware, but the core payment-link mechanic itself is commoditized. Decision: not the core wedge; could be bolted on later using the same rail.

## Prior art confirmed (2026-12-15)
**usepagor.xyz** (`github.com/solutiono1/pagor` — private stablecoin payments/payroll) and **useiwa.xyz** (`github.com/solutionkanu12/iwa` — private savings circles) are the user's own earlier builds, confirmed directly by him. Treat as reusable IP and prior art for Hulli's disclosure/privacy logic, not as competitors to beat.

## Chain: Base (2026-12-15)
**Locked: Base.**

Considered: **Circle's Arc.** Real chain, mainnet live since 16 Sept 2026, EVM-compatible, gas paid in USDC — but it's a **permissioned, institution-gated L1** (founding validators include BlackRock, DTCC, Mastercard, Visa, Galaxy, GlobalPay), no public ARC token, not architecturally suited to a solo indie build. Critically: **Paycrest (our chosen off-ramp) does not support Arc at all** — its docs list only Base, Arbitrum One, and BNB Smart Chain, with Base as the explicitly recommended primary network. A follow-up search specifically for an Arc-compatible off-ramp covering NGN/KES/UGX/TZS found no verified match: the one candidate (Yellow Card) rests on a single unverified third-party claim of Arc support and has sales-gated API access anyway. Circle's own roadmap still lists native Arc support for its payment network as "planned," not shipped.

Also clarified: **USDG (Paxos's Global Dollar) and Arc are unrelated, competing ecosystems.** The user's working assumption that "Robinhood uses USDG so Arc, right?" was incorrect — Robinhood is a distributor/founding member of the Global Dollar Network (USDG), which runs on its own "Robinhood Chain" plus Solana. It has no connection to Circle's Arc.

**Why Base:** confirmed-supported by Paycrest, and it's also the deepest-liquidity chain for the Aave/Morpho-style yield ecosystem (Aave ~3.6% APY, Morpho curated vaults ~4.5–6.5% APY on Base). Arc stays in the pitch as a forward-looking namecheck ("this is where regulated stablecoin rails are heading"), not in the build.

## Off-ramp: Paycrest + Fonbnk (2026-12-14/15)
**Locked: Paycrest (primary), Fonbnk (backup).**

Rejected as not realistically integrable in a solo 6-day window: Yellow Card (sales-gated API despite good docs), Busha (KYB-gated full features), Juicyway (no public developer API found; licensed MTO, presumably treats this as regulated infra), TransFi/Crossmint/Transak/Gaian (sales-led partner activation, no instant sandbox). Design principle locked alongside this: **never custody user funds ourselves** — route everything through Paycrest/Fonbnk's own already-licensed rails, which sidesteps needing our own money-transmitter/VASP licensing.

## MVP corridors: NGN, KES, UGX, TZS (2026-12-15)
**Locked.** Confirmed directly from Paycrest's own "Active Corridors" documentation page (bank + mobile-money channels for each). Ghana (GHS) is a stretch goal only — Fonbnk lists it, Paycrest status is unconfirmed; **do not promise it in the pitch.**

Explicitly researched and rejected/roadmap-only for the wider list the user asked about:
- **Sierra Leone (SLL)** — no provider coverage found anywhere. Dropped entirely.
- **Togo / Benin (XOF)** — Eversend has a real XOF payout API but coverage for these two countries specifically is unconfirmed, and Togo has no clear stablecoin regulatory framework — a legal risk, not just a feasibility gap.
- **Egypt (EGP)** — no licensed stablecoin-to-EGP provider found; Egypt's Article 206 crypto ban is a live legal red flag. **Avoid entirely**, not just "roadmap."
- **Cyprus / Europe (EUR)** — Transak holds a MiCA license across 30 EEA countries including SEPA, but self-serve sandbox timing is unconfirmed. Roadmap-only.
- **South Africa (ZAR)** — Yellow Card has ZAR payouts but sales-gated access; Fonbnk's SA coverage unconfirmed in docs. Roadmap-only.
- **Malawi (MWK) / Rwanda (RWF)** — only appear in Fonbnk's unverified structured metadata, not its visible country table. Don't rely on either.
- **Equatorial Guinea (XAF)** — no specific coverage found. Dropped.
- **Broader Asia (Philippines, Indonesia, India)** — no self-serve sandbox confirmed anywhere; India's own regulator (RBI) actively discourages stablecoins — a blocked corridor, not just unconfirmed.

## Yield: required core feature (2026-12-15)
**Locked, and explicitly NOT optional** — the user overruled an earlier framing of this as an "optional feature" and made clear it must exist in the build regardless of time pressure.

Mechanism: hold a yield-bearing stablecoin token (sDAI/sUSDS from Sky/MakerDAO, or Ondo's USDY) so the balance grows just by holding it — no lending UI or matching engine operated by us. Rejected as too heavy for 6 days: directly running Aave/Morpho lending logic ourselves (still viable as a **post-hackathon roadmap item**, not demo-day).

**Hard regulatory framing rule:** never describe this as "we pay you interest" or "earn X% with us." Describe it as the balance growing because of the asset held. The SEC's April 2025 staff guidance exempts only fully-reserved, *non-yield* USD stablecoins from securities treatment — yield-bearing variants are explicitly carved out and assessed case-by-case (Terraform/Anchor precedent treated a stablecoin-plus-yield product as an investment contract). The EU's MiCA separately bars stablecoin *issuers* from paying interest, and the ECB is pushing (as of a Sept 2026 proposal, not yet enacted) to extend that to lending/staking/borrowing too — a moving target, so the feature should be geofenceable/killable per region without a rewrite. Nigeria/Africa-specific yield regulation is unresearched — open risk, not yet resolved either way.

**Open technical dependency, unresolved:** it's unconfirmed whether Paycrest can cash out directly from the yield-bearing token, or whether a conversion step back to plain USDC/USDT is needed first. Verify before building the cash-out flow — see [ARCHITECTURE.md](ARCHITECTURE.md).

## Name: Hulli (2026-12-15)
**Locked: Hulli.**

User's first suggestion was **Hooli** / **Hoolia** — rejected: Hooli is the fictional Google-parody company from HBO's *Silicon Valley*, a well-known pop-culture reference with real trademark history (HBO filed a claim, now dead; a real app using the name reportedly drew legal attention) — too joke-coded for a serious fintech brand. Hoolia has no verifiable meaning in any language checked; the closest match was a low-authority baby-name site giving "Houlia" (Arabic) as "imagining" — not a real word carrying weight.

User then asked for something in the same soft, rounded phonetic neighborhood tied to the messenger/crossing concept. Found **Huli** (Hawaiian, Pukui-Elbert dictionary — the standard reference) meaning "to turn, convert, change" (secondary sense: "to seek, search") — phonetically almost identical to the original suggestion, and a strong conceptual fit (turning stablecoin into cash, turning web3 into web2). Related word **Huliau** — "a turning point, a time of change" — kept as a possible tagline/secondary name.

Before fully locking "Huli," checked for collisions: found "HULI" (exact spelling) is a **live registered US trademark**, Class 36 (insurance/financial services), owned by Imaginative.Online Inc., registered May 2024 — a direct same-industry conflict. Also found **Huli.com**, an existing Beijing fintech company ("inclusive finance through technology," founded 2014). User chose to respell as **Hulli** (double L) specifically to clear both. Confirmed: no exact trademark match found for "Hulli," no product collision found. **Domain availability (hulli.xyz/.app/.com) was not confirmed either way via search — check a registrar directly before anything goes live publicly under the name.**

Other naming research done and kept as backup options, not chosen:
- **Eshu** (Yoruba orisha of crossroads, communication, and the gate between worlds) — the single most culturally-fitting option given the Nigerian home market, flagged as the strongest alternate if "Hulli" ever needs replacing.
- **Hermes** (Greek messenger/commerce god), **Janus** (Roman god of gates/transitions, two faces looking both ways), **Iris** (Greek rainbow/messenger goddess), **Bifrost** (Norse rainbow bridge between realms), **Heimdall** (Norse guardian of that bridge) — classic mythological messenger/bridge imagery.
- **Mercury** — rejected outright, already a well-known fintech brand (US business banking).
- Place names considered: Bosphorus, Timbuktu, Zanzibar, Gibraltar.
- "Messenger" translated into the 10 most-spoken languages as a naming-research exercise (Mandarin 信使, Hindi दूत, Spanish Mensajero, French Messager, Arabic رسول [flagged as too religiously loaded — means "Prophet/Messenger of God"], Bengali দূত, Portuguese Mensageiro, Russian Вестник, Urdu قاصد).
- **ʻElele** (Hawaiian messenger/delegate/ambassador), **Karere** (Māori messenger/courier/envoy) — real words, kept as backups.
- **"Pinnacle"** — confirmed correct spelling, means the highest point/peak of achievement. Doesn't map to the bridging/messenger concept; could work as a premium-tier name or tagline, not the core brand.

## Business model (2026-12-14/15)
**Locked, ranked:**
1. Take-rate per disbursement (1–2%, on top of Paycrest's raw cost).
2. B2B2institution disbursement-as-a-service (the real path to scale).
3. Premium sender-side proof-of-delivery subscription/add-on.
4. **Explicitly not at MVP:** interest/float on balances — requires custody, which reopens the licensing questions the non-custodial design is built to avoid.

Benchmarked against: Wise, Payoneer, Paystack (including its discounted schools tier), Juicyway (closest real analog), MPOWER/Prodigy Finance, Greenlight, Zolve, Remitly, Chipper Cash. Full detail in [RESEARCH.md](RESEARCH.md).

## Git/workflow rules (reiterated 2026-12-15, consistent with standing user policy)
**Locked, hard rules — see [CLAUDE.md](CLAUDE.md) for the full statement:**
- Sole author/committer: `solutiono1 <solutionkanu206128@gmail.com>`. No other identity.
- Zero AI attribution anywhere in the repo, overriding any default harness behavior.
- Every change goes on a branch, pushed, with a pull request opened after every successful fix or milestone. **Never push straight to main.**
- **Never merge to main without the user's explicit instruction** — a PR waits for him regardless of its state.
- Ask first on anything not explicitly requested.
