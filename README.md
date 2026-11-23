# design-urawaza

[![CI](https://github.com/nomuman/design-urawaza/actions/workflows/ci.yml/badge.svg)](https://github.com/nomuman/design-urawaza/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

English | [日本語版 README](README.ja.md)

**An agent skill for the last 10% of design.**
Your layout is structurally fine, the numbers are "correct" — and it
still looks off. This skill teaches an agent *why*, and what to nudge.

## The problem

Professional designers constantly make adjustments that look like
mistakes to everyone else: margins that differ top and bottom, one
brand colour shipped as two hex values, a "centred" element that is
not centred. They are not sloppy. They are correcting for how eyes
actually work — and AI agents, which design by arithmetic, never do.

## Layer 1 — Perception rules (why it looks off)

From CyberAgent designer Yuichi Hara's widely-shared talk on the
little ways of thinking behind beautiful UI:

1. **The visual centre is above the numeric centre.** The upper half
   of a space looks larger （上方距離過大の錯視）, so geometrically
   centred content looks like it sinks. Centre things slightly high
   (top:bottom ≈ 48:52) — icons in buttons, text in badges, heroes.
2. **Colour changes with area （色の面積効果）.** A colour gets
   stronger as its area grows. Small elements need a brighter,
   punchier sibling value; large fields need a calmer one. One hex
   everywhere is a bug, not consistency.
3. **Balance by visual weight （重心）, not by numbers.** Dark, dense,
   detailed content outweighs sparse content of the same size. Equal
   margins over unequal weights produce an unbalanced page that
   measures perfectly.

## Layer 2 — Finishing moves (what to do when it still feels off)

From NOGUCHI DESIGN's "裏技集" — twelve small moves, organised in
this skill as **symptom → move**, with an order of operations:

- **Subtract first** (fixes most designs): cut colours to 1–2, cut
  fonts, remove lines, add whitespace
- **Stabilise & structure**: solid band at the bottom, solid band to
  split sections, sharpen the main subject over the sub-message
- **Break the pattern once**: one shape, or one element deliberately
  offset （ハズし）
- **Accent last**: background image, an in-palette gradient,
  decorative English (real words, related to the subject)

Guardrails: at most 2–3 moves per design; check after each one; the
subject's own world beats any generic trick.

## Install

```
npx skills add nomuman/design-urawaza
```

or copy `skills/design-urawaza/` into your agent's skills directory
(Claude Code, Codex, Cursor, and other skills-compatible agents).

## Worked examples

`examples/optical-adjustments.md` — the sinking play button, one
green at two sizes, the hero that measures centred but looks
left-heavy, and the badge text that sits low. Each with the fix and
the numbers.

## Pairs well with

- [punchline-first](https://github.com/nomuman/punchline-first) —
  content structure (one punchline, details to the supplement, scored
  reader loop) plus a design gate against the generic AI look. This
  skill is the fine-adjustment layer that gate points to.

## Sources & credit

This skill is a curated distillation with an editorial layer
(symptom mapping, ordering, checks, guardrails), not a copy of the
originals:

- Yuichi Hara (CyberAgent), 「美しいUIを作るためにデザイナーが意識
  している ちょっとした考え方」, Speaker Deck —
  https://speakerdeck.com/yuichi_hara7/mei-siiuiwozuo-rutameni-dezainagayi-shi-siteiru-tiyotutositakao-efang
- @mai_designlabo (NOGUCHI DESIGN), 「デザインがしっくりこないときに
  試す裏技集」 — https://x.com/mai_designlabo/status/2124148025488757089
- @fujikururi, 「スライドの『AIっぽさ』図解」 —
  https://x.com/fujikururi/status/2124647602448982268
  (Part 3's deck-level checks, added in 0.2.0)

## License

MIT
