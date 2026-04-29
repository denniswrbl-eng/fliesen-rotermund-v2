"use client";

import Image from "next/image";
import { Phone, ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/lib/site-config";

/**
 * Foto-Hero — kein WebGL, kein Show-off.
 * Senioren-Zielgruppe: drei Botschaften müssen in unter 2 s sitzen.
 * (1) Alteingesessen seit 1948 · (2) Hamm-lokal · (3) Ein Klick zum Anruf.
 *
 * Hintergrund-Stack (von unten nach oben):
 *   1. Cream-Gradient als Fallback — wenn /images/hero.webp (noch) fehlt,
 *      sieht's ruhig aus statt kaputt.
 *   2. <Image> Hero-Foto — priority + fill, optimiert von Next.js zu AVIF/WebP.
 *   3. Tint-Layer — Mobile dunklere Bottom-Up-Cream, Desktop Links-Rechts.
 *      Sorgt für Lesbarkeit der dunklen Headline auf hellen Bildbereichen.
 *
 * Bild-Specs siehe public/images/README.md (2400×1600, <200 KB, warmes Licht).
 */
export function HeroSection() {
  return (
    <section
      id="start"
      className="grain relative overflow-hidden"
      style={{ minHeight: "calc(100svh - 72px)" }}
    >
      {/* Layer 1 — Fallback-Gradient (sichtbar nur wenn Foto fehlt/lädt) */}
      <div
        className="absolute inset-0 -z-30 bg-gradient-to-br from-[var(--color-bg)] via-[var(--color-paper)] to-[#E8DCC6]"
        aria-hidden="true"
      />

      {/* Layer 2 — Hero-Foto */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover object-[70%_center] md:object-[60%_center]"
        />
      </div>

      {/* Layer 3 — Tint für Lesbarkeit */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--color-bg)]/95 via-[var(--color-bg)]/60 to-[var(--color-bg)]/20 md:bg-gradient-to-r md:from-[var(--color-bg)] md:via-[var(--color-bg)]/75 md:to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl flex-col justify-end px-6 pb-16 pt-20 md:px-8 md:pb-24 md:pt-28">
        {/* Eyebrow — Hairlines erst ab sm, sonst overflow auf 320px */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[var(--color-ink-muted)] sm:text-xs sm:tracking-[0.25em]"
        >
          <span className="hidden h-px w-8 bg-[var(--color-accent)] sm:inline-block" />
          Echter Hammer Betrieb · seit 1948
          <span className="hidden h-px w-8 bg-[var(--color-accent)] sm:inline-block" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 1 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,7.5vw,3rem)] leading-[1.05] tracking-tight text-[var(--color-ink)] md:text-7xl lg:text-8xl"
        >
          {["Seit 1948.", "Drei Generationen.", "Hamms erfahrenstes"].map((line) => (
            <motion.span
              key={line}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="block text-[var(--color-accent)]"
          >
            Fliesenhandwerk.
          </motion.span>
        </motion.h1>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-muted)] md:text-xl"
        >
          {siteConfig.company.claim} Drei Generationen Handwerk, eine eigene
          Ausstellung mit {siteConfig.stats.showroomSamples} Mustern, ein Versprechen:
          Festpreis und Termintreue.
        </motion.p>

        {/* Doppel-CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#kontakt"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--color-cta)] px-5 py-3.5 text-sm font-medium text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-cta-hover)] sm:px-7 sm:py-4 sm:text-base"
          >
            <span className="sm:hidden">Beratung anfragen</span>
            <span className="hidden sm:inline">Kostenlose Beratung anfragen</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-3.5 text-sm font-medium text-[var(--color-bg)] transition-colors duration-300 hover:bg-[var(--color-accent)] sm:px-7 sm:py-4 sm:text-base"
            aria-label={`Anrufen: ${siteConfig.contact.phone}`}
          >
            <Phone className="h-4 w-4" />
            Jetzt anrufen
          </a>
        </motion.div>

        {/* Trust-Mini-Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--color-ink-muted)]"
        >
          {siteConfig.trustBadges.slice(0, 3).map((badge) => (
            <span key={badge.label} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              {badge.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
