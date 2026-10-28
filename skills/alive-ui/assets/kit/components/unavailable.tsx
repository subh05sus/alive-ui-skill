import { ArrowRight, Info } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Why a control can't run yet, under it: one plain line and a button straight to
 * the fix. The control itself stays where it is, dimmed.
 */
export function Unavailable({ children, fix, className }: { children: ReactNode; fix?: { label: string; href: string }; className?: string }) {
  return (
    <div role="note" className={cn("flex flex-col gap-2.5 rounded-xl bg-fill px-3.5 py-3 sm:flex-row sm:items-center", className)}>
      <p className="flex min-w-0 flex-1 items-start gap-2 text-footnote text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-[var(--apple-blue)]" aria-hidden />
        <span>{children}</span>
      </p>
      {fix && (
        <Button asChild size="sm" variant="secondary" className="w-fit shrink-0 rounded-full">
          <Link href={fix.href}>
            {fix.label}
            <ArrowRight />
          </Link>
        </Button>
      )}
    </div>
  );
}
