"use client";

import { Phone, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * Sticky Top-Bar — immer sichtbar, ein Klick zum Anruf.
 * Die Senioren-Zielgruppe ruft eher an als zu klicken — daher prominent.
 */
export function TopBar() {
  const todayHours = siteConfig.hours[0]?.time ?? "Mo–Fr 10–18 Uhr";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-paper)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4">
        {/* Logo / Brand */}
        <a href="#start" className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--color-ink)] md:text-2xl">
            Rotermund <span className="text-[var(--color-accent)]">Fliesen</span>
          </span>
          <span className="mt-0.5 text-[10px] uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
            seit 1948 · Hamm
          </span>
        </a>

        {/* Meta-Info: Öffnungszeiten + Adresse (nur Desktop) */}
        <div className="hidden items-center gap-6 text-sm text-[var(--color-ink-muted)] lg:flex">
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" aria-hidden="true" />
            Heute {todayHours}
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {siteConfig.contact.street}
          </span>
        </div>

        {/* Telefon — primärer CTA für Senioren.
            min-h-[44px] hält Touch-Target WCAG-konform auch bei kleinem Padding. */}
        <a
          href={siteConfig.contact.phoneHref}
          className="flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-bg)] transition-colors duration-300 hover:bg-[var(--color-accent)] md:px-5 md:py-3 md:text-base"
          aria-label={`Anrufen: ${siteConfig.contact.phone}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{siteConfig.contact.phone}</span>
          <span className="sm:hidden">Anrufen</span>
        </a>
      </div>
    </header>
  );
}
