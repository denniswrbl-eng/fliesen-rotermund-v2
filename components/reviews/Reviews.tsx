/**
 * Reviews — Live-Google-Reviews-Widget.
 * Tag-1: Platzhalter-Karten. Tag 5 implementiert echte Google-Places-API-Integration
 * mit Server-Caching (1×/Stunde).
 */
export function Reviews() {
  return (
    <section className="bg-[var(--color-paper)] py-24 md:py-32" aria-label="Bewertungen">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
            Was Kunden sagen
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl">
            Bewertungen aus <span className="text-[var(--color-accent)]">Hamm und Umgebung.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <article
              key={i}
              className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg)] p-6"
            >
              <div className="mb-3 flex items-center gap-1 text-[var(--color-cta)]">
                {"★★★★★".split("").map((s, idx) => (
                  <span key={idx} aria-hidden="true">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mb-4 text-sm leading-relaxed text-[var(--color-ink)]">
                "Platzhalter-Bewertung — wird Tag 5 durch echte Google-Reviews
                ersetzt. Place-ID + API-Key in .env."
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                Kunde · {2024 + i}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
