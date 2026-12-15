# Hulli — Design direction

Status: direction set from the user's standing quality bar (carried over from prior projects); specific visual system not yet designed. Update this file once real design decisions are made.

## The quality bar (standing rule, not optional)
- Nothing fake. No placeholders, no mock data, no dead buttons presented as working.
- Careful typography, color, and spacing — this is judged explicitly (Design is 25% of the Zura Hack score) and the user treats it as a real-product bar, not a hackathon-throwaway bar.
- A detailed, professional README and write-up — not a rushed afterthought.

## What the product needs to communicate visually
- **Trust and legitimacy** — this product exists specifically because students' existing options (P2P crypto trading, informal transfers) read as suspicious to banks and carry real risk. The UI should never look "cryptoey" in a way that undermines that trust signal; it should look like a clean, serious financial product.
- **Calm, not hype.** The yield feature in particular must never read like a speculative "earn crypto returns" pitch — visually and in copy, it should feel like a normal balance that happens to grow, not an investment dashboard.
- **Clarity across two audiences in one flow** — the sender (parent/diaspora relative) and the student (receiver) have different needs on the same product; the sender's proof-of-delivery view and the student's cash-out view should each be legible on their own, not a single confusing shared screen.
- **Multi-corridor without clutter** — NGN/KES/UGX/TZS support should read as "this already works across borders" (a real differentiator for judges) without the UI feeling like a generic currency-picker bolted on.

## Not yet decided
- Color palette, typography system, component library/design system.
- Whether the demo targets web, mobile-web, or a native-feeling PWA given the student audience is mobile-first in the target markets.
- Specific screens needed for the demo: sender funds → student receives/yield view → cash-out flow → proof-of-delivery view. Needs a concrete screen list once the build plan is finalized.

Refer to [cowork/design skill guidance] and the `dataviz`/`design` skills available in this environment when real UI work begins, rather than designing from first principles each time.
