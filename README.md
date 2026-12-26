# design-urawaza

[![CI](https://github.com/nomuman/design-urawaza/actions/workflows/ci.yml/badge.svg)](https://github.com/nomuman/design-urawaza/actions/workflows/ci.yml)

English | [日本語版 README](README.ja.md)

Does this play icon look centred? The three circles have the same diameter. Only the vertical position of the triangle changes.

![A 96 px play control with its triangle at 0, −2 and −4 px from the centre line](examples/play-button.svg)

`design-urawaza` helps an agent compare small changes to spacing, colour and visual weight. Start with a screenshot at the size people will see. Keep the original if the change makes no visible improvement.

Download the [interactive comparison](examples/play-button.html) and open it in a browser. Pick the triangle that looks centred at 96 px, then try 32 px. Turn on **Show centre line** to compare your picks side by side at their actual sizes and see the offsets. **Start over** clears your picks, hides the line and returns to 96 px. The page works offline and keeps no history after reload.

If none feels right, nudge a copy of your pick in **0.5 px steps**. Turn on the centre line to see the offset, then save the adjusted icon as SVG. Each diameter has its own adjustment. Switching A/B/C starts a fresh copy at that size.

Open **Will one SVG work at every size?** to compare scaling one file against keeping your shift constant in pixels. At 96 px a 3 px lift shrinks to just 1 px at 32 px.

## Try it

```sh
npx skills add nomuman/design-urawaza --skill design-urawaza
```

You can also copy the [skill directory](skills/design-urawaza) into your agent's skills folder. Attach a screenshot and try this prompt.

> The play icon seems low at 96 px. Compare the original with a 2 px lift. Keep the hit area fixed. Check the same icon at 32 px before recommending a change.

## What to compare

| Symptom | Change one variable | Check before keeping it |
| --- | --- | --- |
| A label looks low | Shift the glyph up slightly | Does the geometric centre look better in a smaller control? |
| A badge is hard to see | Compare the same colour on a badge and a panel | Can you still read the text in both themes? |
| A headline and photo look unbalanced | Reduce one margin beside the denser block | Does the spacing still work when the title wraps? |

[Four worked examples](examples/optical-adjustments.md) cover these choices. The [full guide](skills/design-urawaza/SKILL.md) adds twelve possible adjustments, a checklist for a slide deck, and nine interaction moves named in craft vocabulary — stagger, overshoot, elevation, shared-element transition, momentum, optimistic UI, Doherty threshold, friction, empty state — each with a starting number and a condition for undoing it. Ask by name, not "make it feel nice": a list that pops in all at once gets a 50 ms stagger; a dead like button gets overshoot inside 0.4 s; a blank loading screen gets a skeleton. If the point of the page is unclear, settle the wording first with [punchline-first](https://github.com/nomuman/punchline-first).

## Sources & credit

The sources below informed the examples, the order of adjustments and the slide checklist.

- Yuichi Hara (CyberAgent), 「美しいUIを作るためにデザイナーが意識
  している ちょっとした考え方」, Speaker Deck —
  https://speakerdeck.com/yuichi_hara7/mei-siiuiwozuo-rutameni-dezainagayi-shi-siteiru-tiyotutositakao-efang
- @mai_designlabo (NOGUCHI DESIGN), 「デザインがしっくりこないときに
  試す裏技集」 — https://x.com/mai_designlabo/status/2124148025488757089
- @fujikururi, 「スライドの『AIっぽさ』図解」 —
  https://x.com/fujikururi/status/2124647602448982268
  (Part 3's deck-level checks, added in 0.2.0)

## License

[MIT](LICENSE)
