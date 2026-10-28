"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { firstCelebration } from "@/lib/celebrate";

/**
 * The quiet celebration: a band of light sweeps
 * across its card once. Put it inside a `relative` card; nothing plays with Reduce Motion.
 */
export function Shine({ play }: { play: boolean }) {
  const reduce = useReducedMotion();
  if (!play || reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <motion.span
        className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/15"
        initial={{ x: "0%" }}
        animate={{ x: "450%" }}
        transition={{ duration: 0.9, ease: [0.2, 0, 0, 1], delay: 0.2 }}
      />
    </span>
  );
}

/**
 * True once per device for something worth a quiet celebration (`key` names it, `eligible` says it applies now).
 * Decided just after mounting, so the server's render and the first client render match.
 */
export function useCheerOnce(key: string, eligible: boolean): boolean {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!eligible) return;
    const frame = requestAnimationFrame(() => {
      if (firstCelebration(key)) setPlay(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [key, eligible]);
  return play;
}

