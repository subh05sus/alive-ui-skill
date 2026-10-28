# Words, accessibility, charts

## Words

- Plain, sentence case, short. Buttons say what happens ("Schedule", "Turn on", "Send to 12"); never "Submit".
- Numbers with units. Recent times relative ("in 2 h", "5 min ago"; clamp the first minute to "just now", since
  next-intl's `useNow()` is the mount time), older ones absolute.
- No jargon or internal names. An error is one plain sentence with the way out.
- Titles plain and one colour.
- Every string goes through the app's i18n; all languages change in the same commit. Generated text never guesses its
  language from an empty field: one helper with the app's language as the fallback.

## Accessibility

- **Focus ring** (`styles/focus-ring.css`): 2px in the ring colour, keyboard only (`:focus-visible`).
  - Buttons keep it outside (2px off).
  - Rows, links, tabs, list items, checkboxes and radios draw it **inside** (`outline-offset: -2px`): they sit flush
    in rounded cards and scroll boxes that clip.
  - One global rule covers every control that removed the browser outline and draws nothing else.
- One `h1` per page, ordered headings, a label on every input, `aria-live` for async results, labels on icons that
  carry meaning, full keyboard paths.
- AA contrast in both themes (foundations.md). Increase Contrast, Reduce Transparency, Reduce Motion and the Text size
  setting are honoured.
- 44 px touch targets (`hit-area`).
- Every chart carries a screen-reader table. Put `sr-only` on a **wrapper div**, never on the `<table>`: a table
  ignores `height: 1px` and stretches its scroll area into empty space.

## Charts and data

- Series colours in a fixed order (accent, blue, green, orange, purple); never cycled or generated. Colour follows the
  entity, never its rank.
- A magnitude ramp in the accent's hue, low → high, validated against the card surface: one hue, monotone lightness,
  visible steps, the low end clearing the surface at 2:1. Zero takes the neutral fill, never a ramp step. Dark mode
  has its own steps. (The dataviz skill's `validate_palette.js --ordinal` checks it.)
- Text wears text tokens, never the series colour. The hover readout shows the value first, the label after.
- Clean ticks: 0 and two or three clean steps; counts step in whole numbers. A recessive grid (`--chart-grid`).
- Areas grow from zero, a 2px line with a dot on the latest value, hover snaps to the nearest point, bar lists filter
  on click.
- One axis per chart. Two measures of different scale → two charts.
