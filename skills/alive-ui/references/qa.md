# QA

Effort stays proportional: a small tweak (a style, a word, one control) gets one fast check on the touched files
(type-check or lint) and a one-line note of what wasn't run. Page-level or app-level work gets the full list.

## Full list (pages, areas, the whole app)

- Type-check, lint (with the design guard), tests.
- Screenshots at **390 px and 1440 px, dark and light**, with realistic data, and **look at them**. When the app has a
  glass setting, also Clear, Soft and Solid; plus Reduce Motion and Increase Contrast.
- Every state in states-feedback.md: loading, empty, filtered empty, error, slow, offline, partial, long text, huge
  numbers, zero and a thousand items.
- Tab through the page: no ring cut at a margin (the first and last items of every scroll box, selected and focused),
  no sideways scroll at 390 px, every action reachable by keyboard.
- Motion at the level the decisions file records: presses answer within 100 ms, nothing jumps, nothing waits for an
  animation, Reduce Motion leaves a calm, complete page.
- apple-glass's shoot audit (`scripts/shoot.mjs --audit`, local or test hosts only): no off-grid spacing, no small
  targets, no tiny text, no glass on glass, no sideways scroll.
- Never send real messages, posts or payments from QA. Open sheets and pickers; never press Send on a real account.

## The house rules, checked

- No coloured or thick edge down one side of a card, row, chip or callout (the guard fails on it).
- No ring, outline or glow cut at a margin (the guard fails on scroll boxes without room).
- Glass only on floating controls; menus, popovers, sheets and toasts solid.
- One primary action per screen; plain one-colour titles; tokens only.
