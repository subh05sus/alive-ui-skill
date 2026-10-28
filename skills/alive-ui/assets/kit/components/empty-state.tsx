import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Every empty page teaches: what this is, why it's empty, and
 * one action. A soft 56 px tile, a 17 px semibold title, one line, the action.
 */
export function EmptyState({
  icon: Icon,
  glyph,
  title,
  body,
  action,
  className,
}: {
  icon: LucideIcon;
  /** Shown in place of the icon (a check that draws itself when the empty state is earned). */
  glyph?: ReactNode;
  title: string;
  body?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center px-6 py-14 text-center", className)}>
      <span className="flex size-14 items-center justify-center rounded-2xl bg-fill text-subtle-foreground ring-1 ring-border">
        {glyph ?? <Icon className="size-6" strokeWidth={1.75} />}
      </span>
      <h3 className="mt-4 text-body font-semibold">{title}</h3>
      {body && <p className="mt-1 max-w-sm text-subhead text-muted-foreground">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Marks sample data so nothing fake ever reads as real numbers. */
export function SampleBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex h-5 shrink-0 items-center rounded-full bg-[color-mix(in_srgb,var(--warning)_16%,transparent)] px-2 text-caption-2 font-semibold tracking-wide text-warning uppercase">
      {label}
    </span>
  );
}
