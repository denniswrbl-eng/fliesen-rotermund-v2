"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Lenis Smooth-Scroll-Wrapper.
 * Reduzierte Bewegungs-Stärken — Senioren-Zielgruppe verträgt nicht zu viel
 * Easing/Momentum, sonst wirkt die Site "schwammig".
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      }}
    >
      {children}
    </ReactLenis>
  );
}
