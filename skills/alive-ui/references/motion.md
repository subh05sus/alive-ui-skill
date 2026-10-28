# Motion and micro-interactions

Motion explains cause and effect: what appeared, where it went, what changed. Everything tappable answers the finger;
nothing jumps; delight is saved for earned moments. Nobody ever waits for an animation.

## What each motion level builds

The level is picked in round 1 (choice-rounds.md) and recorded in the decisions file.

| Piece | Alive but calm | Subtle | Feedback only |
|---|---|---|---|
| Press on everything tappable, hover tints | ✓ | ✓ | ✓ |
| Self-drawing checks, Saved ✓, button spinner → check | ✓ | ✓ | ✓ |
| Heights that glide (`Reveal`, `AutoHeight`), cross-fades (`FadeSwap`) | ✓ | ✓ | |
| Lists whose rows travel (`MotionList`), Select mode gliding | ✓ | ✓ (fades, no stagger) | |
| Numbers that roll, badges that pop | ✓ | ✓ | |
| Page sections rising in, charts drawing in | ✓ | | |
| Icons acting out their job, sidebar hover poses | ✓ | | |
| Live arrivals with a tint | ✓ | | |
| Quiet shine; confetti for big wins | ✓ | | |
| Page transitions (fade-and-rise, iOS push/pop) | ✓ | ✓ (fade only) | |

Reduce Motion always wins: opacity only, whatever the level.

## Tokens (`assets/kit/lib/motion.ts`)

| Token | Value | Use |
|---|---|---|
| `SPRING_SNAPPY` | spring 520 / 40 (≈200 ms) | Taps, toggles, small state changes |
| `SPRING_DEFAULT` | spring 380 / 38 (≈300 ms) | Panels, sheets, cards, list rows |
| `SPRING_PAGE` | spring 300 / 34 (≈350 ms, no overshoot) | Full-screen pushes and pops |
| `SPRING_REWARD` | spring 320 / 22 (damping ratio ≈0.6) | Earned moments only |
| `EASE_EXIT` | tween 160 ms `[0.4,0,1,1]` | Exits, about two thirds of the entrance |
| `EASE_HEIGHT` | tween 280 ms `[0.23,1,0.32,1]` | Heights opening and closing in the flow |
| `FADE_IN` · `FADE_OUT` | 150 ms `[0.2,0,0,1]` · 100 ms `[0.4,0,1,1]` | Cross-fades |
| `--ease-out-apple` | `cubic-bezier(0.2, 0, 0, 1)` | CSS transitions |
| `STAGGER` · `STAGGER_CAP` | 40 ms · 8 items | Staggered entrances never drag |
| `PRESS_SCALE` · `PRESS_SCALE_ICON` | 0.97 · 0.9 | Press feedback |
| `haptic()` | selection 4 ms · tick 8 ms · success [8,40,12] · warning [12,60,12] | Android only (iOS Safari has no vibration API) |

## Timing

| What | How |
|---|---|
| Hover and press colour | 75 ms; hover only where hover exists |
| Chevrons, chips, toolbars | 100–150 ms `ease-out-apple` |
| Popovers and menus | Scale 0.96 → 1 + fade from the trigger, 150 ms in, 100 ms out |
| Taps and toggles | `SPRING_SNAPPY` |
| Panels, sheets | `SPRING_DEFAULT` |
| Pages | iOS push/pop on phones, a short fade-and-rise on desktop; tabs switch in place |
| Lists | 40 ms stagger (max 8); heights on `EASE_HEIGHT` |
| Exits | 160 ms ease-in, always faster than entrances |
| Earned moments | `SPRING_REWARD` |

## The motion kit (`components/motion-kit.tsx`)

- **`Reveal show gap side`:** something opening in the flow (a hint, an error, a "2 selected" line). Height and fade,
  the parent's flex gap folded in, so nothing below jumps; clipped only while moving, so rings inside are never cut.
  Its children are built even when hidden, so keep the guard inside: `<Reveal show={Boolean(x)}>{x && …}</Reveal>`.
- **`FadeSwap swapKey smooth`:** one view cross-fading into another (List ↔ Grid, about 150 ms). The old view leaves
  the flow at once; `smooth` lets the height follow too, for small swaps in the flow (a button ↔ its field).
- **`AutoHeight`:** a container whose height follows its content smoothly (ResizeObserver), clipping only while it
  moves.
- **`SwapLabel first second showSecond`:** two labels in one place (Select ↔ Done); the control keeps the wider width,
  so nothing beside it moves; only the shown one is read out.
- **`FadePresence`:** fades and scales (0.92 → 1) in place with its space kept (a row's switch appearing).
- **`MotionList` / `MotionItem`:** lists whose rows travel.
  - A leaving row folds away (height to 0), or pops (scale 0.9) in grids, and the rest slide into place.
  - A sort slides each row to its new place (`layout="position"`).
  - Rows that come with a new tab or search (`scope`) fade up 6 px, 40 ms apart (max 8).
  - A row that arrives on its own (a new message, a refresh) slides in from its edge with a 12% accent tint that fades
    over 2 s.
  - Only what's on screen travels.
- **`useFirstTime(key)`:** true the first time something mounts in a visit (once-per-visit animations).

## Select mode (`components/select-mark.tsx`)

- **`SelectSlot`:** the round checkbox grows in from the left at the start of each row (width 0 → 22 px, the row's gap
  folded in) and the cover and text glide over with it; Done plays it backwards. Inset hairlines glide too
  (`--hairline-inset` registered with `@property`, 220 ms, class `select-glide`).
- **`SelectBadge`:** on covers (grids) the checkbox pops in at the corner (scale 0.6 → 1) on a dark frosted disc.
- **`SelectMark`:** a ring, then a disc that draws its check (`CheckDraw`).
- Select ↔ Done swap with `SwapLabel`; the "2 selected" line opens with `Reveal`; the bulk bar slides up.
- Keep each row the same element when Select starts (a link that becomes a checkbox). Swapping a `<Link>` for a
  `<button>` rebuilds the row, and nothing inside it animates in.

## Press (`styles/motion.css`)

Everything tappable presses in and springs back, scaled to its size:
- `press` 0.97 for tiles, chips and buttons;
- `press-card` 0.98;
- `press-row` 0.992.

Press in 80 ms, release 160 ms on `ease-out-apple`. Buttons have it built in (`active:scale-[0.97]`). Nothing moves on
its own; Reduce Motion drops the scale.

## Icons that act out what they do (`styles/motion.css`)

On hover (hover-capable devices) or press (touch), once. Buttons and menu items only: never checkboxes, switches,
tabs, radios, options, disabled controls, or icons that already animate. Keyed off lucide's class names:

| Icon | Act |
|---|---|
| refresh / rotate | spins 360°, 550 ms |
| trash | tilts −14° then 8°, 380 ms |
| send | nudges 3 px right and 1 px up, 320 ms |
| plus | turns 90°, 300 ms |
| copy / share / download | pops to 1.2×, 300 ms |
| bell | rings (14°, −12°, 8°, −4°) from the top, 600 ms |
| search | tilts −14°, 360 ms |

## Pages, titles, bars, controls

- **`PageRise`:** a page's outermost sections and cards fade up 6 px, 40 ms apart (max 8), the first time the page
  opens in a visit, in under 400 ms and clickable at once.
  - It runs only on in-app navigation, and starts in a layout effect before paint, so nothing shows and then vanishes.
  - Content that streams in during the first 10 s rises too; anything already on screen stays still.
- **Phone large title** collapses into the bar (shell.md). **Tab bar:** a glass lens slides between tabs; the bar
  shrinks on scroll.
- **Segmented control:** the track is a soft fill and only the thumb is glass, a lens that springs to the chosen option
  and swells slightly as it lands. Counts beside labels roll.
- **The + compose button** (apple-glass's `ShineWobble`): on a signal the glass squishes like a droplet and springs
  back, a band of light sweeps across, and a bloom with a faint rainbow fringe expands from the centre.

## Charts draw in (`components/draw-in.tsx`)

Once per visit, when the chart scrolls into view, never on a refresh:
- lines draw left to right (about 600 ms), then washes and markers fade or pop in;
- bars grow up from the baseline 40 ms apart, counting only drawn bars and capped at 8 (zero bars don't delay the
  rest);
- funnel steps fill to their percent one by one; later changes slide to the new width;
- heatmaps fill column by column (14 ms per column + 18 ms per row, cells from scale 0.6).

Reduce Motion: a fade.

## Numbers

- **`RollingNumber`** (NumberFlow): stats roll to their new value, server pages too.
- **`AnimatedNumber`** (apple-glass): an odometer that rolls up or down; `showDelta` floats a "+N" that rises and fades
  when the value goes up (never on first render). **`CountUp`** counts once, decelerating, for a result revealed once.
- Badges pop when their count goes up. `tabular-nums` everywhere numbers change.

## Checks and celebrations

- **`CheckDraw`:** the disc scales in (`SPRING_SNAPPY`, from 0.4), then the tick strokes across it (220 ms, 80 ms
  later). It animates only when `checked` changes; `drawOnMount` makes it celebrate the moment it appears (all caught
  up, a task done).
- **Big wins get confetti** (`lib/celebrate.ts`, `confetti(card)`): a first launch, a milestone passed, a big win.
  - About 1.2 s; 70 pieces (rectangles and dots) in Apple's system colours, thrown up from the card that was pressed
    (`pressedCard()`).
  - Gravity and drag run in 60 fps units (a 120 Hz screen doesn't throw twice as fast); it fades over the last 40%.
- **Everything else gets a quiet shine** (`Shine`): one band of light sweeping across the card (0.9 s), with a drawn
  check. For a task done, all caught up, a result that beats twice the usual.
- **Never twice:** `firstCelebration(key)` and `useCheerOnce` remember each moment on the device. Nothing plays with
  Reduce Motion.

## Live updates

New rows slide in with a soft accent tint that fades over 2 s; numbers roll; badges pop. Nothing moves on its own
otherwise.

## Rules

- **Reduce Motion, app-wide:** apple-glass's `MotionProvider` (`<MotionConfig reducedMotion="user">`) keeps opacity and
  drops travel. CSS utilities drop their scale, view transitions are off, heights snap, celebrations don't play.
- Where the first render must match the server, use a `useSyncExternalStore` media-query hook with a server snapshot
  (apple-glass's `useMediaQuery`), not motion's `useReducedMotion`, or hydration mismatches.
- Clip (`overflow: hidden`) only while something moves, so rings inside are never cut.
- motion's springs animate between two keyframes only; `[1, 1.3, 1]` needs a tween.
- Exits are shorter than entrances; content is clickable while it rises.
