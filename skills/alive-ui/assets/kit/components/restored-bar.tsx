"use client";

import { History, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LABELS = {
  restored: (when: string) => `Restored your unsaved changes from ${when}.`,
  discard: "Discard",
  dismiss: "Hide",
};

/** "5 minutes ago", in the browser's language (pass `locale` to pin it). */
function ago(savedAt: number, locale?: string) {
  const seconds = Math.round((Math.min(savedAt, Date.now()) - Date.now()) / 1000);
  const format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  if (seconds > -60) return format.format(0, "second");
  if (seconds > -3600) return format.format(Math.round(seconds / 60), "minute");
  if (seconds > -86_400) return format.format(Math.round(seconds / 3600), "hour");
  return format.format(Math.round(seconds / 86_400), "day");
}

/**
 * "Restored your unsaved changes": shown above an editor whose device draft came back after a reload or a crash.
 * Discard goes back to what's saved; the cross hides the bar and keeps the edits.
 */
export function RestoredBar({
  savedAt,
  onDiscard,
  onDismiss,
  labels = LABELS,
  locale,
  className,
}: {
  savedAt: number;
  onDiscard: () => void;
  onDismiss: () => void;
  labels?: typeof LABELS;
  locale?: string;
  className?: string;
}) {
  return (
    <div role="status" className={cn("flex items-center gap-3 rounded-xl bg-[color-mix(in_oklab,var(--apple-blue)_12%,transparent)] py-1.5 ps-3.5 pe-1.5 text-footnote", className)}>
      <History className="size-4 shrink-0 text-[var(--apple-blue)]" aria-hidden />
      <span className="min-w-0 flex-1">{labels.restored(ago(savedAt, locale))}</span>
      <Button variant="ghost" size="sm" className="rounded-full" onClick={onDiscard}>
        {labels.discard}
      </Button>
      <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground" aria-label={labels.dismiss} onClick={onDismiss}>
        <X />
      </Button>
    </div>
  );
}
