# Rounds of choices

Every run starts here: the person picks the UI in rounds of multiple-choice questions, each option with an ASCII layout
mock beside it, and only then does the work start. The mocks are the point. People choose faster and better between
pictures than between descriptions.

## Before round 1

1. **Read the project:** the stack, the global stylesheet and tokens, `components/ui`, the pages and routes, and the
   decisions file (`docs/decisions.md`, or whatever the project keeps). Never ask what the decisions file already
   settles; build on it.
2. **Look at the target** if it exists: take screenshots at 390 px and 1440 px when the app runs (or read the page's
   code), and note what's there: layout, components, states, motion, problems against the house rules.
3. **Size the rounds to the job:**

| Target | Rounds |
|---|---|
| A component (a card, a row, a chart) | 1–2 |
| A page | 2–4 |
| An area or flow (settings, onboarding, an editor) | 3–5 |
| The whole app | up to 6 |

## How to ask

- Use **AskUserQuestion**: up to 4 questions a round, 2–4 options each.
- **Every option of a layout question carries a `preview`:** an ASCII mock in a monospace box.
  - Use the project's own nouns and realistic data (its sections, its items, real-looking numbers), never lorem ipsum.
  - Keep each mock within about 42 columns and 16 lines, with every line the same width.
  - Use box-drawing characters (`┌ ─ ┐ │ └ ┘ ├ ┤ ┬ ┴ ╭ ╮ ╰ ╯`) and plain symbols (`›` `+` `o` `●` `○` `[ ]` `▲`),
    no emoji (they break the alignment).
  - Make the difference between options obvious at a glance: same content, different layout.
- For non-layout questions (motion level, celebrations, feedback), the preview is a short ON/OFF list or a tiny strip
  of the moment in question.
- Previews only work on single-select questions. For "which of these" lists use `multiSelect: true` without previews.
- **Recommended option first**, with "(Recommended)" at the end of its label. Its description says why in one line;
  the others say their trade-off in one line.
- One decision per question. Short headers (max 12 characters): "Layout", "Rows", "Motion", "Empty".
- **Round 1 always includes the motion level** (below), unless the decisions file already has it, plus the biggest
  layout question for the target.
- Later rounds build on earlier answers: their mocks show the picked layout with the new variations inside it.

## After each round

- **Write the answers into the decisions file at once**, under a dated heading for this run, with the person's own
  words when they added a note. Follow notes exactly; when a note is unclear, ask about it in the next round.
- When the rounds are done, say the plan in 3–6 lines (what will change, in what order), then **start building**.
  Don't ask "shall I start?": the rounds were the asking.

## Round plans

| Scope | Round 1 | Round 2 | Round 3 | Round 4+ |
|---|---|---|---|---|
| Component | Shape and layout + motion level | States, feedback, words | | |
| Page | Layout and hierarchy + motion level | Rows, cards, views, header actions | States (empty, loading, error) and feedback | Details, words, celebrations |
| Area or flow | Structure (pages vs sheets, steps vs one page) + motion level | Each screen's layout | Rows, controls, views | States, feedback, saving; then words and explanations |
| Whole app | Theme default, density, glass, motion level | Navigation shell (desktop + phone) | Home or dashboard | Lists and detail pages; feedback and saving; celebrations and signature moments |

## The motion question (round 1)

**"How much motion should this have?"**

1. **Alive but calm (Recommended):** everything answers the finger; things travel instead of jumping; delight only
   for earned moments.

   ```
   ON   press on everything tappable
   ON   rows fold away / slide / fade up
   ON   views cross-fade, heights glide
   ON   numbers roll, badges pop
   ON   charts draw in once per visit
   ON   page sections rise in once
   ON   icons act (spin, tilt, nudge)
   ON   check draws, light sweeps
   RARE confetti (big wins only)
   OFF  everything with Reduce Motion
   ```
2. **Subtle:** presses, fades and smooth heights only; no draw-ins, no rising pages, no celebrations.
3. **Feedback only:** presses and state changes (checks, "Saved"); nothing enters or travels.

## Question bank

Starting points, not scripts: rename everything to the project's nouns, drop what the decisions file settles, and
recommend what fits the project's job (the recommendations below are the house defaults).

### Desktop navigation

1. **Sidebar and an inset page card (Recommended):** the sidebar never moves, the page scrolls by itself, ⌘B folds it
   to an icon rail.

   ```
   ┌──────────┬─────────────────────────────┐
   │ Acme    v│ ╭─────────────────────────╮ │
   │ Home     │ │ Projects        [+ New] │ │
   │>Projects │ │ ─────────────────────── │ │
   │ Messages │ │ o Atlas      Live     › │ │
   │ Reports  │ │ o Beacon     Draft    › │ │
   │          │ │ o Cobalt     Live     › │ │
   │ Settings │ ╰─────────────────────────╯ │
   └──────────┴─────────────────────────────┘
   ```
2. **Top bar with tabs:** more width for content, fewer sections fit.

   ```
   ┌────────────────────────────────────────┐
   │ Acme  Home  Projects  Messages   o  ⚙  │
   ├────────────────────────────────────────┤
   │ Projects                       [+ New] │
   │ o Atlas         Live                 › │
   │ o Beacon        Draft                › │
   └────────────────────────────────────────┘
   ```
3. **Icon rail only:** the most room, but every section is a guess until hovered.

   ```
   ┌────┬───────────────────────────────────┐
   │ A  │ Projects                  [+ New] │
   │ H  │ o Atlas         Live            › │
   │>P  │ o Beacon        Draft           › │
   │ M  │                                   │
   │ ⚙  │                                   │
   └────┴───────────────────────────────────┘
   ```

### Phone navigation

1. **Floating glass tab bar (Recommended):** three or four sections plus More, a detached + for the one creating
   action; it shrinks on scroll.

   ```
   ┌──────────────────────┐
   │ Projects             │
   │ o Atlas       Live › │
   │ o Beacon     Draft › │
   │ o Cobalt      Live › │
   │                      │
   │ ╭──────────────╮ ╭─╮ │
   │ │ Home Proj  … │ │+│ │
   │ ╰──────────────╯ ╰─╯ │
   └──────────────────────┘
   ```
2. **Tabs under the title:** good for two or three views of one thing, not for the whole app.

   ```
   ┌──────────────────────┐
   │ Projects          +  │
   │ [ Live ] Drafts  All │
   │ o Atlas       Live › │
   │ o Cobalt      Live › │
   └──────────────────────┘
   ```
3. **A menu button and a drawer:** hides the sections; only for apps with many rarely used ones.

### Page header

1. **Large title that collapses (Recommended):** big on arrival, slides into a frosted bar on scroll (phone); one
   primary action, the rest in ⋯.

   ```
   ┌────────────────────────────────────────┐
   │ Projects                  ⋯  [+ New C] │
   │ 12 live · 3 need you                   │
   │ ────────────────────────────────────── │
   │ o Atlas         Live                 › │
   └────────────────────────────────────────┘
   ```
2. **Compact title row:** denser; for tools people live in all day.

   ```
   ┌────────────────────────────────────────┐
   │ Projects  [Search    ]  ⋯  [+ New]     │
   │ o Atlas         Live                 › │
   │ o Beacon        Draft                › │
   └────────────────────────────────────────┘
   ```
3. **Hero header with a summary:** for a home page or a report, not for lists.

### Lists

1. **Rich rows (Recommended):** a leading tile, a title, a meta line, a trailing value; the whole row presses.

   ```
   ┌────────────────────────────────────────┐
   │ [▣] Atlas                    1,204   › │
   │     Live · updated 2 h ago      ▲ 2.1× │
   │ ────────────────────────────────────── │
   │ [▣] Beacon                     318   › │
   │     Draft · edited yesterday           │
   └────────────────────────────────────────┘
   ```
2. **Cards grid:** when the picture matters most.

   ```
   ┌────────────────────────────────────────┐
   │ ╭──────────╮ ╭──────────╮ ╭──────────╮ │
   │ │  cover   │ │  cover   │ │  cover   │ │
   │ │ Atlas    │ │ Beacon   │ │ Cobalt   │ │
   │ │ 1,204    │ │ 318      │ │ 977      │ │
   │ ╰──────────╯ ╰──────────╯ ╰──────────╯ │
   └────────────────────────────────────────┘
   ```
3. **Table:** only for real tabular data people sort and compare.

### Opening an item

1. **Overview first, Overview | Edit tabs (Recommended):** opening shows what the item did; editing is one tab away.
   New items still open in the editor.

   ```
   ┌────────────────────────────────────────┐
   │ ← Atlas  ● Live  [Overview] Edit   (●) │
   │ 7d [30d] 90d All                       │
   │ ╭──────╮ ╭──────╮ ╭──────╮ ╭──────╮    │
   │ │1,204 │ │ 318  │ │ 42%  │ │ 2.1× │    │
   │ ╰──────╯ ╰──────╯ ╰──────╯ ╰──────╯    │
   │ Funnel ▇▇▇▇▇▇▇▇▇▇ ▇▇▇▇▇▇ ▇▇▇           │
   └────────────────────────────────────────┘
   ```
2. **Inline editing on the page:** fewer clicks, but every visit risks an accidental change.
3. **A side inspector:** keeps the list in view; good on wide screens, cramped on phones.

### Settings

1. **Sidebar and inset groups (Recommended):** like iPhone and Mac settings.

   ```
   ┌────────┬───────────────────────────────┐
   │ General│ GENERAL                       │
   │ Account│ ╭───────────────────────────╮ │
   │ Billing│ │ Name               Dana › │ │
   │ Alerts │ │ Theme              Dark › │ │
   │        │ │ Text size       Default › │ │
   │        │ ╰───────────────────────────╯ │
   └────────┴───────────────────────────────┘
   ```
2. **Tabs across the top:** fine for three or four groups.
3. **One long page:** simplest; hard to find things past a screen or two.

### Home or dashboard

1. **A briefing (Recommended):** a greeting and one counted line of what matters, then cards in order of what needs
   attention.

   ```
   ┌────────────────────────────────────────┐
   │ Good evening, Dana                     │
   │ 2 go out today · 3 need you            │
   │ ╭─────────────────╮ ╭────────────────╮ │
   │ │ Latest  ▲ 2.1×  │ │ Up next        │ │
   │ │ vs your usual   │ │ 14:00 Atlas    │ │
   │ ╰─────────────────╯ ╰────────────────╯ │
   │ ╭────────────────────────────────────╮ │
   │ │ Needs you                        3 │ │
   │ ╰────────────────────────────────────╯ │
   └────────────────────────────────────────┘
   ```
2. **KPI grid and charts:** good for analysts, cold for everyone else.
3. **An activity feed:** shows what happened, not what to do next.

### Editors

1. **A stepper with a live preview (Recommended):** one thing at a time, and the result is always visible.

   ```
   ┌───────────────────────────┬────────────┐
   │ ● Media ─ ○ Text ─ ○ When │ ╭────────╮ │
   │                           │ │preview │ │
   │ Text                      │ │        │ │
   │ ╭───────────────────────╮ │ │ live   │ │
   │ │ Write something…      │ │ │        │ │
   │ ╰───────────────────────╯ │ ╰────────╯ │
   │                  [Next ›] │            │
   └───────────────────────────┴────────────┘
   ```
2. **Sections that fold:** finished sections become a one-line summary with Edit; the current one is open.
3. **One long form:** quickest to build, slowest to finish.

### Empty states

1. **Teach and offer one action (Recommended):** a soft tile, a title, one line, one button.

   ```
   ┌────────────────────────────────────────┐
   │               ╭──────╮                 │
   │               │  ▣   │                 │
   │               ╰──────╯                 │
   │            No projects yet             │
   │    Projects collect everything you     │
   │     plan; start with your first.       │
   │             [+ New project]            │
   └────────────────────────────────────────┘
   ```
2. **Sample data under a "Sample" badge:** shows what it will look like; never reads as real numbers.
3. **Looping ghost cards:** lively, but says less.

### Bulk actions

1. **Select mode and a floating bar (Recommended):** Select shows the circles, which grow in from the left, and a glass
   bar slides up with the count.

   ```
   ┌────────────────────────────────────────┐
   │ Projects                 [Done]        │
   │ ● [▣] Atlas          Live              │
   │ ○ [▣] Beacon         Draft             │
   │ ● [▣] Cobalt         Live              │
   │      ╭──────────────────────────╮      │
   │      │ 2 selected  Pause Delete │      │
   │      ╰──────────────────────────╯      │
   └────────────────────────────────────────┘
   ```
2. **Checkboxes always visible:** faster for heavy users, noisier for everyone.
3. **No bulk actions:** only for short lists.

### Other common questions (preview: a short ON/OFF list or a strip)

- **Feedback:** an inline "Saved ✓" and toasts only for async results (Recommended) · toasts for everything · silent
  saves with a status by the title.
- **Celebrations:** confetti for big wins and a quiet shine for small ones (Recommended) · a shine only · none.
- **Density:** comfortable, 15 px body and 36–40 px rows on desktop (Recommended) · compact, 13 px and 32 px rows.
- **Theme:** dark first with light equal (Recommended) · follow the system · light first.
- **Glass:** on floating controls only (Recommended) · solid everywhere. Never offer glass on cards or rows.
- **Views of one list:** a segmented control (Recommended) · tabs · a dropdown.
- **Filters:** chips in a row (field · is · value · ×) (Recommended for data-heavy lists) · a filter sheet · search only.
- **Explaining things:** ⓘ popovers, tips that show for three sessions and a "Learn more" sheet (Recommended) ·
  footnotes only · none.
- **Risky actions that reach people or data:** a short question with the safe option first (Recommended) · a confirm
  dialog · act, then offer Undo.
