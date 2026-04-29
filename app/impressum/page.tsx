import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Impressum · ${siteConfig.company.short}`,
  robots: { index: false, follow: false },
};

/**
 * Impressum — DEMO-PHASE.
 *
 * Wichtig: WRBL Digital ist noch nicht gewerblich angemeldet (geplant 08.06.2026).
 * Bis dahin steht hier Dennis Wrobel als private Person, klar gekennzeichnet als
 * "Privatstudie". Sobald Rotermund die Site übernimmt, wird das durch deren
 * gewerbliches Impressum ersetzt — Vorlage unten als Kommentar.
 */
export default function ImpressumPage() {
  return (
    <main className="bg-[var(--color-bg)] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Zurück zur Startseite
        </Link>

        <h1 className="mt-8 font-[family-name:var(--font-display)] text-4xl text-[var(--color-ink)] md:text-5xl">
          Impressum
        </h1>

        <div className="mt-4 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] p-4 text-sm italic text-[var(--color-ink-muted)]">
          Diese Seite ist ein <strong>privater Entwurf</strong> für Fliesen Rotermund
          Hamm — kein kommerzielles Angebot, kein laufender Geschäftsbetrieb.
          Verantwortlich für den Demo-Inhalt ist die unten genannte Privatperson.
        </div>

        <section className="mt-10 space-y-2 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">
            Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
          </h2>
          <p>Dennis Wrobel</p>
          <p>Ostenallee 55b</p>
          <p>59063 Hamm</p>
        </section>

        <section className="mt-8 space-y-2 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">Kontakt</h2>
          <p>
            Telefon:{" "}
            <a href="tel:+4917662204045" className="hover:text-[var(--color-accent)]">
              0176 6220 4045
            </a>
          </p>
          <p>
            E-Mail:{" "}
            <a
              href="mailto:dennis.wrbl@gmail.com"
              className="hover:text-[var(--color-accent)]"
            >
              dennis.wrbl@gmail.com
            </a>
          </p>
        </section>

        <section className="mt-8 space-y-2 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">
            Über diese Demo
          </h2>
          <p>
            Diese Website ist ein eigenständig erstellter, unverbindlicher
            Designentwurf für die Fliesen Rotermund Hamm (
            <em>{siteConfig.company.legal}</em>). Es handelt sich nicht um eine
            Auftragsarbeit. Die im Entwurf gezeigten Inhalte (Texte, Festpreis-Pakete,
            Team-Karten, Vorher-Nachher-Material) sind Designmuster und entsprechen
            nicht zwingend den realen Daten des Betriebs. Verbindliche Angaben
            erhalten Sie ausschließlich direkt vom Unternehmen unter{" "}
            <a
              href={siteConfig.contact.phoneHref}
              className="hover:text-[var(--color-accent)]"
            >
              {siteConfig.contact.phone}
            </a>{" "}
            oder{" "}
            <a
              href={siteConfig.contact.emailHref}
              className="hover:text-[var(--color-accent)]"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>

        <section className="mt-8 space-y-2 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">Haftung für Inhalte</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die
            Richtigkeit, Vollständigkeit und Aktualität der Demo-Inhalte kann jedoch
            keine Gewähr übernommen werden. Eine Verpflichtung zur Überwachung
            übermittelter oder gespeicherter fremder Informationen besteht nach
            §§ 8 bis 10 TMG nicht.
          </p>
        </section>

        <section className="mt-8 space-y-2 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">Haftung für Links</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Diese Website enthält Links zu externen Webseiten Dritter, auf deren
            Inhalte kein Einfluss besteht. Für die Inhalte verlinkter Seiten ist
            stets der jeweilige Anbieter verantwortlich.
          </p>
        </section>

        <section className="mt-8 space-y-2 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">Urheberrecht</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Die durch den Seitenbetreiber erstellten Inhalte und Werke unterliegen
            dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung
            und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts
            bedürfen der schriftlichen Zustimmung.
          </p>
        </section>
      </div>
    </main>
  );
}
