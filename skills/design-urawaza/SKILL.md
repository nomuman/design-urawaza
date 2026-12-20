---
name: design-urawaza
description: Compare small UI, slide and graphic adjustments through optical alignment, colour area and visual weight. Use when a layout feels uneven or an icon looks off-centre. Check the result at the intended size and keep the original when it works better.
---

# design-urawaza

Start with a screenshot or rendered layout at its intended size. Name the part that looks uneven. Make one change, compare the two versions, and explain what improved or why you kept the original. If you cannot render the design, describe the comparison as a proposal.

## Part 1 — Three visual checks

### Rule 1 — Check optical alignment

A centred icon can appear low in a particular typeface or frame. Compare the original with a small upward shift. A top to bottom margin ratio near 48:52 is one starting point. Keep the hit area and focus ring fixed. Recheck small sizes and wrapped text.

### Rule 2 — Compare colour at different sizes

A thin line and a large panel can give the same colour different visual weight. Compare the two at their actual sizes before adding a colour variant. Preserve brand constraints, text contrast and the meaning of states in both themes. Keep one token if it works in both places.

### Rule 3 — Balance visual weight

Compare the space around a dense photo with the space around a short title. Adjust the gap on one side and check the composition again when the title wraps. If the result breaks alignment elsewhere, restore the original.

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

## Part 3 — Deck-level checks: the page is not the unit

Parts 1–2 fix a single page. A deck can still fail as a whole: every
page individually fine, the set reading as AI-generated. Run these
seven checks across the full deck before shipping.

1. **Background discipline.** Body slides share one background.
   Change it only at the cover, a chapter break, or the closing
   page — and only with a reason you can say in one line.
   Alternating backgrounds to "add variety" is a tell.
2. **One colour, one meaning.** Assign each colour a single role
   for the whole deck and write the roles down with the palette.
   If the accent means "effect" on one page and "risk" on another,
   fix the palette, not the page.
3. **Accent discipline.** Data sits in grey plus one colour; the
   vivid accent lands only on the number the page exists to prove.
   In a chart, grey is the base — colour only the bar or line the
   title talks about, never mechanically the maximum value.
4. **One hero per page.** At most one oversized number or element
   per page, and emphasis uses exactly one lever — size, space, or
   colour — never all three at once. Three giant numbers on one
   page means none of them is the point.
5. **Lines must earn their place.** A line is allowed only as
   structure: the same position on every page, separating real
   sections. A line that exists because a corner looked empty is
   decoration — remove it (move 08) or promote it to structure.
6. **Cards follow relationships.** Before laying out cards, name
   the relationship between the items — cause/effect, main/sub, or
   parallel. Only genuinely parallel items get equal sizes; a
   main/sub relationship must be visible in the sizes. Deciding
   "three cards in a row" first and fitting content into them is
   the tell this check exists to catch.
7. **Page pacing.** Assign every page a strength — strong, medium,
   or quiet. Strong pages are roughly 20% of the deck, there is at
   least one quiet page, and never three strong pages in a row.
   A deck where every page shouts has no climax.

**Deck check before shipping:** (1) Could you state why each
background change exists? (2) Does every colour mean one thing?
(3) Is the accent rare enough to mean something? (4) Does each
page have exactly one hero? (5) Does the deck have a quiet page?

## Guardrails

Limit the first pass to two or three changes. Check whether the specific problem survives each edit. Stop when the original concern has been resolved. Describe any trade-off in legibility, interaction or hierarchy.

## Sources

- Yuichi Hara (CyberAgent), 「美しいUIを作るためにデザイナーが意識
  している ちょっとした考え方」, Speaker Deck (2024) —
  https://speakerdeck.com/yuichi_hara7/mei-siiuiwozuo-rutameni-dezainagayi-shi-siteiru-tiyotutositakao-efang
  (Part 1's three rules: 上方距離過大の錯視、色の面積効果、重心。)
- @mai_designlabo （まい｜デザイン脳の作り方 / NOGUCHI DESIGN),
  「デザインがしっくりこないときに試す裏技集」 (2026) —
  https://x.com/mai_designlabo/status/2124148025488757089
  (Part 2's twelve moves.)
- @fujikururi, 「スライドの『AIっぽさ』図解」 (2026) —
  https://x.com/fujikururi/status/2124647602448982268
  (Part 3's seven deck-level checks: background discipline, colour
  semantics, accent discipline, one hero per page, structural
  lines, relationship-first cards, page pacing.)
- The symptom mapping, ordering, checks, and guardrails are this
  skill's editorial layer on top of those sources.
