---
name: alive-ui
description: Make a product's interface feel alive and app-like in its own brand. Apple's materials, type and springs on the floating layer, crisp product surfaces (an inset page card, rich rows, keycaps, rolling numbers), every state designed, honest instant feedback, and a calm kit of micro-interactions (presses, rows that travel, heights that glide, self-drawing checks, charts that draw in, pages that rise, icons that act, quiet celebrations). Every run starts with rounds of multiple-choice questions with ASCII layout mocks, then builds with bundled working code (React, Tailwind v4, shadcn, motion) on top of the apple-glass kit. Use it when someone types /alive, asks to make an app, page or component feel alive or more polished, add micro-interactions or small animations, make it feel like an app, design or redesign a page's UI, or bring in a product design system, in any project.
---

# Alive UI

A complete product UI system, ready to bring into any web app:
- Apple's materials, type and springs (through the **apple-glass** skill's kit);
- crisp product surfaces: an inset page card, rich rows, a keycap for every action, rolling numbers;
- every state designed, and feedback that is instant and honest;
- a kit of micro-interactions that make the interface feel alive while staying calm.

**The project keeps its own brand** (accent colour, logo, words); this system brings the structure, the feel and the
code.

## A run

1. **Read the project.** The stack, the global stylesheet and tokens, `components/ui`, the pages and routes, and its
   decisions file (`docs/decisions.md` or similar; create one if there's none). Never ask what that file already
   settles. When the project has its own design system, extend it rather than fork it. The bundled code is React,
   Tailwind v4, shadcn and motion; on another stack, carry over the values and patterns and rewrite the code.
2. **Pick the target** from the request: a component, a page, an area, or the whole app. With no target (a bare
   `/alive`), ask what to work on first: one question listing the pages and areas found, plus "The whole app".
3. **Run the rounds of choices** (`references/choice-rounds.md`).
   - Size them to the job: 1–2 rounds for a component, 2–4 for a page, up to 6 for the app; up to 4 questions a
     round.
   - Every layout option carries an ASCII mock in its preview, and the recommended option comes first.
   - **Round 1 always asks the motion level.**
   - Write each round's answers into the decisions file at once.
   - Then say the plan in a few lines and **start building**. The rounds were the asking.
4. **Build, in this order:**
   1. **Foundations, once per project:**
      - the tokens with the brand's accent, the type scale and utilities;
      - motion, focus-ring and page-transition styles, and the layers;
      - `cn` text styles and the motion provider;
      - **the design guard in the project's lint**.
      
      See `assets/kit/README.md` and `references/foundations.md`.
   2. **The shell**, when it's in scope (`references/shell.md`).
   3. **The target:** page anatomy and patterns (`references/patterns.md`), every state, feedback and saving
      (`references/states-feedback.md`).
   4. **Motion at the chosen level** (`references/motion.md`, the level table first).
   5. **Words and accessibility** (`references/words-access-data.md`).
   
   Reuse the kit's components over new ones; one component per job. Commit after each finished step when the
   project works that way, and keep its docs current.
5. **QA**, proportional to the change (`references/qa.md`). Read `references/gotchas.md` before building anything
   with lists, sheets, motion or server actions.
6. **Report:** what changed and where, screenshots of each page touched, what wasn't run, and the decisions recorded.

## House rules (every build)

- **Never a coloured or thick edge down one side of a card, row, chip or callout** (`border-l-4`, `border-s-*`, a 1px
  start border on a rounded box, an inset-shadow stripe, an absolute accent bar). It reads as generated UI. Show
  status with a small dot beside the label, an icon with a word, or a tinted fill. Plain 1px dividers between panes are
  fine.
- **Never let an outline, ring or glow get cut off at a margin.** Scroll boxes get inner room (`scroll-room`), and
  rows, links and tabs draw their focus ring inside. Check the first and last items, selected and focused.
- The design guard (`scripts/design-guard.mjs`, run by lint) enforces both. Never silence it for an accent; fix the
  design.
- **Glass only on what floats** (tab bar, floating buttons and bars, the segmented thumb). Content is solid; menus,
  popovers, sheets, dialogs and toasts are solid elevated surfaces. Never glass on glass.
- **One primary action per screen.** Titles plain and one colour.
- **Tokens only:** no raw hex, no `gray-*`, no `bg-white`. Dark mode is its own palette (black base on phones, graphite
  on desktop), never an inverted light theme.
- **Every state is designed:** loading, empty, filtered empty, error, slow, offline, partial, sample data.
- **Calm motion:** short, spring-like, tied to cause and effect. Exits faster than entrances, nobody waits for an
  animation, celebrations rare and never repeated. Reduce Motion keeps only fades.
- **Opening an item shows it; editing is a tab away** (Overview | Edit).
- **Plain words:** sentence case, verbs on buttons, numbers with units, relative recent times.

## References

| Read | When |
|---|---|
| `references/choice-rounds.md` | Every run, before the first question: how to ask, round plans, the motion question, a bank of questions with mocks |
| `references/foundations.md` | Tokens, type, space, shapes, targets, layers, glass, utilities |
| `references/shell.md` | Sidebar, tab bar, large titles, account and Create menus, ⌘K, the keyboard map, page transitions |
| `references/patterns.md` | Page anatomy, lists and rows, Select mode, opening an item, the home briefing, sheets, explanations, missing setup, asking before acting, editors with live previews |
| `references/states-feedback.md` | Every state, buttons, saving switches, drafts, toasts, undo, freshness, long work, server-action queues |
| `references/motion.md` | The motion levels, tokens and timing, the motion kit, Select mode, press, icons, page rise, charts, numbers, celebrations |
| `references/words-access-data.md` | Words, focus rings, accessibility, charts and data colours |
| `references/gotchas.md` | Bugs this system already hit, and their fixes |
| `references/qa.md` | Checks before calling it done, and the house rules checklist |
| `assets/kit/README.md` | Installing the bundled code and what each file gives |

## With other skills

- **apple-glass** is the base: its kit supplies the glass layer, the lens, the Apple palette, the motion provider,
  the tab bar and more. Read its references for materials and Apple components.
- **design-sense** holds the principles behind this system; this skill applies them concretely.
- **dataviz**, when building charts: its validator checks the palette and the ramp.
