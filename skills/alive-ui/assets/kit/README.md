# Alive UI kit

Working code for the system in `../../references/`. It builds on the **apple-glass** skill's kit
(`~/.claude/skills/apple-glass/assets/kit`, read its README for the lens and materials): the files here either add to
that kit or are newer versions of its files. Where a file exists in both, use this one.

Stack: Next.js (App Router) + React 19, Tailwind CSS v4, shadcn/ui on `radix-ui`. Paths assume `@/` is `src/`.

## Install

1. **Packages:** `motion`, `@number-flow/react`, `sonner`, `next-themes`, `lucide-react`, `class-variance-authority`,
   `radix-ui`, `vaul`, `cmdk`, `tw-animate-css`, and shadcn's `popover`, `dropdown-menu`, `context-menu`, `select`,
   `tooltip`, `kbd` components.
2. **From apple-glass's kit:**
   - `apple-tokens.css`, `liquid-glass.css` → `src/styles/`;
   - `liquid-lens.js`, `liquid-lens.d.ts`, `glass.tsx`, `glass-boot.ts`, `glass-preference.ts` (the glass layer and
     its Clear / Soft / Solid setting);
   - `motion-provider.tsx` (wrap the app in it), `nav-direction.ts` → `src/lib/`;
   - `use-media-query.ts`, `use-async-action.ts` → `src/hooks/`;
   - `drawer.tsx`, `switch.tsx`, `search-field.tsx`, `save-switch.tsx`, `animated-number.tsx`, `compose-shine.tsx`,
     `bottom-nav.tsx` / `nav-tab-row.tsx` (the phone tab bar), `glass-slider.tsx` if needed → `src/components/ui/`.
3. **From this kit:**

| File | Goes to | Gives |
|---|---|---|
| `styles/tokens.css` | merged into `src/app/globals.css` after the imports listed in its header | Colour tokens (light, dark phone, dark desktop), the type scale, radius scale, Increase Contrast, text size, utilities (`surface-card`, `hairline-b`, `hairline-inset`, `scroll-room`, `hit-area`, safe areas) |
| `styles/motion.css` | `src/styles/` | `press` / `press-card` / `press-row`, icons that act, the arrival tint, heatmap fill, Select-mode hairline glide |
| `styles/focus-ring.css` | `src/styles/` (newer) | Keyboard ring: outside on buttons, **inside** on rows, links, tabs and list items so clipping boxes never cut it |
| `styles/page-transitions.css` | `src/styles/` (newer) | Fade-and-rise on desktop, iOS push/pop on phones, theme cross-fade; a rule order lightningcss keeps |
| `lib/motion.ts` | `src/lib/` (newer) | Springs and tweens, plus `EASE_HEIGHT`, `FADE_IN`, `FADE_OUT`, stagger, press scales, `haptic()` |
| `lib/celebrate.ts` | `src/lib/` | `confetti(card)`, `firstCelebration(key)`, `pressedCard()` |
| `hooks/use-online.ts` | `src/hooks/` | Online state without a hydration mismatch |
| `components/motion-kit.tsx` | `src/components/ui/` | `Reveal`, `FadeSwap`, `AutoHeight`, `SwapLabel`, `FadePresence`, `MotionList` / `MotionItem`, `useFirstTime` |
| `components/select-mark.tsx` | `src/components/ui/` | `SelectMark`, `SelectSlot` (grows in from the left), `SelectBadge` (pops on covers) |
| `components/shine.tsx` | `src/components/ui/` | `Shine` (one sweep of light), `useCheerOnce` |
| `components/rolling-number.tsx` | `src/components/ui/` | Numbers that roll (NumberFlow) |
| `components/empty-state.tsx` | `src/components/` | The teaching empty state, `SampleBadge` |
| `components/page-rise.tsx` | `src/components/shell/` | Page sections fading up once per visit; mark the page's scroll box `data-page-scroll` |
| `components/draw-in.tsx` | `src/components/charts/` | `useDrawIn`, `drawLine`, `drawAfter`, `drawBar`, `GrowBar` |
| `components/save-status.tsx` | `src/components/ui/` | "Saving… / Saved / Unsaved changes / Offline · kept on this device" |
| `components/restored-bar.tsx` | `src/components/ui/` | "Restored your unsaved changes · Discard" |
| `components/tip.tsx`, `info-tip.tsx` | `src/components/ui/` | Tips that show for 3 sessions; ⓘ popovers |
| `components/unavailable.tsx` | `src/components/ui/` | Why a control can't run yet, with a button to the fix |
| `components/sonner.tsx` | `src/components/ui/` | Toasts as compact solid pills, top on phones, bottom on desktop |
| `components/button.tsx` | `src/components/ui/` (newer) | Press, `loading` keeps the width, `success` check, 44 px touch area, `xs` sizes |
| `components/check-draw.tsx` | (newer) | The self-drawing check, plus `drawOnMount` |
| `components/responsive-sheet.tsx` | (newer) | Bottom sheet on phones, dialog on desktop; `ConfirmSheet` with `confirmDisabled` and extra content |
| `components/dialog.tsx` | (newer) | The layering note and the unified `radix-ui` import |
| `components/inset-group.tsx` | (newer) | Grouped lists with the type tokens and `press-row` |
| `components/row-actions.tsx` | (newer) | Swipe, ⋯ and right-click row actions, no tracking calls |
| `components/floating-action-bar.tsx` | (newer) | The floating glass bar, with `spacer` |
| `components/glass-segmented.tsx` | (newer) | The segmented control whose counts roll |
| `components/page-transition.tsx` | (newer) | Set `SPLIT_VIEWS` and `EDITORS` for the app |
| `../../scripts/design-guard.mjs` | `scripts/` + run it in `lint` | Fails on side stripes and scroll boxes without room |

4. **Set the brand:** every `ACCENT` value in `tokens.css` (and regenerate the heat ramp in its hue).
5. **Register the text styles with `cn`** (tailwind-merge treats unknown `text-*` classes as colours, so
   `cn("text-footnote", "text-success")` drops the size): extend its class groups with the `text-large-title` …
   `text-caption-2` sizes, and import `cn` from one place.
6. **Layers:** phone drawers z-100, sheets and dialogs z-150, everything that floats out of a control (menus, selects,
   popovers, tooltips) z-200 (edit shadcn's files), toasts and confetti z-300.
7. **Mount once in the shell:** `<Toaster />`, `<PageRise />`, and `<PageTransition>` around the page.

## Notes

- Storage keys use the `alive:` prefix (`alive:tip:*`, `alive:celebrated:*`); rename them for the app if it has its
  own.
- `SaveStatus`, `RestoredBar` and `Tip` take `labels` / `dismissLabel` in English by default; pass translations.
- `RollingNumber` and `RestoredBar` take a `locale`; without one they follow the browser.
