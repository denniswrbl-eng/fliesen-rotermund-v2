import { Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Festpreis-Pakete S/M/L für Bad-Komplettsanierung.
 * Tag-1: Karten mit Preis-Indikator. Tag 5 ggf. mit Hover-Konfigurator.
 *
 * TODO: Vor Live-Gang mit Torsten validieren — Paketinhalt + Preise.
 */
export function Pricing() {
  return (
    <section id="pakete" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Festpreis-Pakete · Bad-Komplettsanierung
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
              Transparenz <span className="text-[var(--color-accent)]">ab Quadratmeter eins.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {siteConfig.pricingPackages.map((pkg, i) => (
            <Reveal key={pkg.size} delay={i * 0.12}>
              <article className="flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-8">
              <div className="mb-6">
                <span className="font-[family-name:var(--font-display)] text-5xl text-[var(--color-accent)]">
                  {pkg.size}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
                  {pkg.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{pkg.sqm}</p>
              </div>

              <div className="mb-8 border-y border-[var(--color-line)] py-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">ab</p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-4xl text-[var(--color-ink)]">
                  {pkg.priceFrom.toLocaleString("de-DE")} €
                </p>
              </div>

              <ul className="mb-8 flex-1 space-y-3">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--color-ink)]">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-accent)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#kontakt"
                className="inline-flex items-center justify-center rounded-full border border-[var(--color-ink)] bg-transparent px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-ink)] hover:text-[var(--color-bg)]"
              >
                Beratung anfragen
              </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
