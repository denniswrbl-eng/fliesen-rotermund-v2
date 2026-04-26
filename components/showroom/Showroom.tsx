import { siteConfig } from "@/lib/site-config";

/**
 * Showroom-Section + Marken-Marquee.
 * Tag-1: statisches Layout, kein Marquee. Tag 4 baut Animation aus.
 */
export function Showroom() {
  return (
    <section id="showroom" className="bg-[var(--color-paper)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Ausstellung
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
              {siteConfig.stats.showroomSamples}+ Muster.
              <br />
              <span className="text-[var(--color-accent)]">Live in der Viktoriastraße.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--color-ink-muted)] md:text-lg">
            Anfassen, vergleichen, beraten lassen. Unsere Ausstellung im Hammer Westen ist
            mehr als ein Showroom — sie ist die Bibliothek, in der wir Ihr Projekt mit Ihnen
            zusammenstellen. Ohne Termin, ohne Kaufzwang.
          </p>
        </div>

        {/* Marken-Marquee (Tag 4 wird animiert) */}
        <div className="border-y border-[var(--color-line)] py-8">
          <p className="mb-6 text-center text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
            Wir verlegen folgende Marken
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {siteConfig.brands.map((brand) => (
              <li
                key={brand}
                className="font-[family-name:var(--font-display)] text-xl text-[var(--color-ink-muted)] md:text-2xl"
              >
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
