"use client";

import { type RefObject, useEffect, useState } from "react";

/**
 * Osserva i figli dello scroll container e restituisce l'indice del post
 * attualmente a schermo (quello con la maggiore intersezione).
 */
export function useActivePost(containerRef: RefObject<HTMLElement | null>, _count: number) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-post-index]"));
    if (items.length === 0) return;

    const ratios = new Map<number, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number(entry.target.getAttribute("data-post-index"));
          ratios.set(index, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best = 0;
        let bestRatio = -1;
        for (const [index, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = index;
          }
        }
        setActive(best);
      },
      { root, threshold: [0.25, 0.5, 0.75, 0.9] },
    );

    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, [containerRef]);

  return active;
}
