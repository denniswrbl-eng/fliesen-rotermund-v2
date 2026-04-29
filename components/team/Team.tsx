import { Reveal } from "@/components/ui/Reveal";

/**
 * Team-Section.
 * Tag-1: Lead-Card Torsten + 3 Platzhalter-Karten.
 * Tag 5 fügt echte Team-Daten und Fotos ein (sobald von Torsten verfügbar).
 */
export function Team() {
  return (
    <section id="team" className="bg-[var(--color-paper)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Unser Team
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
              Eigene Mitarbeiter.
              <br />
              <span className="text-[var(--color-accent)]">Keine Subunternehmer.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Lead-Card Torsten */}
          <Reveal>
            <article className="h-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg)] p-8 md:col-span-2 md:row-span-2">
              <div className="mb-6 aspect-[4/5] rounded-xl bg-gradient-to-br from-[var(--color-paper)] to-[#E8DCC6]" />
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                Geschäftsführer · Fliesenlegermeister
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">
                Torsten Rotermund
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                Dritte Generation. Übernahm 2007 vom Vater Wolfgang. IHK-Meisterbetrieb.
              </p>
            </article>
          </Reveal>

          {/* Platzhalter-Karten */}
          {[1, 2, 3].map((i) => (
            <Reveal key={i} delay={i * 0.1}>
              <article className="h-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg)] p-6">
                <div className="mb-4 aspect-square rounded-xl bg-gradient-to-br from-[var(--color-paper)] to-[#E8DCC6]" />
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                  Fliesenleger · Platzhalter
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl text-[var(--color-ink)]">
                  Mitarbeiter {i}
                </h3>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-sm italic text-[var(--color-ink-muted)]">
          Hinweis: Namen und Fotos sind Platzhalter. In der finalen Version werden
          echte Mitarbeiter abgebildet.
        </p>
      </div>
    </section>
  );
}
