"use client";

import { Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Leistungen — 6-Karten-Grid.
 *
 * Desktop: Detail-Liste klappt bei Hover auf (CSS-only über group-hover,
 * grid-rows-Trick statt max-height für saubere Easing-Kurve).
 * Mobile: Details immer sichtbar (Touch-Geräte können nicht hovern).
 */
export function Services() {
  return (
    <section id="leistungen" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Leistungen
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
              Vom ersten Plan bis zur fertigen Fuge.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-px bg-[var(--color-line)] md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <article className="group h-full bg-[var(--color-bg)] p-8 transition-colors duration-300 hover:bg-[var(--color-paper)] md:p-10">
                <h3 className="mb-3 font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
                  {s.title}
                </h3>
                <p className="text-base leading-relaxed text-[var(--color-ink-muted)]">
                  {s.summary}
                </p>

                {/* Detail-Liste — auf Mobile dauerhaft sichtbar,
                    auf md+ klappt sie bei group-hover auf. */}
                <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] md:transition-[grid-template-rows] md:duration-500 md:ease-[var(--ease-smooth)] md:group-hover:grid-rows-[1fr]">
                  <ul className="mt-5 overflow-hidden space-y-2 text-sm text-[var(--color-ink-muted)] md:mt-0 md:group-hover:mt-5">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-accent)]"
                          aria-hidden="true"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] transition-transform duration-300 group-hover:translate-x-1">
                  Mehr erfahren →
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
