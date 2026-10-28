# Page patterns

## Every page

1. **Header:** the title, one line of description at most, and **one** primary action (an accent capsule). Secondary
   actions in a ⋯ menu. A button with a key shows its keycap on desktop. An ⓘ beside the title opens "Learn more".
   Titles are plain and one colour (no accent word, no coloured full stop).
2. **Summary:** the numbers that need attention now (rolling digits), when the page has any.
3. **View switch:** a segmented control for 2–5 views, with state in the URL.
4. **Filters:** Dub-style chips (field · is · value · ×); F opens the picker, Esc clears; all in the URL.
5. **Sections:** a short header, then rows (icon · title · meta · trailing action) or cards. Tables only for real
   tabular data.
6. **Floating bar:** pagination, which turns into bulk actions when rows are selected (glass, above the tab bar on
   phones).

## Lists and rows

- **Rich rows:** a leading tile or photo, a title, a meta line, a trailing value or action. The whole row is tappable
  (`press-row`) with a quick hover tint on desktop. A flex column holding a `truncate` line needs `min-w-0`.
- **Settings-like lists:** `InsetGroup` (a quiet caption above a rounded inset panel, inset hairlines, an optional
  footnote) with `InsetRow` (52 px minimum, icon tile, label, detail, then a value, a control or a chevron). Content
  lists elsewhere stay flat.
- **Row actions** (`row-actions.tsx`): swipe on touch (right = the positive action, left = remove; past a 72 px
  threshold the action firms up), ⋯ and right-click or long-press everywhere. Destructive actions are red and last.
- **Views of one list:** List (default), Grid (big covers), and any native-like view the domain has, in a toolbar under
  the tabs (search, views, Sort, Select). View and sort are remembered per device.
- **Numbers on every item, in every view**, plus a "▲ 2.1×" badge against the usual once there's enough to compare.
- **Select mode, like Photos:** a Select button shows every checkbox (⌘ or Shift-click works too); a glass action bar
  slides up with the count and the bulk actions. The motion is in motion.md.
- **Dismissible attention items** ("Needs you"): Dismiss clears what's there now, anything new shows again, and Undo
  puts it back. A problem that blocks everything (a lost connection) can't be dismissed.

## Opening an item

**Clicking an item doesn't mean editing it.** Opening shows its overview first: name, a live switch and
**Overview | Edit** tabs on top; then a range (7 d / 30 d / 90 d / all), up to five headline numbers with the change
against the period before, a funnel with the share kept at each step, a per-day chart, then details (who, per item,
links and buttons, timing). New items still open straight in the editor.

## Home as a briefing

- A greeting and one counted line of what matters ("Good evening, Dana" · "2 go out today · 3 need you"), worked out
  from data, no AI.
- Then the latest result beside Up next, Needs you, the last 24 hours beside a growth card, a "best time" card with a
  button to act on it, and recent activity. On the phone, the same order, stacked.
- **"Versus your usual":** the median of the last 10 comparable items at the same age, so one outlier doesn't skew it
  and a young item is never compared with an old one. Checkpoints (1 h / 24 h / 7 d / 30 d) and up to two plain hints
  worked out from the numbers ("Saves are 3× your usual: people keep this one."). Tapping opens a sheet with
  everything.
- **A growth card that's never empty:**
  - the count with today's and this week's change;
  - a bar to the next milestone (10, 25, 50, 100, 250, 500, 1K, 2.5K …) with the date at this pace;
  - a 30-day line, or until there's history, "Your line starts tomorrow" with day dots;
  - a small celebration on the day a milestone is passed.

## Sheets and dialogs

- **`ResponsiveSheet`:** a bottom sheet on phones (radius 28, a 36×5 grabber, safe-area aware), a dialog on desktop
  (`sm` `max-w-sm`, `md` `max-w-lg`, `lg` `max-w-2xl`, `xl` `max-w-4xl`).
  - A footer pinned under the scrolling body holds the actions.
  - `dismissible={false}` while something must finish: no swipe, no outside click, no Escape.
- **`ConfirmSheet`** for consequential actions:
  - it states the consequence, puts a spinner on the confirm button, closes on success and stays open with the error
    on failure;
  - a double tap can't fire twice;
  - `confirmDisabled` plus a typed confirmation field for irreversible ones.
- **Leaving with unsaved changes:** three choices stacked full width like Apple's alerts (Save and leave first, Leave
  without saving, Stay last).
  - In-app links wait for the answer; a reload or closed tab gets the browser's own question.
  - Wrap the router's `Link` and `useRouter` once (Next 16's `<Link onNavigate>` can cancel a navigation) so every
    call site gets the guard.

## Explaining things (Apple-style)

- **ⓘ `InfoTip`** buttons with a popover, explaining one thing in place (it sits above a card's own tap target).
- **`Tip`s** that show for at most three sessions, or until closed.
- **Footnotes** under groups, and a **"Learn more"** sheet per page from an ⓘ beside the title.

## Missing setup

- **Unavailable features stay in place, dimmed**, with one plain line on what's missing and a button to the exact spot
  in Settings that comes back afterwards (`Unavailable`).
- **"Finish setting up"** as a card on the home page and a row at the top of Settings (like iPhone).
- **First-run onboarding, Duolingo-style:** one thing per screen, a progress bar, big choices, a small celebration at
  the end.

## Asking before acting

- When an action could reach people or data the person may not mean, ask with a short sheet.
  - The safe option comes first and is preselected ("From now on only"), beside the bolder ones ("Include the 12
    earlier ones", "Pick which…").
  - When there's nothing to ask about, just do it.
  - If the check behind the question can't run (slow, failed), take the safe option and say so in one line.
- **Checklists with smart ticks:**
  - the likely picks come ticked;
  - things already handled elsewhere start unticked and are marked;
  - things that would do harm twice are locked (a lock icon and a muted chip);
  - a Matching / All filter with counts, Select all / None, and a button that counts ("Send to 12"; "Choose items"
    at 0).

## Editors and previews

- A stepper (what → details → when) with a **live preview that plays like the real thing**: the item rendered as it
  will appear, animating its key moment. Reduced motion shows the finished state, still.
- On a detail page the preview stays pinned while scrolling; enlarge it with CSS `zoom` (corners, text and icons keep
  their proportions) instead of leaving empty space.
- Editors keep everything typed on the device at once and save worth-keeping work to the account (states-feedback.md).
