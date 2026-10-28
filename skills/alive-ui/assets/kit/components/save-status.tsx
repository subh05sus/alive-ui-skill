"use client";

import { AlertCircle, Check, CloudOff, Loader2 } from "lucide-react";
import { useOnline } from "@/hooks/use-online";
import { cn } from "@/lib/utils";

export type SaveState = "idle" | "unsaved" | "saving" | "saved" | "error";

const LABELS = {
  unsaved: "Unsaved changes",
  saving: "Saving…",
  saved: "Saved",
  offline: "Offline · kept on this device",
  error: "Not saved · kept on this device",
};

/**
 * By an editor's title: "Saving…", "Saved", "Unsaved changes" for editors with a Save button, and, while offline or
 * after a failed save, that the work is kept on this device. Pass `labels` to translate.
 */
export function SaveStatus({ state, labels = LABELS, className }: { state: SaveState; labels?: typeof LABELS; className?: string }) {
  const online = useOnline();
  const shown = !online && state !== "idle" && state !== "saved" ? "offline" : state;
  if (shown === "idle") return null;
  const icon = {
    unsaved: <span className="size-1.5 rounded-full bg-[var(--apple-orange)]" />,
    saving: <Loader2 className="size-3.5 animate-spin" />,
    saved: <Check className="size-3.5 text-success" />,
    offline: <CloudOff className="size-3.5" />,
    error: <AlertCircle className="size-3.5 text-destructive" />,
  }[shown];
  return (
    <span role="status" aria-live="polite" className={cn("inline-flex shrink-0 items-center gap-1.5 text-footnote text-muted-foreground", className)}>
      {icon}
      {labels[shown]}
    </span>
  );
}
