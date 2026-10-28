"use client";

import { Lightbulb, X } from "lucide-react";
import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import { Reveal } from "@/components/ui/motion-kit";

/** A tip shows in this many sessions at most, or until it's closed. */
const SESSIONS = 3;

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return "closed";
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // No storage (a private window): the tip just won't come back.
  }
};
const noSubscription = () => () => {};
/** Tips already counted in this session: moving between pages doesn't use up their sessions. */
const counted = new Set<string>();

/**
 * A TipKit-style tip: one short thing worth knowing about the page, closable, gone after a few sessions. It opens and
 * folds away in the flow; `gap` is the column's gap after it (tips come first on a page).
 */
export function Tip({
  id,
  title,
  children,
  gap = 16,
  dismissLabel = "Dismiss the tip",
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  gap?: number;
  dismissLabel?: string;
  className?: string;
}) {
  const key = `alive:tip:${id}`;
  // The server can't know: it renders nothing, and the browser decides after hydrating.
  const stored = useSyncExternalStore(noSubscription, () => read(key), () => "closed");
  const [closed, setClosed] = useState(false);
  const sessions = stored === "closed" ? Number.POSITIVE_INFINITY : Number(stored ?? 0) - (counted.has(key) ? 1 : 0);
  const shown = !closed && sessions < SESSIONS;

  useEffect(() => {
    if (!shown || counted.has(key)) return;
    counted.add(key);
    write(key, String(sessions + 1));
  }, [key, shown, sessions]);

  return (
    <Reveal show={shown} gap={gap} side="after" className={className}>
      <div role="note" className="surface-card flex items-start gap-3 p-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[var(--apple-yellow)] text-black/85" aria-hidden>
          <Lightbulb className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-subhead font-semibold">{title}</p>
          <p className="text-footnote text-muted-foreground">{children}</p>
        </div>
        <button
          type="button"
          aria-label={dismissLabel}
          className="hit-area -mr-1 rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          onClick={() => {
            write(key, "closed");
            setClosed(true);
          }}
        >
          <X className="size-4" />
        </button>
      </div>
    </Reveal>
  );
}
