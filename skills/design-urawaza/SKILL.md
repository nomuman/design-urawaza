---
name: design-urawaza
description: "Why designs look 'almost right' and how to fix the last 10%: 3 perception rules (optical centre beats numeric centre, colour changes with area, balance by visual weight not numbers) plus 12 finishing moves (URAWAZA) organised as symptom → move — stabilise the base, split sections, sharpen the subject, cut colours/fonts/lines, add whitespace, break one element on purpose. Use when making or polishing slides, pages, UI, or graphics, and whenever a layout feels off despite 'correct' numbers. Sources: CyberAgent designer Yuichi Hara's 'little ways of thinking for beautiful UI' (Speaker Deck) and @mai_designlabo (NOGUCHI DESIGN)."
---

# design-urawaza — the last 10% of design

Designs rarely fail on the big structure. They fail on small
perceptual mismatches: things that are numerically correct but look
wrong. This skill has two layers — **perception rules** (why it looks
off, from professional UI practice) and **finishing moves** (what to
do when it still doesn't sit right).

## Part 1 — Perception rules: design for the eye, not the ruler

### Rule 1 — The visual centre is above the numeric centre

Due to the vertical-distance illusion （上方距離過大の錯視）, the upper
half of a space looks larger than the lower half. Anything placed at
the exact geometric centre looks like it is sinking.

- Centre elements **slightly above** the numeric centre: in a
  container, a top:bottom margin ratio around 48:52 is a good start.
- Applies to: icons in buttons, text in badges and chips, play
  buttons on thumbnails, hero content in a slide, logos in a box.
- If a centred thing "looks low", it is not your imagination — nudge
  it up a few pixels instead of re-measuring.

### Rule 2 — Colour changes with area （色の面積効果）

The same colour reads differently at different sizes: in a large
area, light colours look lighter and dark colours look darker — the
colour effectively gets stronger. One hex value everywhere is a bug,
not consistency.

- Small elements (badges, labels, thin lines) need a slightly
  **brighter / more saturated** version to match how the colour feels
  in a large field.
- Large fields (backgrounds, big blocks) need a slightly **deeper /
  calmer** version, or they will shout over the content.
- When a design uses one brand colour at two very different sizes,
  ship two tuned values on purpose, like a professional would
  (example from practice: #237B31 for a small element, #298737 where
  it appears larger).

### Rule 3 — Balance by visual weight （重心）, not by numbers

Equal margins do not produce balance when the two sides weigh
differently. Visual weight grows with darkness, density, and detail:
a dense block of text or a photo outweighs the same area of sparse
text or flat colour.

- Judge centring and alignment by where the **centre of gravity
  looks**, then set the numbers to match the look — not the reverse.
- A numerically centred element can still look pulled to one side;
  trust the look and shift it.
- Dense content placed outward pushes the visual centre outward;
  sparse content lets it drift inward. Compensate in the spacing.

**Check before shipping any layout:** (1) Does anything "centred"
actually look centred? (2) Does each reused colour look the same at
every size it appears? (3) Does the page balance by weight, or only
by arithmetic?

## Part 2 — Finishing moves: when it still doesn't sit right

Diagnose the symptom in one phrase; the symptom picks the move.

| Symptom | Moves to try |
|---|---|
| Feels unstable, floats, no anchor | 01 bottom band |
| Monotonous, flat, everything the same weight | 02 shapes, 04 deliberate break |
| Sections blur together, messy | 03 middle band, 08 remove lines |
| Nothing stands out; the point is unclear | 05 emphasis (main vs sub) |
| Looks cheap or noisy | 06 fewer colours, 10 fewer fonts |
| Cramped, tiring to look at | 09 whitespace |
| Competent but plain; needs one accent | 07 background image, 11 gradient, 12 decorative English |
| "Centred" but looks off | Part 1, Rules 1 and 3 |

**Subtract first (06, 10, 08) — these fix the most designs.**

- **06 Cut the colours.** Reduce to 1–2 colours plus neutrals. Most
  "cheap-looking" designs are just using too many colours.
- **10 Cut the fonts.** Fewer typefaces, clear roles. One display
  face + one body face is usually enough.
- **08 Remove lines.** Borders and rules are the first thing to try
  deleting; separate with space or tone instead.
- **09 Add whitespace.** Deliberately empty space around the main
  subject. Even a dense design improves when the key area breathes.

**Stabilise and structure (01, 03, 05).**

- **01 Solid band at the bottom.** A filled block along the bottom
  edge settles the visual centre of gravity; the whole page calms down.
- **03 Solid band in the middle.** A filled horizontal block splits
  sections cleanly and dissolves the "everything mixed together" feel.
- **05 Sharpen the subject.** Make the main message unmistakably
  bigger/stronger and demote the sub-message. Vague designs are
  usually two subjects competing at the same volume.

**Break the pattern (02, 04) — one break, not five.**

- **02 Add a shape.** One circle, square, or triangle overlapping the
  layout breaks monotony instantly.
- **04 Deliberately offset one element.** Tilt, shift, or overflow a
  single element on purpose ("ハズし"). The rest must stay disciplined
  or it reads as a mistake.

**Accent last (07, 11, 12) — only if the design is still plain.**

- **07 Background image.** A real image behind the content changes
  the register completely. Subject imagery only, never decoration stock.
- **11 Gradient.** A gradient *within the subject's own palette* adds
  depth. Never the default purple-blue AI gradient.
- **12 Decorative English.** A line of English as a design element
  adds polish. It must be real, subject-related wording — gibberish
  or random buzzwords undo the effect.

## Guardrails

- **At most 2–3 moves per design.** Stacking everything is how a
  quiet design becomes slop. Apply, look, stop.
- **Order matters:** perception check → subtract → space → structure
  → break → accent. Most designs are fixed by the first two steps.
- **Subject first.** Every adjustment serves the subject's own world.
  A move that would work identically on any other product is
  decoration, not design.
- **Re-check after each change.** If the symptom is gone, stop.

## Sources

- Yuichi Hara (CyberAgent), 「美しいUIを作るためにデザイナーが意識
  している ちょっとした考え方」, Speaker Deck (2024) —
  https://speakerdeck.com/yuichi_hara7/mei-siiuiwozuo-rutameni-dezainagayi-shi-siteiru-tiyotutositakao-efang
  (Part 1's three rules: 上方距離過大の錯視、色の面積効果、重心。)
- @mai_designlabo （まい｜デザイン脳の作り方 / NOGUCHI DESIGN),
  「デザインがしっくりこないときに試す裏技集」 (2026) —
  https://x.com/mai_designlabo/status/2124148025488757089
  (Part 2's twelve moves.)
- The symptom mapping, ordering, checks, and guardrails are this
  skill's editorial layer on top of those sources.
