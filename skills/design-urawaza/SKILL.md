---
name: design-urawaza
description: Compare small UI, slide and graphic adjustments through optical alignment, colour area and visual weight, and finish app interactions by naming the move (stagger, overshoot, elevation, shared-element transition, momentum, optimistic UI, Doherty threshold, friction, empty state) with concrete numbers. Use when a layout feels uneven, an icon looks off-centre, or a tap, list, scroll or loading state feels dead. Check the result at the intended size and keep the original when it works better.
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

## Part 2 — Adjust one thing at a time

Pick the row that describes the layout. Keep an unedited copy beside the candidate.

| Symptom | Change to try | When to undo it |
| --- | --- | --- |
| A status colour gets lost | Remove a competing colour from secondary content. | Two states become hard to distinguish. |
| Headings and labels look unrelated | Use the same typeface and keep the difference in weight. | The roles become hard to tell apart. |
| The page looks like a grid of boxes | Remove one divider and group the items with space. | Readers associate an item with the wrong heading. |
| The main figure looks crowded | Widen the margin nearest the figure. | A related caption appears detached. |
| The footer blends into the last section | Set the footer on a solid band. | The footer draws more attention than the conclusion. |
| A new section starts halfway down a page | Test a coloured strip behind its heading. | The strip suggests a new topic within one sequence. |
| Two messages compete | Reduce the size of the supporting claim. | The qualifier becomes hard to read. |
| A diagram has no clear starting point | Mark its first step with a shape. | Readers mistake the shape for another data point. |
| An exception disappears in a repeated pattern | Offset the exception while keeping its label aligned. | The shift resembles a layout error at small widths. |
| A caption lacks context | Place the subject photo behind the caption. | Contrast fails over any part of the crop. |
| A change in intensity is hard to see | Try a gradient in a single hue. | It implies a continuous range where values are discrete. |
| An audience uses two names for the same term | Add its English name beside the local one. | The translation repeats information or forces a bad wrap. |

## Part 3 — Read the slide deck in sequence

View the thumbnails together, then check the densest and sparsest pages at presentation size.

1. **Backgrounds.** A change of background can mark a chapter. Remove the change if it makes two consecutive steps look unrelated.
2. **Colour meanings.** List each colour and its meaning. Reusing red for both risk and a positive outcome can reverse the message.
3. **Emphasis in charts.** Highlight the series that supports the title. Check the legend in grayscale.
4. **Reading order.** Name the first thing to read on each slide. Shrink a competing headline or move a supporting detail next to the claim it qualifies.
5. **Rules.** Check whether a line separates the same kinds of information on adjacent slides. Remove it if spacing does that work.
6. **Grouping.** Equal panels suggest peers. Use an ordered sequence for steps and a shared axis for comparable values.
7. **Pacing.** Identify where the audience needs time to read a chart. Follow it with the decision the chart informs, using the same labels and units.

## Part 4 — Name the interaction move

Parts 1–3 fix how a design looks. An app also fails in how it answers a touch. "Make it feel nice" gives an agent nothing to build; a craft term plus a number does. Try one row, compare against the original interaction, and keep the number only if the symptom goes.

| Symptom | Named move to try | When to undo it |
| --- | --- | --- |
| A list pops in all at once | **Stagger:** cards fade in rising about 12 px, about 50 ms apart. | The last item arrives late enough to feel like loading. Cap the total. |
| A like or favourite tap feels dead | **Overshoot:** shrink to about 0.7× on press, pass the target at about 1.25×, settle at 1× inside about 0.4 s. | The icon draws more attention than the content it marks. |
| A dragged card looks glued to the page | **Elevation:** on grab, deepen the shadow, scale up slightly, leave a translucent placeholder. | The shadow reads as a different state, such as selected or disabled. |
| List to detail feels like a teleport | **Shared-element transition:** the tapped photo expands into the detail photo; back retraces the path. | The two images differ in crop or content, so the connection looks like a glitch. |
| Horizontal scrolling stops dead at finger-lift | **Momentum:** keep sliding after release, decelerate gradually, overshoot slightly and bounce at the edge. Prefer native scroll physics. | Items overshoot their snap points or the bounce fights a nested scroller. |
| Adding an item waits on the server | **Optimistic UI:** insert the row at once with a small sending mark; on failure remove it and give the reason in place. | Failure is common, or the action is payment or otherwise irreversible. Those wait, or get friction. |
| Loading shows a blank screen | **Doherty threshold:** answer within about 0.4 s; if it takes longer, show a skeleton of the layout and swap content in. | The skeleton's shape does not match what arrives, so the swap jumps. |
| Delete is one accidental tap away | **Friction:** only for irreversible actions, require a swipe to confirm instead of a tap. | The action is everyday or undoable. Friction there is just slowness. |
| Zero items is a blank screen | **Empty state:** one line saying what belongs here, plus a centred button to add the first item. | The screen is empty because of an error or a filter. Say that instead, with a way out. |

Order: responsiveness first (optimistic UI, Doherty threshold), then continuity (shared element, momentum), then delight (stagger, overshoot). Friction and empty state are safety nets where the failure happens, not decoration. Respect `prefers-reduced-motion`; motion is a budget, and a stagger that delays content is a loading screen in disguise.

## When to stop

Limit the first pass to two or three changes. Check whether the specific problem survives each edit. Stop when the original concern has been resolved. Describe any trade-off in legibility, interaction or hierarchy.

## Sources

- Yuichi Hara (CyberAgent), 「美しいUIを作るためにデザイナーが意識
  している ちょっとした考え方」, Speaker Deck (2024) —
  https://speakerdeck.com/yuichi_hara7/mei-siiuiwozuo-rutameni-dezainagayi-shi-siteiru-tiyotutositakao-efang
  (Optical alignment, colour area and visual balance in Part 1.)
- @mai_designlabo （まい｜デザイン脳の作り方 / NOGUCHI DESIGN),
  「デザインがしっくりこないときに試す裏技集」 (2026) —
  https://x.com/mai_designlabo/status/2124148025488757089
  (Part 2's twelve moves.)
- @fujikururi, 「スライドの『AIっぽさ』図解」 (2026) —
  https://x.com/fujikururi/status/2124647602448982268
  (The seven slide checks in Part 3.)

Part 4 uses standard interaction vocabulary (stagger, overshoot, optimistic UI and the rest are common craft terms, not one author's coinage). The examples and conditions for undoing a change were written for this guide.
