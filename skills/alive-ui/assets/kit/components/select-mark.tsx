"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckDraw } from "@/components/ui/check-draw";
import { EASE_EXIT, SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Select mode's round checkbox: a ring, then a disc that draws its check. */
export function SelectMark({ on, onImage }: { on: boolean; onImage?: boolean }) {
  return (
    <span aria-hidden className={cn("flex size-[22px] items-center justify-center rounded-full transition-colors duration-100", onImage && !on && "bg-black/20 backdrop-blur-sm")}>
      <CheckDraw checked={on} size={22} ringClassName={onImage ? "stroke-white/90" : "stroke-muted-foreground/45"} />
    </span>
  );
}

/**
 * The checkbox at the start of a list row: it grows in from the left and the row's cover and text
 * glide over with it; Done plays it backwards. The row's flex `gap` is folded into the slide, so nothing jumps.
 */
export function SelectSlot({ show, on, gap = 12 }: { show: boolean; on: boolean; gap?: number }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.span
          key="select"
          className="flex shrink-0 items-center justify-end overflow-hidden"
          initial={{ width: 0, marginRight: -gap, opacity: 0 }}
          animate={{ width: 22, marginRight: 0, opacity: 1 }}
          exit={{ width: 0, marginRight: -gap, opacity: 0 }}
          transition={reduce ? { width: { duration: 0 }, marginRight: { duration: 0 }, opacity: { duration: 0.15 } } : SPRING_SNAPPY}
        >
          <motion.span initial={{ scale: 0.5 }} animate={{ scale: 1 }} exit={{ scale: 0.5 }} transition={SPRING_SNAPPY} className="flex">
            <SelectMark on={on} />
          </motion.span>
        </motion.span>
      )}
    </AnimatePresence>
  );
}

/** The checkbox on a cover (grids of covers): it pops in at the corner. */
export function SelectBadge({ show, on, className }: { show: boolean; on: boolean; className?: string }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.span
          key="select"
          className={cn("absolute z-10 flex", className)}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6, transition: EASE_EXIT }}
          transition={SPRING_SNAPPY}
        >
          <SelectMark on={on} onImage />
        </motion.span>
      )}
    </AnimatePresence>
  );
}
