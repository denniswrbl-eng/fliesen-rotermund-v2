"use client";

/**
 * Heritage-Timeline + Number-Counter.
 * Counter animiert 0→Zielwert beim ersten In-View (useCounterReveal).
 */

import { siteConfig } from "@/lib/site-config";
import { useCounterReveal } from "@/lib/hooks/useCounterReveal";
import { Reveal } from "@/components/ui/Reveal";

export function HeritageTimeline() {
  return (
    <section id="heritage" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Unsere Geschichte
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
              Drei Generationen.
              <br />
              <span className="text-[var(--color-accent)]">Ein Anspruch: Präzision.</span>
            </h2>
          </div>
        </Reveal>

        {/* Animierter Number-Counter — Stagger 0/140/280/420 ms,
            damit Zahlen wie ein Klavierlauf einlaufen, nicht wie ein Akkord. */}
        <div className="mb-20 grid grid-cols-2 gap-6 border-y border-[var(--color-line)] py-10 md:grid-cols-4 md:gap-8">
          <Stat value={siteConfig.stats.yearsActive} label="Jahre" delayMs={0} />
          <Stat value={siteConfig.stats.generations} label="Generationen" delayMs={140} />
          <Stat
            value={siteConfig.stats.showroomSamples}
            label="Muster"
            suffix="+"
            delayMs={280}
          />
          <Stat value={siteConfig.stats.teamSize} label="Mitarbeiter" delayMs={420} />
        </div>

        {/* Timeline — pro Eintrag staggered Reveal */}
        <ol className="space-y-12">
          {siteConfig.history.map((entry, i) => (
            <li key={entry.year}>
              <Reveal delay={i * 0.08}>
                <div className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-12">
                  <div className="font-[family-name:var(--font-display)] text-5xl text-[var(--color-accent)] md:text-6xl">
                    {entry.year}
                  </div>
                  <div>
                    <h3 className="mb-2 font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
                      {entry.title} — {entry.person}
                    </h3>
                    <p className="text-base leading-relaxed text-[var(--color-ink-muted)]">{entry.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
  suffix,
  delayMs,
}: {
  value: number;
  label: string;
  suffix?: string;
  delayMs?: number;
}) {
  const { displayValue, ref } = useCounterReveal(value, { delayMs });
  return (
    <div ref={ref} aria-label={`${value}${suffix ?? ""} ${label}`}>
      <div
        className="font-[family-name:var(--font-display)] text-4xl tabular-nums text-[var(--color-ink)] md:text-5xl"
        aria-hidden="true"
      >
        {displayValue}
        {suffix ?? ""}
      </div>
      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
        {label}
      </div>
    </div>
  );
}
