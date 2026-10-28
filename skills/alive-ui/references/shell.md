# The shell and navigation

The phone is iOS and the desktop is macOS: one set of tokens and components, two shells. The shell switches at
768 px (the tab bar below it, the sidebar from it); the macOS type scale starts at 1024 px.

## Desktop (≥ 768 px)

- **Frame:** `bg-sidebar`. The **sidebar** sits flush on it:
  - 248 px, collapsible to a 56 px icon rail with ⌘B;
  - the account or workspace switcher on top, then the sections, then search and Settings at the bottom;
  - rows 32 px, 16–18 px icons, an 8 px radius selection fill.
- **Each section icon has its own hover pose** (300 ms, `ease-out-apple`, off with Reduce Motion): home lifts, a
  calendar tilts −8°, a lightbulb lifts and tilts, a media icon tilts −12°, an inbox drops, a bolt grows and tilts,
  people grow, a chart grows taller, a link turns −45°, Settings turns 90°, search tilts.
- **The page is an inset card** (Dub's shell): 8 px from the frame, radius 12, `bg-background`, a hairline border. It
  scrolls by itself (mark it `data-page-scroll`), so the sidebar never moves.

## Phone (< 768 px)

- A black base, and a **large title** at the top of the content. As it slides under the top bar, a small title fades
  up into the bar and the bar's material comes on; back at the top, the big one returns (iOS). The sticky bar's
  IntersectionObserver sentinel needs `rootMargin: -<bar height>px` at the top, or content slides under a still-clear
  bar.
- A **floating glass tab bar:** three or four sections plus More, with a detached accent **+** for the one creating
  action.
  - 62 px tall, 16 px from the sides.
  - It shrinks to icons (50 px) when scrolling down; the top 40 px always shows it full.
  - It publishes its live height as `--tabbar-live-h` for anything that sits above it.
  - A glass lens slides to the current tab.
  - Base: apple-glass's `bottom-nav.tsx`.
- **More** opens a sheet of rows with iOS-Settings-style coloured icon tiles (29 px, radius 7, white glyph). Each
  section keeps one Apple system colour everywhere it shows a tile.
- Sheets come up from the bottom; toasts appear at the top (the tab bar owns the bottom).

## Account menu

The person on top, like a Mac or Chrome profile menu: photo, name and email as a header. Then the workspaces or
accounts (photo, name, a check on the current one) and Add, then Settings and Sign out. Wide, Apple-height rows, with
icons lined up with the photos.

## Create menu

One **+ Create** reachable everywhere: the page header's primary button, the sidebar's first row, ⌘K, and the phone's
+ (as a sheet). Items have coloured icon tiles and keycaps, and their keys work while the menu is open. **Continue**
on top lists the last unfinished work.

## ⌘K palette

Spotlight-like: centred near the top, a solid elevated surface, keyboard first. Go anywhere, run any action, find
items in the current workspace.
- Typing an action's exact shortcut ("c", "g p") puts it first, so Return runs it.
- Server results always show above matching pages; cmdk needs a custom `filter` for that, and a controlled `value` to
  highlight the first one.

## Keyboard (desktop)

| Key | Does |
|---|---|
| ⌘K | Palette |
| ⌘B | Sidebar ↔ icon rail |
| C (and one letter per create action) | New item |
| G then a letter | Go to a section (G then , for Settings; ⌘, where the browser allows) |
| / | Search (or the palette) |
| F | Filter |
| E · D · X | Edit, duplicate, delete the hovered or selected row |
| ⌘↵ | Send or save in a composer |
| ⌘Z | Undo the last reversible action |
| Esc | Close, then clear the selection, then clear the filters |
| D · W · T · M | Date presets (24 h, 7 d, 30 d, this month) on analytics |
| ? | List every key |

- **Every key shows as a keycap** (`kbd`) where its action lives: buttons, menus, the palette. Nothing is hidden.
- Keys are ignored while typing. One registry for all of them.
- Radix menus eat letter keys for typeahead: to make a menu's shortcuts work while it's open, handle `onKeyDown` on
  the menu content and `preventDefault()`.

## Page transitions (View Transitions API)

- Only the page moves; the shell (sidebar, header, tab bar) is never captured.
- **Desktop:** the old page fades out (120 ms, ease-in), the new one rises 8 px and fades in (220 ms).
- **Phone:** an iOS push for drill-downs and a pop for back, picked from `html[data-nav]` (apple-glass's
  `nav-direction.ts`).
  - Push: the new page slides in from the right while the old one moves −28% and dims to 94%, 380 ms
    `cubic-bezier(0.32,0.72,0,1)`.
  - Pop: 340 ms.
  - Tab-to-tab changes in place.
- **Theme and text-size switches** cross-fade the whole page once (280 ms).
- `page-transition.tsx`: list the sections that keep their own sidebar on larger screens (`SPLIT_VIEWS`, e.g.
  Settings), and the editors that move themselves from `/x/new` to `/x/<id>` with `history.replaceState`
  (`EDITORS`). An editor like that never calls `router.refresh()` afterwards; it would swap in the detail page's
  skeleton.
