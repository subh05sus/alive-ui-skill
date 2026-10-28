"use client";

import { motion, useReducedMotion } from "motion/react";
import { useFirstTime } from "@/components/ui/motion-kit";
import { SPRING_DEFAULT, staggerDelay } from "@/lib/motion";

/*
 * Charts draw themselves in: lines draw left to right, bars grow up from the baseline 40 ms apart,
 * funnels fill step by step. Once per visit, when the chart scrolls into view; Reduce Motion keeps only the fades.
 */

const VIEWPORT = { once: true, amount: 0.2 } as const;
const LINE = { duration: 0.6, ease: [0.2, 0, 0, 1] } as const;

/** Whether this chart (by a key naming it) draws in: the first time it's seen in this visit, never with Reduce Motion. */
export function useDrawIn(key: string): boolean {
  const first = useFirstTime(`chart:${key}`);
  const reduce = useReducedMotion();
  return first && !reduce;
}

/** A line drawing itself left to right. */
export function drawLine(draw: boolean) {
  return draw ? { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: VIEWPORT, transition: LINE } : { initial: false as const };
}

/** A wash or a marker fading (or popping) in once the line has mostly drawn. */
export function drawAfter(draw: boolean, from: Record<string, number>, to: Record<string, number>, delay = 0.45) {
  return draw ? { initial: from, whileInView: to, viewport: VIEWPORT, transition: { ...SPRING_DEFAULT, delay } } : { initial: false as const, animate: to };
}

/** A vertical bar growing up from the baseline, the `index`-th drawn bar of its chart (40 ms apart, at most 8). */
export function drawBar(draw: boolean, index: number) {
  return {
    style: { originY: 1, transformBox: "fill-box" as const },
    ...(draw ? { initial: { scaleY: 0 }, whileInView: { scaleY: 1 }, viewport: VIEWPORT, transition: { ...SPRING_DEFAULT, delay: 0.1 + staggerDelay(index) } } : { initial: false as const }),
  };
}

/** A horizontal bar (a funnel step) filling to `percent`, step by step; later changes slide to the new width. */
export function GrowBar({ draw, index, percent, className }: { draw: boolean; index: number; percent: number; className?: string }) {
  const width = `${Math.max(0, Math.min(100, percent))}%`;
  return (
    <motion.span
      aria-hidden
      className={className}
      initial={draw ? { width: "0%" } : false}
      whileInView={{ width }}
      animate={draw ? undefined : { width }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: [0.2, 0, 0, 1], delay: draw ? 0.1 + index * 0.08 : 0 }}
    />
  );
}

/** `GrowBar` that knows by its chart's key whether to draw in (for server components and lists of bars). */
export function ChartBar({ chart, index, percent, className }: { chart: string; index: number; percent: number; className?: string }) {
  const draw = useDrawIn(chart);
  return <GrowBar draw={draw} index={index} percent={percent} className={className} />;
}

