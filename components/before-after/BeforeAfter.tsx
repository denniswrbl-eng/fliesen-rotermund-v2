/**
 * Vorher-Nachher-Slider.
 * Tag-1: Platzhalter. Tag 4 implementiert echten Drag-Slider mit Bildern.
 */
export function BeforeAfter() {
  return (
    <section id="projekte" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
            Projekte
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
            Aus alt wird wertbeständig.
          </h2>
        </div>

        {/* Platzhalter für Vorher-Nachher-Slider */}
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-line)] bg-gradient-to-br from-[var(--color-paper)] to-[#E8DCC6]"
            >
              <div className="absolute inset-0 flex items-center justify-center text-sm text-[var(--color-ink-muted)]">
                Projekt {i} · Vorher / Nachher
              </div>
              <span className="absolute right-3 top-3 rounded-full bg-[var(--color-ink)]/80 px-2.5 py-1 text-xs text-[var(--color-bg)]">
                Beispielbild
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
