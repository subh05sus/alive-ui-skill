# States, feedback and saving

## Every state is designed

| State | How it looks |
|---|---|
| Loading | Skeletons shaped like the real content, a gentle pulse (no shimmer sweep), shown only after 150 ms so fast loads never flash them. A refetch (a new range, a tab) dims the content to 60–70% with a 150 ms fade |
| Empty | `EmptyState`: a 56 px soft tile (fill + 1px ring) with a glyph, a 17 px semibold title, one line, one action. An earned empty ("all caught up") draws a check instead of the glyph |
| Filtered empty | "Nothing matches" + Clear filters (Esc) |
| Error | One plain sentence + Retry; details go to the log, never on screen |
| Slow | Say so: "The service is slow to answer right now. Try again in a minute." Any read the person waits on gets a deadline (about 12 s) |
| Not connected | Sample data under a clear **Sample** badge (`SampleBadge`), with "Connect" as the action; never shown as real numbers |
| Partial | What there is, plus a footnote naming what's missing ("Stats arrive within 48 h") |
| Limits | A meter ("612 of 750 this hour", turning rose at 90%), explained in words |
| Offline | An installed app shows its own page and reloads when the connection is back; editors say "Offline · kept on this device" |
| Unavailable | Dimmed in place + one line + a button to the fix (patterns.md) |

Check long text, huge numbers, zero items and a thousand items for every list.

## Feedback

- **Buttons** (`button.tsx` + apple-glass's `useAsyncAction`):
  - `loading` swaps the content for a spinner and keeps the exact width (disabled, not dimmed);
  - `success` pops a check for about 1.2 s;
  - repeat calls are ignored while one is in flight, so a double tap never fires twice.
- **Toggles that save** (`SaveSwitch`, iOS Settings): the switch moves at once and a quiet "Saved ✓" fades in beside
  it, then out. On failure it slides back and says so inline. No toast, no Save button.
- **Toasts** (`sonner.tsx`): Apple's compact pill on a solid elevated surface, one icon, one short line, an optional
  action. Top centre on phones, bottom centre on desktop.
  - Only for async results; validation stays inline.
  - Undo for reversible actions, as a toast action and in an activity log.
- **An activity log with Undo** for anything the person, the app or an assistant changed.

## Saving and drafts

- **Everything typed is kept at once on the device** (IndexedDB), and work worth keeping also saves to the account.
- `SaveStatus` sits by the title: "Saving…", "Saved", "Unsaved changes" (editors with a Save button), or "Offline ·
  kept on this device".
- After a reload or a crash, `RestoredBar`: "Restored your unsaved changes from 5 minutes ago · Discard".
- Editors with a Save button ask before leaving (patterns.md). Anything live never changes until Save.

## Freshness

- A page opened in the last 30 seconds comes back instantly from the client cache.
- Any change updates every page that shows it.
- Outside data (messages, stats) refreshes when the tab comes back into focus; an inbox-like page checks about every
  20 s while it's on screen.

## Long work

- **Multi-step work runs on the server** (a background job or workflow) and the page only follows its progress. A loop
  in the browser stalls silently when the tab is backgrounded, an action is queued or one step fails.
- Each item says where it is: In line, Working…, its result, or why it failed in plain words with Try again.
  One failure never stops the others; leaving, reloading or switching devices never loses anything.
- **A page runs its server actions one at a time** (Next.js queues them per client). A slow action started on mount
  holds every later one (switches, saves). Give reads the person waits on a deadline and an honest "slow" answer; put
  search-as-you-type on a GET route with an AbortController per keystroke; follow progress through a GET route, not
  through actions.
- Paging an external API never runs "while there's a cursor": stop at an empty page, a repeated cursor or a cap.
