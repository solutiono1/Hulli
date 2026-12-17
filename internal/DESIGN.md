# Hulli — Design system

Status: **locked direction**, built from a deep visual audit of 4 reference sites (2026-12-17): myridima.com, mypaga.com, usexara.ai, owo.app. Full raw findings live in the session that produced this; this file is the distilled, buildable spec. Update it if the direction changes — don't let it drift from what's actually in the code.

## Weighting
**Primary references: Ridima + Paga.** Accent references: Xara + Owo, used sparingly for specific moments, not as the base system.

User's own words on Ridima: loves the **colors, simplicity, and generally everything about it** — not a specific animation (an earlier deep scroll-through found no dramatic motion on Ridima's marketing site; the "watch every animation" instruction was general guidance for sites that do have motion, not a claim about Ridima specifically).

## Typography
**One font family everywhere — Geist** (already wired into the Next.js scaffold via `next/font/google`, zero new dependency). This matches both Paga's actual typeface choice and Ridima/Owo's "one font, no secondary display face" simplicity principle.

- **Headlines:** weight 600–700, large sizes, **tight negative letter-spacing** (Tailwind `tracking-tight`/`tracking-tighter`) — borrowed from Paga (-2px at 74px) and Xara (-4.4px at 86px). This tightness is a deliberate "premium fintech" signal, not default spacing.
- **Body text:** weight 400, normal tracking, comfortable line-height. Keep body copy short — the brand voice lives in headlines, not paragraphs (same lesson from all four references).

## Color tokens
Primary palette from Ridima, verified via computed styles (real hex, not estimated):

| Token | Value | Use |
|---|---|---|
| `--color-background` | `#fafbff` | Page background — faint lavender-white, not pure white (Ridima) |
| `--color-foreground` | `#1a1a1a` | Body text — near-black, not pure black (Ridima) |
| `--color-primary` | `#625de3` | Nav, primary buttons, links |
| `--color-primary-soft` | `#7165e3` | Large section backgrounds (hero, CTA bands) |
| `--color-accent` | `#f5cf48` | **One** high-contrast moment only — a single standout section/badge, never overused (Ridima's "Go VIP" technique) |
| `--color-navy` | `#091936` | Accent only, from Xara — reserve for a trust/security-specific section where "fintech-serious" matters more than "friendly" |
| `--color-muted` | `#6b7280`-range gray | Secondary/supporting text |

Pastel card tints (Ridima's 2×2 feature grid): light lavender, light peach, light mint, light pink — each at ~90%+ lightness, used to differentiate feature cards without needing icons to do all the work.

## Components

### Buttons
**Fully pill-shaped** (`border-radius: 9999px`), Ridima's signature move. Variants:
- Primary: solid `--color-primary` background, white text.
- Secondary: white background, `--color-primary` text, no border (Ridima's "Log In" style) — or a soft tinted-pill variant (Paga's 10%-opacity background + full-strength text) when a secondary CTA needs more presence.
- Padding: generous (~13–14px vertical, ~16–20px horizontal minimum).

### Cards
Pastel-tinted, soft rounded corners (24px+ radius), used for the 4-step flow and feature explanations — Ridima's pattern, not a generic white-card-with-border look.

### Imagery — accent borrowed from Owo + Xara
- **Show the actual product**, not generic icons, wherever possible — phone-mockup screenshots of the real UI (Owo's approach), not illustrated abstractions.
- **Real photography for trust/social-proof moments** (Xara's approach: real users, not stock-generic) — important specifically because Hulli's whole pitch is about trust in a space (stablecoins) people are suspicious of. Do not fabricate fake "customer photos" — if real photography isn't available by demo time, use the phone-mockup/screenshot approach instead rather than stock images that read as fake.

### Motion — restrained, purposeful, not loud
Base posture: calm and confident, closer to Paga/Xara's "fintech-serious, subtle" motion than Owo's loud Gen-Z color-block energy. Specific technique worth adapting: **Paga's cursor-following spotlight reveal** (blurred/locked content that sharpens where the cursor hovers) — a strong fit for a "your money is safe, here's proof" moment, which is literally Hulli's core trust pitch. Treat this as a stretch goal if time allows, not a demo-blocking requirement — a simpler hover state (scale/shadow change) is an acceptable fallback given the hackathon deadline.

## What NOT to do
- Don't mix in Paga's orange or Owo's flat multi-color-block palette as primary colors — they'd clash with the purple/yellow system and dilute "simplicity." Use them, if at all, only as small accent moments.
- Don't fake customer photography or testimonials that don't exist — matches the project's standing "nothing fake" rule.
- Don't let body copy sprawl — every reference site here is headline-led with minimal supporting text per section.
