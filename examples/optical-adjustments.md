# Worked examples — Part 1 perception rules

## 1. The play button that "sinks"

A 96px circular play button on a video thumbnail, icon placed with
flexbox `center`. It looks low.

- Numeric centre: icon offset 0.
- Fix (Rule 1): shift the icon up 3–4px (about 4% of the container).
  Nothing else changes; the sinking feeling disappears.

## 2. One green, two sizes

A brand green `#298737` is used for a full-width header band and for
a small "Today" badge. In the band it looks right; in the badge it
looks dull and slightly dark.

- Fix (Rule 2): keep the large-area value, and give the badge a
  tuned, slightly deeper/brighter sibling (in the original practice
  example, the pair was #237B31 / #298737). Two hex values, one
  perceived colour.

## 3. Centred by numbers, pulled to the left

A hero block: photo on the left, headline + paragraph on the right,
margins exactly equal (193px / 193px). It still looks left-heavy,
because the photo is dark and dense while the text is sparse.

- Fix (Rule 3): don't touch the arithmetic — rebalance the weight.
  Give the text side more room (or the photo side less) until the
  centre of gravity *looks* centred. The final numbers will be
  unequal, and that is the point.

## 4. The badge text that sits low

White text inside a pill badge, padding 8px top / 8px bottom.
The text looks like it is sliding down.

- Fix (Rule 1): padding 7px top / 9px bottom. Same total height,
  visually centred.
