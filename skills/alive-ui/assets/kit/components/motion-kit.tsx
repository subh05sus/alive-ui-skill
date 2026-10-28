"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { EASE_EXIT, EASE_HEIGHT, FADE_IN, FADE_OUT, SPRING_DEFAULT, SPRING_SNAPPY, staggerDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";

/*
 * The page's moving parts: things that open and close in the flow, views that cross-fade
 * and lists whose rows travel. Reduce Motion is handled once by `MotionProvider` (fades only); heights, which it
 * doesn't cover, are skipped here.
 */

const seen = new Set<string>();

/** True the first time `key` mounts in this visit (a page's sections rising in, a chart drawing itself). */
export function useFirstTime(key: string): boolean {
  const [first] = useState(() => !seen.has(key));
  useEffect(() => {
    seen.add(key);
  }, [key]);
  return first;
}

/**
 * Something that opens and closes in the page flow (a hint, an error, the "2 selected" line): its height animates and
 * it fades, so nothing below jumps. `gap` is the parent's flex gap beside it (above it, or after it for a first item:
 * `side="after"`), folded in too. Overflow is clipped only while it moves, so focus rings inside are never cut; keep
 * padding on the content, not on the Reveal.
 */
export function Reveal({ show, gap = 0, side = "before", className, children }: { show: boolean; gap?: number; side?: "before" | "after"; className?: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <RevealBody key="reveal" gap={gap} side={side} className={className}>
          {children}
        </RevealBody>
      )}
    </AnimatePresence>
  );
}

function RevealBody({ gap, side, className, children }: { gap: number; side: "before" | "after"; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  const [moving, setMoving] = useState(true);
  const margin = side === "before" ? "marginTop" : "marginBottom";
  const closed = reduce ? { opacity: 0 } : { height: 0, opacity: 0, [margin]: -gap };
  return (
    <motion.div
      className={className}
      style={{ overflow: moving ? "hidden" : undefined }}
      initial={closed}
      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1, [margin]: 0 }}
      exit={{ ...closed, transition: { height: EASE_EXIT, [margin]: EASE_EXIT, opacity: { duration: 0.1 } } }}
      transition={{ height: EASE_HEIGHT, [margin]: EASE_HEIGHT, opacity: { duration: 0.2, delay: 0.04 } }}
      onAnimationStart={() => setMoving(true)}
      onAnimationComplete={() => setMoving(false)}
    >
      {children}
    </motion.div>
  );
}

/**
 * One view cross-fading into another, keyed by `swapKey` (List ↔ Grid, about 150 ms).
 * The old view leaves the flow at once. A big view takes the new height straight away; `smooth` (a small swap in the
 * flow: Now ↔ Schedule, a button ↔ its field) lets the height follow too, so nothing below jumps.
 */
export function FadeSwap({ swapKey, smooth = false, className, children }: { swapKey: string; smooth?: boolean; className?: string; children: ReactNode }) {
  const swap = (
    <div className={cn("relative", !smooth && className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={swapKey} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: FADE_IN }} exit={{ opacity: 0, transition: FADE_OUT }}>
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
  return smooth ? <AutoHeight className={className}>{swap}</AutoHeight> : swap;
}

/** Its height follows its content smoothly, clipping only while it moves (so focus rings inside are never cut). */
export function AutoHeight({ className, children }: { className?: string; children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [height, setHeight] = useState<number | "auto">("auto");
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    const node = inner.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setHeight(entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ height }}
      transition={reduce ? { duration: 0 } : EASE_HEIGHT}
      style={{ overflow: moving ? "hidden" : undefined }}
      onAnimationStart={() => setMoving(true)}
      onAnimationComplete={() => setMoving(false)}
    >
      <div ref={inner}>{children}</div>
    </motion.div>
  );
}

/**
 * Two labels in one place, cross-fading (Select ↔ Done): the control keeps the wider one's width, so nothing beside it
 * moves. Only the shown one is read out.
 */
export function SwapLabel({ second, first, showSecond }: { first: ReactNode; second: ReactNode; showSecond: boolean }) {
  return (
    <span className="grid">
      <span aria-hidden={showSecond} className={cn("col-start-1 row-start-1 flex items-center justify-center gap-2 transition-opacity duration-150", showSecond && "opacity-0")}>
        {first}
      </span>
      <span aria-hidden={!showSecond} className={cn("col-start-1 row-start-1 flex items-center justify-center gap-2 transition-opacity duration-150", !showSecond && "opacity-0")}>
        {second}
      </span>
    </span>
  );
}

/** Something fading (and slightly scaling) in place, its space kept, so nothing around it moves (a row's switch). */
export function FadePresence({ show, className, children }: { show: boolean; className?: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.span key="fade" className={cn("inline-flex", className)} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92, transition: EASE_EXIT }} transition={SPRING_SNAPPY}>
          {children}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

interface ListMotion {
  /** Rows entering together, in order: their stagger. */
  entering: ReadonlyMap<string, number>;
  /** Rows that came on their own (not with a new tab or search): they get the soft highlight. */
  arrivals: ReadonlySet<string>;
  exit: "fold" | "pop";
  /** Where new rows come in: at the top (a list, newest first) or the bottom (a chat). */
  from: "top" | "bottom";
  /** Whether arrivals get the tint (a chat's bubbles don't). */
  tint: boolean;
}

const ListContext = createContext<ListMotion>({ entering: new Map(), arrivals: new Set(), exit: "fold", from: "top", tint: true });

const sameKeys = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((key, index) => key === b[index]);

/**
 * A list whose rows travel: a row that leaves folds away (or pops, in a grid) and the rest slide
 * into place; a sort slides each row to its new place; rows that come in with a new tab or search (`scope`) fade up
 * 40 ms apart (at most 8). A row that arrives on its own (a new message, a refresh) slides in with a tint that fades over
 * 2 s. Children are `MotionItem`s whose keys are `itemKeys`.
 */
export function MotionList({
  itemKeys,
  scope = "",
  exit = "fold",
  from = "top",
  tint = true,
  as: Container = "ul",
  className,
  children,
}: {
  itemKeys: readonly string[];
  scope?: string;
  exit?: "fold" | "pop";
  from?: "top" | "bottom";
  tint?: boolean;
  as?: "ul" | "div";
  className?: string;
  children: ReactNode;
}) {
  const [state, setState] = useState(() => ({ keys: itemKeys, scope, motion: { entering: new Map(), arrivals: new Set(), exit, from, tint } as ListMotion }));
  // Compared with the last render (React's "storing information from previous renders"): what's new is what enters.
  if (!sameKeys(state.keys, itemKeys) || state.scope !== scope || state.motion.exit !== exit) {
    const before = new Set(state.keys);
    const entering = new Map<string, number>();
    for (const key of itemKeys) if (!before.has(key)) entering.set(key, entering.size);
    setState({ keys: itemKeys, scope, motion: { entering, arrivals: state.scope === scope ? new Set(entering.keys()) : new Set(), exit, from, tint } });
  }
  return (
    <ListContext.Provider value={state.motion}>
      <Container className={cn(exit === "pop" && "relative", className)}>
        <AnimatePresence initial={false} mode={exit === "pop" ? "popLayout" : "sync"}>
          {children}
        </AnimatePresence>
      </Container>
    </ListContext.Provider>
  );
}

/** A row of a `MotionList`; `itemKey` is its React key. */
export function MotionItem({ itemKey, as = "li", className, children }: { itemKey: string; as?: "li" | "div"; className?: string; children: ReactNode }) {
  const list = useContext(ListContext);
  const reduce = useReducedMotion();
  const order = list.entering.get(itemKey);
  const arrival = list.arrivals.has(itemKey);
  const Item = as === "div" ? motion.div : motion.li;
  const leave =
    list.exit === "pop"
      ? { opacity: 0, scale: 0.9, transition: EASE_EXIT }
      : reduce
        ? { opacity: 0, transition: { duration: 0.1 } }
        : { opacity: 0, height: 0, overflow: "hidden", transition: { height: EASE_EXIT, opacity: { duration: 0.1 } } };
  return (
    <Item
      layout="position"
      initial={{ opacity: 0, y: arrival ? (list.from === "bottom" ? 12 : -10) : 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={leave}
      transition={{ default: { ...SPRING_DEFAULT, delay: order === undefined ? 0 : staggerDelay(order) }, layout: SPRING_DEFAULT }}
      className={cn(arrival && list.tint && "motion-arrival", className)}
    >
      {children}
    </Item>
  );
}
