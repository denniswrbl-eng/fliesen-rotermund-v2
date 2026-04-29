import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Garantien-Trio — Festpreis · Termintreue · Saubere Baustelle.
 * Direkter Konter zu den drei Pain-Points der Negativ-Bewertung von 2019.
 */
export function Guarantees() {
  return (
    <section className="bg-[var(--color-paper)] py-24 md:py-32" aria-label="Unsere Garantien">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Was Sie von uns erwarten dürfen
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl">
              Drei Versprechen, die <span className="text-[var(--color-accent)]">schriftlich</span> gelten.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {siteConfig.guarantees.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.12}>
              <article className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg)] p-8 transition-shadow duration-300 hover:shadow-md">
                <div className="mb-4 font-[family-name:var(--font-display)] text-3xl text-[var(--color-accent)]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mb-3 font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
                  {g.title}
                </h3>
                <p className="text-base leading-relaxed text-[var(--color-ink-muted)]">{g.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
