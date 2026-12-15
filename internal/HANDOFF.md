# Hulli — Handoff / Master Context

**Read this file first, always — before building, during building, and especially if a prior session, agent, or context window died mid-task.** It is the single source of truth for what this project is and why. Other `internal/` files go deeper on one topic each; this one is the map. Keep it updated after every milestone.

## What this is
**Hulli** — a Zura Hack: Beta Edition entry (zura.com.ng/hackathon/beta-edition), Fintech & Payments track, solo build by the user (GitHub `solutiono1`). See [ZURA-HACK-FACTS.md](ZURA-HACK-FACTS.md) for the competition rules.

**Deadline: Sunday 20 Dec 2026, 23:59 WAT.** Today, when this file was written, was 2026-12-15 — roughly 5 days left. Check the actual current date before assuming how much time remains.

## The one-sentence pitch
A stablecoin-in → bank-freeze-proof local-currency-out rail for students, with proof-of-delivery for whoever sent the money, and yield on idle balances — built on Base, cashed out through Paycrest to NGN/KES/UGX/TZS.

## The problem, in short
Students (Nigeria especially, but the Kenya/Uganda/Tanzania corridor too) already move stablecoins informally — diaspora/parents sending USDT for tuition and upkeep, freelancers paid in USDC. Adoption isn't the gap. The last mile is broken:
- Selling stablecoin P2P for naira routinely **freezes the recipient's bank account** (the single strongest, most-repeated complaint found in research).
- Virtual dollar cards (Chipper Cash, Carbon, Rise, Payday) get suspended/degraded repeatedly.
- Fintech KYC holds funds for weeks with no explanation.
- Institutional stipend disbursement (Nigeria's NELFUND) is chronically late, with zero visibility for the student waiting.
- Worst of all: **whoever sent the money has no idea any of this happened.** No receipt, no proof of arrival, no proof it was used for its intended purpose.

Full evidence base: [RESEARCH.md](RESEARCH.md). This is strong **secondary research** — repeated, specific, convergent across independent sources — but it is **not primary validation**. Nobody has yet told us directly "I would pay for this." Say so honestly in the write-up; don't oversell it.

## What we're building (locked)
- **Non-custodial cash-out**: route stablecoin → local currency through **Paycrest** (primary) / **Fonbnk** (backup) — already-licensed rails, never acting as the custodian or VASP ourselves. This is also what makes it bank-freeze-safe: it never looks like P2P crypto trading to a bank's fraud system.
- **Sender-side proof-of-delivery**: whoever sent the money (parent, diaspora relative, employer, eventually an institution) gets confirmation it arrived and — optionally — that it was used for its tagged purpose. Selective disclosure, **not** full spend surveillance (that framing tested weak with students in research). Same design DNA as the user's own prior projects:
  - **Pagor** (`github.com/solutiono1/pagor`) — private stablecoin payments/payroll on Bitcoin Cash.
  - **Iwa** (`github.com/solutionkanu12/iwa`) — private savings circles, "amounts hidden, good standing provable."
  - Both are the user's own prior builds, confirmed 2026-12-15 — **reusable IP, not competitors.** Reuse their disclosure/privacy logic where it fits rather than rebuilding from scratch.
- **Yield on idle balance — REQUIRED, not optional.** Hold a yield-bearing stablecoin (sDAI/sUSDS or Ondo's USDY) so balance grows just by holding it. The user explicitly overruled treating this as a cuttable "nice to have" (2026-12-15) — it must ship in the MVP. Frame it strictly as *"your balance grows because of the asset you hold,"* never *"we pay interest"* — that framing is the line between a stablecoin product and an unregistered security under SEC guidance and EU MiCA. See [ARCHITECTURE.md](ARCHITECTURE.md) for the open technical question this creates (does Paycrest cash out directly from the yield token, or do we need a conversion step first — **unconfirmed, verify before building the cash-out flow**).
- **Chain: Base.** Not Circle's Arc — Arc is real but permissioned/institution-gated, and critically **Paycrest does not support it at all** (confirmed from Paycrest's own docs: only Base, Arbitrum One, BNB Smart Chain, with Base as the recommended primary network). Arc is a namecheck in the pitch ("this is where regulated stablecoin rails are heading"), not part of the build.
- **MVP corridors: NGN, KES, UGX, TZS** — all four confirmed live on Paycrest's own active-corridors list, same provider, no new integration needed. **Ghana is a stretch goal only** (Fonbnk-only, Paycrest unconfirmed — do not promise it in the pitch). Everything else researched (Sierra Leone, Togo, Benin, Cyprus/Europe, Egypt, South Africa, Malawi, Equatorial Guinea, broader Asia) is roadmap-only — either no self-serve rail exists, or there's a live legal red flag (Egypt's crypto ban, Togo's unclear framework, India's regulator actively discouraging stablecoins).

## Why this beats what already exists
Nobody found in competitor research combines non-custodial safety + sender-side proof-of-delivery + stablecoin-native framing in one product:
- **Busha / P2P exchanges** — carry the freeze/custody risk themselves, zero sender visibility.
- **Talise.io** — generic gasless stablecoin wallet, no proof-of-delivery, not remittance-specific.
- **Paystack for Schools** — B2B fee collection only; never touches the stablecoin bridge problem.
- **Virtual dollar cards** — solve spending abroad, not safely receiving money at home.
- **comparta.xyz** — never found anywhere; treat any claim about it as unverified.
- **Jeroid** — a real Lagos crypto/gift-card exchange, but unrelated to this angle.
- Social-hustle payment-link products (Catlog, Vendy, iKhokha, Tendo, Paystack's Pay for Me) — this space is **already crowded**; deliberately not our wedge. Could bolt on later via the same rail, never the headline.

## Business model (locked direction)
1. Take-rate per disbursement (1–2%, on top of Paycrest's raw cost) — day-one revenue.
2. B2B2institution disbursement-as-a-service — universities, scholarship bodies, eventually a NELFUND-style fund pay for transparent, trackable payouts. **This is the real path to $100M scale**, not consumer fee trickle (mirrors Paystack's own discounted schools tier and Greenlight's bank-partner channel).
3. Premium sender-side proof-of-delivery tier for diaspora parents/clients.
4. Interest/float on balances is explicitly **not** available at MVP (would require custody, reopening the licensing problem the non-custodial design is built to avoid).

Full GTM arc (18 months) and competitor revenue benchmarks: [RESEARCH.md](RESEARCH.md) and [ROADMAP.md](ROADMAP.md).

## Audience
Primarily **students** (consumer side), but also **businesses/institutions wanting to reach students** (B2B2C side) — universities, scholarship bodies, diaspora money-service businesses, ed-tech companies, campus-program brands. This is Phase 2 of the GTM, not an afterthought.

## The name
**Hulli** — from Hawaiian *huli* ("to turn, convert, change"; Pukui-Elbert dictionary), deliberately respelled with a double L. "Huli" exactly is a **live registered US trademark in Class 36 (financial services)** and also an existing Beijing fintech company (Huli.com) — "Hulli" clears both. Domain availability (hulli.xyz/.app/.com) is **not yet confirmed** — check a registrar directly before anything goes live publicly under the name. Full naming research/rejected alternatives (Hooli/Hoolia rejected — Silicon Valley parody company, real trademark history; backup options Eshu, Janus, Iris, Huliau): see [DECISIONS.md](DECISIONS.md).

## Repo and workflow rules — hard rules, not preferences
See [CLAUDE.md](CLAUDE.md) in this folder (and the thin pointer at the repo root). In short: solo author `solutiono1 <solutionkanu206128@gmail.com>` only, zero AI attribution anywhere, every change on a branch with a PR — **never push straight to main, and never merge without the user's explicit go-ahead.**

## File map
- `HANDOFF.md` — this file, the entry point.
- `ZURA-HACK-FACTS.md` — the competition's own rules, verbatim-sourced.
- `PRD.md` — product requirements.
- `DECISIONS.md` — full decision log with rationale, including rejected alternatives.
- `RESEARCH.md` — the evidence base (student pain points, competitor teardown, infra feasibility, chain research, naming research).
- `ARCHITECTURE.md` — technical design, stack, open technical questions.
- `DESIGN.md` — visual/UX direction and quality bar.
- `BUILDPLAN.md` — day-by-day plan and live TODO checklist.
- `ROADMAP.md` — post-hackathon vision, GTM phases, business model detail.
- `CLAUDE.md` — hard rules for any agent (or future session) working in this repo.

**Keep every file above in sync with reality.** If a decision changes, update `DECISIONS.md` and this file's summary in the same sitting — don't let them drift.
