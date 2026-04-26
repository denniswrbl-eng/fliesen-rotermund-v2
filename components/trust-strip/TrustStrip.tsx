import { Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * Trust-Streifen direkt unter Hero.
 * Vier kleine Karten, sehr ruhig, hebt die wichtigsten Vertrauens-Anker hervor.
 */
export function TrustStrip() {
  return (
    <section className="border-y border-[var(--color-line)] bg-[var(--color-paper)]" aria-label="Trust-Anker">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-8 md:py-10">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {siteConfig.trustBadges.map((badge) => (
            <li key={badge.label} className="flex items-start gap-3">
              <Check
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <span className="text-sm font-medium leading-tight text-[var(--color-ink)] md:text-base">
                {badge.label}
                {"since" in badge && badge.since ? (
                  <span className="block text-xs text-[var(--color-ink-muted)]">seit {badge.since}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
