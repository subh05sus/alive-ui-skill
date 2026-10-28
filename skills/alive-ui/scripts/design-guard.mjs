#!/usr/bin/env node
/**
 * Design guardrail, run with `npm run lint`: no coloured or thick left/start edge on a card,
 * row or chip. A rounded box with a stripe down one side is the look of generated UI; status reads as a dot, an icon
 * with a word, or a tinted fill instead. Plain 1px dividers between panes and columns stay allowed.
 *
 * Fails on:
 * - a thick or coloured left/start border utility: `border-l-2`, `border-l-[3px]`, `border-l-primary`, `border-s-…`;
 * - a left/start border of any width in the same class string as a `rounded…` utility;
 * - CSS and inline styles that draw the same stripe: `border-left`/`border-inline-start` wider than 1px, an inset
 *   box-shadow offset on x (`inset 3px 0 0 …`), `borderLeft`/`borderInlineStart` style props.
 *
 * And (2026-10-27, after a selected row's outline was cut at the margin twice): anything that scrolls must leave room
 * for what its children draw outside their edges (selection rings, focus rings, glows). A class string with
 * `overflow-auto`/`-scroll` (or the x/y forms) needs `scroll-room`, `scroll-room-content` (the content brings its own
 * padding), `p-…`, or side and top padding (`px-…` with `py-…` or `pt-…`).
 * A line may opt out with `design-guard-ignore: <reason>`; keep that for real exceptions, never for accents.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const SCAN = ["src"];
const EXTENSIONS = /\.(tsx|ts|jsx|js|css|mdx)$/;

// Variant prefixes (`md:`, `data-[x]:`, `group-hover:` …) may sit in front of a utility.
const PREFIX = String.raw`(?:[\w-]+(?:\[[^\]]*\])?:)*`;
// `transparent` is invisible (shadcn's scrollbar track uses it), so it isn't an accent.
const THICK_OR_COLOURED = new RegExp(String.raw`(?<![\w-])${PREFIX}border-(?:l|s)-(?:\[[^\]]+\]|[1-9]\d*|(?!(?:0|transparent)(?![\w-]))[a-z][\w/.-]*)(?![\w-])`);
const ANY_START_BORDER = new RegExp(String.raw`(?<![\w-])${PREFIX}border-(?:l|s)(?![\w-])`);
const ROUNDED = new RegExp(String.raw`(?<![\w-])${PREFIX}rounded(?!-none)(?:-[\w.[\]/-]+)?(?![\w-])`);
const CSS_STRIPE = /border-(?:left|inline-start)(?:-width)?\s*:\s*(?:[2-9]|\d{2,}|0?\.\d*[1-9]\d*rem)|box-shadow\s*:[^;]*inset\s+-?[2-9]\d*px\s+0/i;
const STYLE_PROP = /\bborder(?:Left|InlineStart)(?:Width|Color)?\s*:/;
const STRING = /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/g;
const SCROLLS = new RegExp(String.raw`(?<![\w-])${PREFIX}overflow-(?:[xy]-)?(?:auto|scroll)(?![\w-])`);
const ROOM = new RegExp(String.raw`(?<![\w-])${PREFIX}(?:scroll-room(?:-content)?|p-(?!0(?![\w.]))[\w.[\]-]+)(?![\w-])`);
const SIDE_ROOM = new RegExp(String.raw`(?<![\w-])${PREFIX}px-(?!0(?![\w.]))[\w.[\]-]+(?![\w-])`);
const TOP_ROOM = new RegExp(String.raw`(?<![\w-])${PREFIX}p[yt]-(?!0(?![\w.]))[\w.[\]-]+(?![\w-])`);
const roomy = (literal) => ROOM.test(literal) || (SIDE_ROOM.test(literal) && TOP_ROOM.test(literal));

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (name === "node_modules" || name.startsWith(".")) continue;
    if (statSync(path).isDirectory()) yield* files(path);
    else if (EXTENSIONS.test(name)) yield path;
  }
}

const problems = [];
for (const base of SCAN) {
  for (const file of files(join(ROOT, base))) {
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, index) => {
      if (line.includes("design-guard-ignore")) return;
      const where = `${relative(ROOT, file)}:${index + 1}`;
      if (file.endsWith(".css")) {
        if (CSS_STRIPE.test(line)) problems.push(`${where}  a stripe down one side (border-left / inset shadow)`);
        return;
      }
      if (STYLE_PROP.test(line)) problems.push(`${where}  an inline left border style`);
      for (const [literal] of line.matchAll(STRING)) {
        if (THICK_OR_COLOURED.test(literal)) problems.push(`${where}  a thick or coloured left/start border: ${literal.match(THICK_OR_COLOURED)[0]}`);
        else if (ANY_START_BORDER.test(literal) && ROUNDED.test(literal)) problems.push(`${where}  a left/start border on a rounded box`);
        if (SCROLLS.test(literal) && !roomy(literal)) problems.push(`${where}  a scroll box with no room for rings (add scroll-room, or scroll-room-content when the content brings its own padding)`);
      }
    });
  }
}

if (problems.length > 0) {
  console.error(`design-guard: ${problems.length} problem${problems.length === 1 ? "" : "s"}.`);
  console.error("No coloured edge on cards: a dot, an icon and a word, or a tinted fill instead. No clipped rings: give scroll boxes room.\n");
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log("design-guard: no left-edge accents, every scroll box has room.");
