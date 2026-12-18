# Hulli — Build plan & live TODO

**Update this file after every milestone, every day, and especially before a session ends.** This is the file that lets a dead session or a fresh agent pick up exactly where things stopped. Check today's actual date against the deadline (Sun 20 Dec 2026, 23:59 WAT) before trusting any day-count below — it was written 2026-12-15.

## Status: pre-build. Idea, infra, and name are locked; implementation hasn't started.

## Immediate TODOs before writing application code
- [x] ~~Confirm the GitHub repo and connect this local directory to it~~ **Done 2026-12-18: https://github.com/solutiono1/Hulli, `master` pushed as the base, [PR #1](https://github.com/solutiono1/Hulli/pull/1) open for the current feature branch, not merged.**
- [x] ~~Verify directly against Paycrest's docs/support: can it cash out from a yield-bearing token directly, or needs conversion first?~~ **Resolved 2026-12-15: Paycrest only takes plain USDT/USDC/cNGN — redeem yield token to USDC first, then off-ramp. See [ARCHITECTURE.md](ARCHITECTURE.md).**
- [ ] Decide the application stack (frontend, backend/API if any, wallet integration approach) — not yet chosen for this project. Don't assume Cachet's stack carries over.
- [ ] Decide the exact yield token (sUSDS vs. sDAI vs. USDY) based on the Paycrest-compatibility answer above.
- [ ] Check domain availability for hulli.xyz/.app/.com directly with a registrar — not yet confirmed.
- [ ] Design the concrete screen list for the demo (sender funds → student balance/yield view → cash-out flow → proof-of-delivery view) — see [DESIGN.md](DESIGN.md).

## Rough day-by-day skeleton (refine once the stack is chosen — this is a starting shape, not a locked schedule)
- **Day 1:** Resolve the open TODOs above. Scaffold the repo. Get a minimal Paycrest off-ramp call working end to end against its sandbox/testnet for at least one corridor (NGN).
- **Day 2:** Core flow — sender funds a student's balance in USDC on Base; balance converts into the chosen yield-bearing token.
- **Day 3:** Cash-out flow — student converts (yield token →) stablecoin → local currency via Paycrest, for NGN first, then KES/UGX/TZS.
- **Day 4:** Sender-side proof-of-delivery — build the selective-disclosure view (reuse logic from pagor/iwa where it fits rather than rebuilding). Polish UI/UX per [DESIGN.md](DESIGN.md).
- **Day 5:** End-to-end testing across all four corridors, README and write-up, record the ≤2-minute demo video, prepare the X post (#zurahack, @zura_hack).
- **Day 6 (buffer, if the deadline allows):** Fix whatever breaks under real testing; submit via the Zura workspace before 23:59 WAT on 20 Dec. Submission is editable until the deadline — don't wait until the last minute to do the first submit.

## Hard constraints to check against before marking anything "done"
- Yield feature shipped and working — not cut, per explicit instruction.
- Yield never described as "interest" anywhere in the UI, README, or pitch.
- Only NGN/KES/UGX/TZS claimed as working; Ghana or anything else not claimed unless actually verified live.
- No mock data, no dead buttons presented as finished.
- Every commit authored as `solutiono1 <solutionkanu206128@gmail.com>`, zero AI attribution, work on a branch with a PR opened after each milestone, no merge to main without explicit user approval.
- Write-up is honest that validation is secondary research, not primary/user-tested demand.

## Log (append entries here as work happens — newest on top)
- **2026-12-18** — GitHub is back and wired up: remote connected to `https://github.com/solutiono1/Hulli`, `master` pushed (3 pre-existing commits, all solo `solutiono1` authorship, verified before pushing) and set as the repo's default branch, `redesign-landing-ridima-paga` pushed and opened as [PR #1](https://github.com/solutiono1/Hulli/pull/1) against it — not merged, waiting on explicit go-ahead per the hard git rules. Note for future sessions: pushing to `master` is an explicit-permission action even to establish the initial base branch — it got auto-blocked once and needed the user's direct yes before proceeding.
- **2026-12-17** — Redesigned the landing page per deep visual-language research on 4 reference sites (Ridima, Paga, Xara, Owo — see [DESIGN.md](DESIGN.md) for the locked spec). New design tokens in `globals.css` (Ridima's purple/yellow palette, lavender-tinted background), pill buttons, tight-tracked Geist headlines, pastel 4-card step grid, one yellow-accent corridor section, one navy trust section. Fixed a real bug caught during verification: the `Pill` component's `className` override was concatenating conflicting Tailwind color classes instead of replacing them — added proper `inverse`/`inverseSoft` variants instead. Verified via direct HTTP fetch (browser tool was blocking localhost navigation) — HTTP 200, no server errors, correct classes rendering. Work is on branch `redesign-landing-ridima-paga`, not yet pushed (GitHub reachable again per user's screenshot, but repo creation was still in progress — need the repo URL to wire up the remote). Next: get the repo URL, push this branch, open a PR per the hard git rules; separately, the Paga-style cursor-spotlight hover effect is still a stretch-goal, not done.
- **2026-12-17** — Wired up wagmi + RainbowKit + Base (Sepolia default, mainnet available) in `src/lib/wagmi.js` and `src/components/Providers.jsx`. Built the landing page shell (`src/app/page.js`) with a real wallet-connect button (the one genuinely working piece) and the 4-step flow clearly labeled live vs. "coming next" — no fake/dead buttons. Verified in a real dev server run (not just assumed): HTTP 200, all expected text and all 4 corridor codes render. Added `.env.local.example` documenting the two credentials still needed: a WalletConnect Cloud project ID, and Paycrest sender API key/secret (user needs to sign up at docs.paycrest.io — not done yet, blocks building the real cash-out call). Next: either get those credentials, or start on the yield-token balance logic which doesn't need them yet.
- **2026-12-17** — Stack decided: Next.js 16 (plain JavaScript, not TypeScript, App Router, Tailwind) + wagmi + viem + RainbowKit + @tanstack/react-query for the Base-chain wallet layer. Scaffolded into `web/`. `npm install` was killed twice by the harness's idle-memory-pressure reaper when backgrounded/timed-out; succeeded on a third attempt run fully in the foreground with a 10-minute timeout (no idle period = no reap). 395 packages installed, committed. GitHub remote still unreachable (network issue specific to github.com, npm registry is fine) — working entirely locally for now, local git history is in good shape to push once it's back.
- **2026-12-15** — No network access to set up the GitHub remote, so started building locally instead. Initialized local git repo (`solutiono1` identity set), committed the planning docs. Confirmed via Paycrest's own docs that cash-out is a two-step flow (redeem yield token → USDC, then off-ramp via Paycrest) — see ARCHITECTURE.md. Stack decision next.
- **2026-12-15** — Repo directory and all `internal/` planning docs created. No application code written yet.
