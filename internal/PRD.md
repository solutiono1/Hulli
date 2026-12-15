# Hulli — Product Requirements Document

Status: locked direction, pending detailed feature-by-feature breakdown as build begins. Read [HANDOFF.md](HANDOFF.md) and [DECISIONS.md](DECISIONS.md) first.

## Problem statement
Students in Nigeria (and the Kenya/Uganda/Tanzania corridor) already receive and move money as stablecoins — diaspora/parents sending USDT for tuition and upkeep, freelancers paid in USDC by foreign clients. Converting that into safely spendable local currency is broken:
- Selling stablecoin P2P routinely triggers **bank account freezes**.
- Virtual dollar cards get suspended or declined unpredictably.
- Fintech KYC checks hold funds for weeks with no explanation.
- Institutional stipend disbursement (e.g. Nigeria's NELFUND) is chronically delayed with no visibility for the student.
- Whoever **sent** the money has no proof it arrived or was used for its intended purpose.

Evidence base: [RESEARCH.md](RESEARCH.md). This is well-evidenced secondary research, not yet primary/user-tested demand — state that honestly in any pitch or write-up.

## Users

### Primary: the student (receiver)
- Receives stablecoin from a sender (parent, diaspora relative, freelance client).
- Needs it converted to usable local currency **without triggering a bank freeze**.
- Wants a clean, legitimate-looking transaction history, not something that reads as "crypto trading" to their bank.
- Wants their idle balance to not be dead money while deciding when to cash out.

### Secondary: the sender
- A parent, diaspora relative, employer, or (later) an institution sending money to a student.
- Wants proof the money arrived, and optionally that it was spent on its intended purpose — **without** full surveillance of the student's spending.

### Tertiary (post-MVP direction, not core build): businesses/institutions
- Universities, scholarship bodies, diaspora money-service businesses, ed-tech companies — want a transparent, trackable channel to disburse money to students. This is the real path to scale (see [ROADMAP.md](ROADMAP.md)) but is **not** the hackathon-week build target; the MVP should be architected so this is a plausible next step, not built out now.

## Core features (MVP, locked)

1. **Receive stablecoin** (USDC on Base) from a sender into the student's Hulli balance.
2. **Yield on idle balance — required, not optional.** Balance held in a yield-bearing stablecoin (sDAI/sUSDS or USDY) so it grows just by being held. Never described as "interest" — described as balance growth from the underlying asset.
3. **Cash out to local currency** via Paycrest (primary) — NGN, KES, UGX, or TZS — routed so it never resembles P2P crypto trading to a bank's fraud system. Fonbnk as backup rail.
4. **Sender-side proof-of-delivery.** The sender can see the money arrived, and optionally — if the student chooses to disclose it — that it was used for its tagged purpose. Selective disclosure, not full visibility by default. Reuse disclosure logic from [Cachet/pagor/iwa patterns] where applicable rather than rebuilding.
5. **A legible transaction history** for the student that stands up as "legitimate receipt," not a flagged crypto-trading pattern — this is the actual mechanism that solves the bank-freeze problem, not just a UX nicety.

## Explicitly out of scope for MVP
- Custody of user funds (non-custodial only — route everything through Paycrest/Fonbnk's own licensed rails).
- Active lending/yield management (Aave/Morpho integration) — passive yield-bearing token holding only.
- Any corridor beyond NGN/KES/UGX/TZS (Ghana is a stretch goal, not a promise).
- Social-hustle/payment-link features (already a crowded space — see [RESEARCH.md](RESEARCH.md)).
- B2B2institution tooling (the actual pitch references it as the growth path, but don't build dashboards/APIs for institutions this week).
- Interest/float revenue (requires custody — out of scope by design).

## Success criteria for the hackathon submission
- Working end-to-end demo: sender funds → student balance grows via yield token → student cashes out to at least one local currency via Paycrest.
- Public repo, clean and documented, sole author `solutiono1`, no AI attribution (see [CLAUDE.md](CLAUDE.md)).
- ≤2 minute demo video posted to X with #zurahack and @zura_hack tagged.
- Write-up that's honest about validation strength and credits every tool/API used.
- Judged on Impact, Execution, Design, Pitch — each weighted equally; polish and a working demo matter as much as the thesis.

## Open questions to resolve before/while building
- Exact chosen yield-bearing token (sDAI/sUSDS vs. USDY) — see [ARCHITECTURE.md](ARCHITECTURE.md) open items.
- ~~Whether Paycrest can cash out directly from the yield token or needs a conversion step first~~ — **resolved 2026-12-15: Paycrest only takes plain USDT/USDC/cNGN, so cash-out is redeem-then-off-ramp, two steps. See [ARCHITECTURE.md](ARCHITECTURE.md).**
- Frontend/backend stack — not yet decided for this project; see [ARCHITECTURE.md](ARCHITECTURE.md).
- Exact scope of "proof-of-delivery" UI for the sender in a 5-day window — needs a build-plan decision, see [BUILDPLAN.md](BUILDPLAN.md).
