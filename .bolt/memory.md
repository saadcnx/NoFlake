# Project memory

## Product intent & audience

- **NoFlake** — a playful social app for friend groups with three features: (1) swipe-deck to pick where to eat, (2) bill splitting, (3) "Flake Score" leaderboard that shames friends who cancel plans.
- Audience: friend groups planning hangouts; casual, fun-first use. Primarily a phone-style experience.
- Feature details established:
  - **Swipe to Eat**: deck of food/restaurant cards (cuisine, dish, price, vibe, distance); drag-to-swipe with physics + tap Nope/Go buttons + undo; GO/NOPE stamps appear while dragging; matching locks the spot and moves to a plan screen (set time, note, attendees).
  - **Bill Split**: group of people, total + tip (presets or custom) + tax; even split or per-person amounts; clear per-person breakdown with grand total; mark-as-paid.
  - **Flake Score**: credit-score-style range (300–850); "Flaaked" drops −45 with roast verdicts ("Certified Ghost"), "Showed up" gives +25 ("Reliable Legend"); gold/silver/bronze mini leaderboard.
- Preloaded content so it works with zero setup: 12 food options, 5 default friends, reset/demo option.

## Brand personality & voice

- Playful, bold, irreverent social-app energy — roasting/flaking humor is a core part of the product, not decoration.
- Avoid: boring generic dashboard feel, AI purple gradients, generic SaaS aesthetics.

## Visual design & UX direction

- Warm cream background with burnt-orange accent palette.
- Bold typography, playful tactile cards, smooth swipe physics, micro-interactions (animated stamps, score-change feedback).
- Mobile-first layout: phone-style app frame with a bottom tab bar for the three features; clean spacing, sharp visual personality.
- Interactions should feel physical (drag resistance, stamp reveal) rather than flat button clicks.

## Decisions, constraints & rationale

- Vanilla HTML/CSS/JS (modular files) — no framework; built on a Vite vanilla template.
- All state persisted in localStorage (swipes/matches, squad, bills, flake scores); no backend or auth.
- Reset/demo control wipes localStorage back to seeded defaults.
- Quality bar: zero console errors; production build verified clean.

## Open questions & assumptions

- Single-device, local-only data — no accounts, sync, or multi-user isolation yet.
- Flake Score deltas (−45 / +25) are initial tuning; may need balancing.
- Assumed swipe deck is per-device (one person's swipes decide), not multi-user voting — group voting/matching across friends is a possible future feature.
- Exact seed friend names and food card dataset are defined in code; content can be swapped without structural changes.