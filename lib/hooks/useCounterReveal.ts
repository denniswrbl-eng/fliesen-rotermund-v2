"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animiert eine Zahl 0 → target beim ersten In-View.
 * Respektiert prefers-reduced-motion (springt direkt auf Endwert).
 *
 * Easing: ease-out-quint — schnell starten, sanft landen.
 *
 * Optionen:
 *  - durationMs: Animationsdauer (Default 1200 ms)
 *  - delayMs:    Verzögerung VOR dem Start (Default 0). Wird genutzt um
 *                mehrere Stats nacheinander einlaufen zu lassen.
 *
 * Returns:
 *  - displayValue: aktuelle gerundete Zahl (zum Rendern)
 *  - ref: an das Container-Element binden (IntersectionObserver-Ziel)
 */
export function useCounterReveal(
  target: number,
  options: { durationMs?: number; delayMs?: number } = {},
) {
  const { durationMs = 1200, delayMs = 0 } = options;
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

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const run = () => {
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / durationMs, 1);
            // ease-out-quint: 1 - (1 - t)^5
            const eased = 1 - Math.pow(1 - progress, 5);
            setDisplayValue(Math.round(eased * target));
            if (progress < 1) rafId = requestAnimationFrame(tick);
          };
          rafId = requestAnimationFrame(tick);
        };

        if (delayMs > 0) timeoutId = setTimeout(run, delayMs);
        else run();

        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs, delayMs]);

  return { displayValue, ref };
}
