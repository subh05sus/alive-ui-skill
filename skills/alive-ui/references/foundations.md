# Foundations

Tokens, type, space, layers and utilities. The code is `assets/kit/styles/tokens.css`; the Apple palette underneath is
apple-glass's `apple-tokens.css`. Components use semantic tokens only: no raw hex, no `gray-*`, no `bg-white`.

## Colour tokens

| Token (Tailwind) | Job | Light | Dark, phone | Dark, desktop (≥ 1024 px) |
|---|---|---|---|---|
| `bg-background` | Page base | #F5F5F7 (desktop #FBFBFD) | #000000 | #1E1E1E (macOS content) |
| `bg-card` | Panels, rows, cards | #FFFFFF | #1C1C1E | #262628 |
| `bg-popover` | Menus, popovers, sheets (elevated) | #FFFFFF | #2C2C2E | #323234 |
| `bg-sidebar` | Desktop frame + sidebar | #EDEDF0 (desktop #F2F2F5) | #000000 | #19191A |
| `text-foreground` | Primary label | #000 | #FFF | white / .85 |
| `text-muted-foreground` | Secondary label | rgb(60 60 67 / .8) | rgb(235 235 245 / .66) | white / .6 |
| `text-subtle-foreground` | Hints, chevrons, disabled | Apple label-3 | label-3 | macOS label-3 |
| `bg-fill` · `bg-fill-strong` · `bg-muted` | Control fills, hovers, skeletons | Apple fill 3 · 1 · 4 | dark alphas | same |
| `border-border` | Crisp hairline around cards | black / .08 | white / .08 | macOS separator |
| `--hairline` | iOS separators in lists | Apple separator | Apple separator | |
| `bg-primary` | **ACCENT:** the one primary action, selection | the brand's | same | same |
| `text-primary-text` | **ACCENT as text** (links, active) | a darker shade | a lighter shade | |
| `text-success` · `-warning` · `-destructive` · `-info` | Status, always with a word or glyph | rgb(28 116 49) · rgb(201 52 0) · rgb(215 0 21) · Apple blue | Apple green · orange · rgb(255 97 101) · blue | |
| `chart-1…5` | Series order | accent, blue, green, orange, purple | | |

- **The accent comes from the project's brand.** Two rules:
  - white text on `--primary` must reach 4.5:1 (many brand colours don't; use a deeper shade for the fill, as Apple's
    high-contrast variants do);
  - `--primary-text` must reach 4.5:1 as text on the page and on cards, in both themes.
  
  Set `--ring` (the accent at 55–60%), `--chart-1` and the heat ramp from it too.
- **Why the greys differ from Apple's raw values:**
  - Apple's secondary label (60%) is about 3.2:1 on light backgrounds; 80% keeps the look and reads at 5.3:1 or more.
    Dark uses 66% to clear 4.5:1 on fills.
  - Status colours are darkened in light mode so they read as text on white and on their own tint. Dark destructive is
    Apple's increased-contrast red.
- **Increase Contrast** (`prefers-contrast: more`): borders to 24%, hairlines to 40%, dark muted text to 78%.
- `::selection` is the accent at 28%. `--shadow-card` is a whisper in light and none in dark; `--shadow-pop` lifts
  popovers.
- **Status never by colour alone:** a small dot beside the label, an icon with a word, or a tinted fill
  (`color-mix(in srgb, var(--success) 12%, transparent)`).

## Type

The system font stack (SF on Apple devices; never ship SF as a web font). iOS sizes on phones; from 1024 px the
"comfortable" macOS hierarchy (15 px body). About four sizes per screen; weight and colour separate levels before size
does. `tabular-nums` on any number that changes.

| Utility | Phone | Desktop | Use |
|---|---|---|---|
| `text-large-title` | 34/41 | 30/36 | Page title (phone: collapses into the bar) |
| `text-title-1` | 28/34 | 24/30 | Hero numbers |
| `text-title-2` | 22/28 | 20/25 | Section heroes, sheet titles |
| `text-title-3` | 20/25 | 17/22 | Card titles |
| `text-body` (+ semibold = headline) | 17/22 | 15/20 | Body, row titles |
| `text-callout` | 16/21 | 14/19 | Supporting copy |
| `text-subhead` | 15/20 | 13/18 | Row subtitles, meta |
| `text-footnote` | 13/18 | 12/16 | Group captions, footnotes |
| `text-caption-1` · `-2` | 12/16 · 11/13 | 11/14 · 11/13 | Timestamps, badges, tab labels |

- Titles get slight negative tracking (−0.02em, −0.015em, −0.01em for the three biggest).
- A **Text size** setting (Default 1, Large 1.12, Larger 1.24) multiplies every style through `--text-scale`, set
  before first paint.
- Inputs never go below 16 px on phones (iOS zooms otherwise).
- Section headers: on analytics-style pages a footnote-size, semibold, wide-tracked uppercase muted caption
  ("FUNNEL"); on content pages a footnote-size medium muted label in sentence case ("Performance"). Match the page.

## Space, shape, targets

- **4 px grid:** 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64. The same relationship always gets the same gap.
- **Margins:** 16 px on phones, 24 px inside the desktop page card, 32 px between sections on desktop. Content columns
  max about 1120 px; reading text about 70 characters.
- **Radius scale:** xs 6 · sm 8 · md 10 · lg 12 · xl 16 · 2xl 20 · 3xl 28. Rows 8–10, menus 12, cards 16, sheets and
  dialogs 28. **Capsules** for buttons, chips, segmented controls, search and the tab bar. Nested shapes are
  concentric (inner radius = outer − padding).
- **Targets:** 44 px on touch, 28 px on desktop, never under 20. Small controls grow an invisible `::after` on coarse
  pointers (`hit-area`; built into every button size). Desktop rows 36–40 px, phone rows 44–52 px.

## Layers and materials

```
floating (glass):           phone tab bar · compose button · floating bulk/pagination bar · setup pill
                            toolbar button groups · scrubber thumbs while held · segmented thumb
content (solid):            page card · grouped panels · rows · charts · tables · forms
presented (solid elevated): menus · popovers · tooltips · sheets · dialogs · ⌘K · toasts
```

- **Glass only on what floats.** Never on cards, rows or page backgrounds; never glass on glass (inside a pane use
  fills, the lens, or label colours). Menus, popovers, sheets, dialogs and toasts hold text over busy content, so they
  are solid elevated surfaces.
- **Liquid glass** (apple-glass's `liquid-glass.css` and `glass.tsx`): a blurred, saturated, luminosity-shifted backdrop
  under a translucent tint, a specular hairline brightest along the top edge, a glow under it, a soft deep shadow,
  and on Chromium a real refraction lens at the rim. Variants:
  - regular (default);
  - `clear`: over media only, with a 35% dim;
  - `milky`: bars that hold text;
  - `dense`: typed text;
  - `destructive`: the one coloured glass;
  - `.liquid-lens`: the active-tab thumb;
  - `.liquid-bead`: slider thumbs.
- **It degrades on purpose:** Clear (lens on Chromium) → Soft (frosted, no lens; also under Reduce Transparency) →
  Solid (opaque; also without `backdrop-filter`). Increase Contrast always gets solid with an outline. All three must
  look intentional.
- **Bars:** `.material-bar` for full-width chrome once content slides under it; `.scroll-edge-top/-bottom` fade
  content as it slides under floating glass.
- **No shadows for separation in dark mode:** a lighter surface and hairlines do it.
- **Stacking:** phone drawers z-100, sheets and dialogs z-150, anything that floats out of a control (menus, selects,
  popovers, tooltips) z-200, toasts and confetti z-300.

## Utilities (Tailwind `@utility`)

| Utility | What it does |
|---|---|
| `surface-card` | Card: `bg-card`, 1px `border`, radius 16, `--shadow-card` |
| `hairline-b` | A 0.5px bottom hairline (inset box-shadow) |
| `hairline-inset` | iOS list separator between rows, starting after the icon (`--hairline-inset`, default 56px; animatable through `@property`, so it glides in Select mode) |
| `scroll-room` · `scroll-room-content` | 4px of inner room in a scroll box · a scroll box whose content brings its own padding |
| `hit-area` | 44×44 tap area on touch without changing the look |
| `pl-safe` `pr-safe` `pt-safe` `pb-safe` | Safe-area padding for anything fixed to the screen edges |
| `press` · `press-card` · `press-row` | Press feedback scaled to size (motion.md) |
| `focus-ring` | The 2px keyboard ring, 2px off (buttons) |
