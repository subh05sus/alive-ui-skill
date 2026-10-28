# Gotchas (each one cost a real bug)

## Styling

- **`cn` (tailwind-merge) treats unknown `text-*` classes as colours:** `cn("text-footnote", "text-success")` drops the
  size. Register the custom text styles in its class groups and import `cn` from one place (shadcn's generator may
  write another import).
- **Focus rings drawn outside an element are cut** by any rounded card or scroll box that clips. Rows and list items
  draw theirs inside (`outline-offset: -2px`); scroll boxes get `scroll-room`. The design guard catches scroll boxes
  without room.
- **An `sr-only` table still takes its full height:** a table ignores `height: 1px` and `overflow: hidden`. Put
  `sr-only` on a wrapper div.
- **A flex column holding a `truncate` line needs `min-w-0`,** or the line's full width becomes the row's minimum and
  the page scrolls sideways.
- **shadcn's dropdown item recolours every descendant on focus** (`focus:**:text-accent-foreground`): an icon on a
  coloured tile needs `text-white!`.
- **Floating pieces opened behind sheets:** shadcn's select, menu, popover and tooltip sit at z-50. Put them above the
  sheet layer (z-200 over z-150).
- **SVG marks with rounded corners:** end each edge before the corner, or it folds back into a hook that shows only
  at large sizes. Render marks large before shipping.

## Motion

- **`<Reveal show={x}>` still builds its children when `x` is false:** keep the guard inside,
  `<Reveal show={Boolean(x)}>{x && …}</Reveal>`.
- **Swapping a row's `<Link>` for a `<button>` when Select starts rebuilds the row,** so an `AnimatePresence` inside
  starts with `initial={false}` and nothing animates in. Keep one element.
- **motion's springs animate two keyframes only;** `[1, 1.3, 1]` needs a tween.
- **motion's `useReducedMotion` reads the media query during hydration** and mismatches the server HTML where the first
  render matters. Use a `useSyncExternalStore` hook with a server snapshot.
- **Page sections that rise flashed on landing:** run the rise only on in-app navigation, from a layout effect, before
  paint.
- **A chart's stagger waited on empty bars:** count only drawn bars, cap at 8.
- **A sticky header's IntersectionObserver sentinel** needs a negative top `rootMargin` of the bar's height.

## Data and timing

- **A page runs its server actions one at a time.** A slow action started on mount holds every later one (switches,
  saves). Deadlines on reads people wait on; GET routes for search-as-you-type and for progress polling.
- **Never page an API "while there's a cursor":** stop at an empty page, a repeated cursor or a cap.
- **Long multi-step work in a browser loop stalls silently.** Run it on the server and follow its progress.
- **next-intl's `useNow()` is the mount time:** anything created after the page opened reads "in 10 seconds". Clamp
  the first minute to "just now".
- **A safety net needs the same limits as the thing it backs up:** a background "catch what was missed" job must not
  act on things from before the feature was switched on.

## Next.js and testing

- **An editor that moves itself from `/x/new` to `/x/<id>` with `history.replaceState`** must share one transition
  scope across both paths and must not `router.refresh()` afterwards.
- **A value exported from a `"use client"` module** is a client reference in a server component: constants both sides
  need live in a plain module.
- **The dev server can serve stale code:** a newly `@import`ed CSS file, a new export ("x is not a function") or a
  lost server action ("reading 'apply'") after edits means restarting `next dev`, and clearing `.next/dev` if that
  doesn't help, before chasing a bug.
- **In browser tests, `document.body.textContent` includes the RSC payload** (every translated string): use
  `innerText`. A once-only moment on the landing page plays during the sign-in redirect; land tests elsewhere.
- **Radix menus eat letter keys for typeahead:** handle `onKeyDown` on the content and `preventDefault()` to make the
  shortcuts shown in a menu work.
