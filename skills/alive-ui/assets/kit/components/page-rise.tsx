"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

/** What rises: a page's sections and cards, outermost only (a card inside a section rises with it). */
const PARTS = "section, .surface-card, [data-rise-item]";
const visited = new Set<string>();
const known = new WeakSet<Element>();

/**
 * Opening a page: its sections and cards fade up 6 px, 40 ms apart (at most 8), the first time
 * the page opens in a visit. Content that streams in after it (in the first 10 s) rises too; anything that was already on
 * screen (a list beside a newly opened detail) stays still. Clickable at once, and off with Reduce Motion.
 *
 * It starts before the new page is painted (a layout effect), so nothing shows and then vanishes. The page a visit
 * lands on is already painted by the server when this runs, so that one simply appears.
 */
export function PageRise() {
  const pathname = usePathname();
  const landed = useRef(false);

  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-page-scroll]");
    if (!root) return;
    const first = !visited.has(pathname) && landed.current;
    visited.add(pathname);
    landed.current = true;
    const fresh = () => {
      const parts: HTMLElement[] = [];
      for (const node of root.querySelectorAll<HTMLElement>(PARTS)) {
        if (known.has(node)) continue;
        known.add(node);
        const outer = node.parentElement?.closest(PARTS);
        if (!outer || !root.contains(outer)) parts.push(node);
      }
      return parts;
    };
    const rise = (parts: HTMLElement[]) =>
      parts.forEach((part, index) =>
        part.animate([{ opacity: 0, translate: "0 6px", offset: 0 }], { duration: 240, delay: Math.min(index, 7) * 40, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "backwards" }),
      );
    const parts = fresh();
    if (!first || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    rise(parts);
    // A page that's slow to arrive (its content streaming in after a skeleton) still rises when it comes.
    const observer = new MutationObserver(() => rise(fresh()));
    observer.observe(root, { childList: true, subtree: true });
    const stop = window.setTimeout(() => observer.disconnect(), 10_000);
    return () => {
      observer.disconnect();
      window.clearTimeout(stop);
    };
  }, [pathname]);

  return null;
}
