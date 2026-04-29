"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

/**
 * BeforeAfterCard — Drag-Slider zwischen zwei Layern.
 *
 * Designed bilder-agnostisch: nimmt zwei React-Nodes (`before` und `after`),
 * legt sie übereinander, und blendet via clip-path um. Perfekt für die Demo,
 * wo wir mit CSS-Gradients arbeiten — und beim Tausch auf echte Fotos
 * einfach `<Image src=...>` reinwerfen, kein Refactor nötig.
 *
 * UX:
 *  - Drag mit Maus (pointerdown / pointermove)
 *  - Touch-Drag (pointer-events kapseln Touch + Mouse + Pen automatisch)
 *  - Tastatur (← → für Pixel, Shift+ für 10%-Sprünge) — Senioren-A11y
 *  - Klick irgendwo auf die Karte: Slider springt dorthin
 *
 * Default-Position: 50%. Reduced-Motion respektiert (kein animierter Reveal,
 * aber Drag bleibt natürlich nutzbar).
 */
export function BeforeAfterCard({
  before,
  after,
  caption,
  beforeLabel = "Vorher",
  afterLabel = "Nachher",
}: {
  before: React.ReactNode;
  after: React.ReactNode;
  caption: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const isDraggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, ratio));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    (e.target as Element).releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  // Reset Drag-State bei Component-Unmount (Cleanup, falls Pointer hängt)
  useEffect(() => {
    return () => {
      isDraggingRef.current = false;
    };
  }, []);

  return (
    <figure className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)]">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none"
        role="slider"
        aria-label={`Vorher-Nachher-Vergleich ${caption}. Mit Pfeiltasten links und rechts ändern.`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)} Prozent ${afterLabel}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* Layer 1 — Vorher (volles Bild, immer sichtbar) */}
        <div className="absolute inset-0">{before}</div>

        {/* Label Vorher (links unten) */}
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-[var(--color-ink)]/80 px-2.5 py-1 text-xs uppercase tracking-[0.2em] text-[var(--color-bg)] backdrop-blur-sm">
          {beforeLabel}
        </span>

        {/* Layer 2 — Nachher, geclippt nach Position */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
          aria-hidden="true"
        >
          {after}
        </div>

        {/* Label Nachher (rechts unten) */}
        <span
          className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-xs uppercase tracking-[0.2em] text-[var(--color-bg)] backdrop-blur-sm"
          style={{ opacity: position > 15 ? 1 : 0, transition: "opacity 200ms" }}
        >
          {afterLabel}
        </span>

        {/* Teilungs-Linie + Drag-Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-px bg-[var(--color-bg)] shadow-[0_0_0_1px_rgb(0,0,0,0.15)]"
          style={{ left: `${position}%`, transform: "translateX(-0.5px)" }}
        >
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-ink)] shadow-[0_4px_16px_rgb(0,0,0,0.18)] ring-1 ring-[var(--color-line)]">
              <ChevronsLeftRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>

      <figcaption className="px-5 py-4 text-sm text-[var(--color-ink-muted)]">
        {caption}
      </figcaption>
    </figure>
  );
}
