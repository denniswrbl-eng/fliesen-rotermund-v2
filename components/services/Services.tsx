import { siteConfig } from "@/lib/site-config";

/**
 * Leistungen — 6-Karten-Grid.
 * Tag-1: statische Karten. Tag 4 fügt Hover-Reveal-Detail und Icons hinzu.
 */
export function Services() {
  return (
    <section id="leistungen" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
            Leistungen
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
            Vom ersten Plan bis zur fertigen Fuge.
          </h2>
        </div>

        <div className="grid gap-px bg-[var(--color-line)] md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((s) => (
            <article
              key={s.slug}
              className="group bg-[var(--color-bg)] p-8 transition-colors duration-300 hover:bg-[var(--color-paper)] md:p-10"
            >
              <h3 className="mb-3 font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
                {s.title}
              </h3>
              <p className="text-base leading-relaxed text-[var(--color-ink-muted)]">{s.summary}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] transition-transform duration-300 group-hover:translate-x-1">
                Mehr erfahren →
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
