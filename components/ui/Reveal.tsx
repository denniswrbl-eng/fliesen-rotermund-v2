"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Reveal — fade-up beim ersten In-View, einmalig (once: true).
 *
 * Verwendung:
 *   <Reveal>          → einfaches fade-up
 *   <Reveal delay={0.15}>  → mit Delay (Stagger zwischen Karten)
 *   <Reveal y={48}>   → größere Bewegung
 *
 * Respektiert prefers-reduced-motion: rendert dann ohne Animation.
 *
 * Bewusst KEINE eigene IntersectionObserver-Logik —
 * Framer Motion's `whileInView` ist battle-tested, spart Boilerplate
 * und bricht nicht beim Hot-Reload.
 *
 * Hinweis: rendert immer `<div>` — wenn semantisch was anderes nötig ist,
 * wickle Reveal innerhalb des semantischen Tags ein (z.B. <article><Reveal>...).
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.7,
  className,
}: {
  children: ReactNode;
  /** Delay in Sekunden, für Stagger zwischen Geschwistern */
  delay?: number;
  /** Y-Offset in Pixel beim Start (positiv = unten) */
  y?: number;
  /** Animationsdauer in Sekunden */
  duration?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
