"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animiert eine Zahl 0 → target beim ersten In-View.
 * Respektiert prefers-reduced-motion (springt direkt auf Endwert).
 *
 * Easing: ease-out-quint — schnell starten, sanft landen.
 *
 * Returns:
 *  - displayValue: aktuelle gerundete Zahl (zum Rendern)
 *  - ref: an das Container-Element binden (IntersectionObserver-Ziel)
 */
export function useCounterReveal(target: number, durationMs = 1200) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplayValue(target);
      hasAnimated.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / durationMs, 1);
          // ease-out-quint: 1 - (1 - t)^5
          const eased = 1 - Math.pow(1 - progress, 5);
          setDisplayValue(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return { displayValue, ref };
}
