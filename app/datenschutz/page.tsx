import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Datenschutz · ${siteConfig.company.short}`,
  robots: { index: false, follow: false },
};

/**
 * Datenschutz-Erklärung — DEMO-PHASE.
 *
 * Knapp gehalten, beschreibt die tatsächliche technische Realität der Demo:
 *  - Cloudflare Workers + OpenNext (Hosting)
 *  - Plausible (Analytics, geplant)
 *  - Resend (Form-Submit, Tag 6)
 *  - Lenis (Smooth-Scroll, lokal, keine Datenübermittlung)
 *
 * Bei Übergabe an Rotermund: Verantwortliche Stelle anpassen,
 * Plausible-Status klären, Sub-Processor-Liste konkretisieren.
 */
export default function DatenschutzPage() {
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
          Datenschutz
        </h1>

        <p className="mt-4 text-sm italic text-[var(--color-ink-muted)]">
          Stand: {new Date().toLocaleDateString("de-DE", { year: "numeric", month: "long" })} ·
          Demo-Version, vor Live-Gang an die tatsächliche technische Konfiguration anzupassen.
        </p>

        <section className="mt-10 space-y-3 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">
            § 1 Verantwortliche Stelle
          </h2>
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Demo-Seite ist
            Dennis Wrobel, Ostenallee 55b, 59063 Hamm (Kontakt siehe{" "}
            <Link href="/impressum" className="underline hover:text-[var(--color-accent)]">
              Impressum
            </Link>
            ). Bei Übernahme durch {siteConfig.company.short} wird diese Angabe ersetzt.
          </p>
        </section>

        <section className="mt-8 space-y-3 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">§ 2 Hosting</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Diese Website wird über Cloudflare (Cloudflare Inc., USA) ausgeliefert.
            Cloudflare verarbeitet im Rahmen des Hostings technische Zugriffsdaten
            (IP-Adresse, Anfrage-Headers, Zeitstempel, aufgerufene URL) zur
            Auslieferung der Inhalte und zum Schutz vor Angriffen. Rechtsgrundlage:
            Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an stabilem Betrieb).
            Datentransfer in die USA erfolgt auf Basis der EU-Standardvertragsklauseln.
          </p>
        </section>

        <section className="mt-8 space-y-3 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">§ 3 Cookies</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Diese Website setzt keine Tracking-Cookies. Es werden ausschließlich
            technisch notwendige Daten im Browser gespeichert (z.B. Position des
            Vorher-Nachher-Sliders), die ohne Zustimmung verarbeitet werden dürfen
            (§ 25 Abs. 2 Nr. 2 TTDSG).
          </p>
        </section>

        <section className="mt-8 space-y-3 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">§ 4 Reichweitenmessung (Plausible)</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            <em>Aktivierung geplant.</em> Bei Live-Gang setzen wir Plausible
            Analytics (Plausible Insights OÜ, Estland, EU) ein. Plausible ist
            cookieless, anonymisiert IP-Adressen serverseitig und übermittelt keine
            Daten in Drittländer. Eine Einwilligung ist nicht erforderlich.
          </p>
        </section>

        <section className="mt-8 space-y-3 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">§ 5 Kontaktformular</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Das Anfrageformular auf dieser Seite ist in der Demo-Phase ein
            <strong> Testmodus</strong> — Eingaben werden NICHT übermittelt oder
            gespeichert. Bei Live-Gang erfolgt der Versand der Formulardaten über
            Resend (Resend Inc., USA) an die im Impressum genannte E-Mail-Adresse.
            Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Anbahnung Vertragsverhältnis).
            Datentransfer in die USA erfolgt auf Basis der EU-Standardvertragsklauseln.
            Speicherdauer: bis zur Erledigung der Anfrage, längstens 12 Monate.
          </p>
        </section>

        <section className="mt-8 space-y-3 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">
            § 6 Externe Karten / Reviews (geplant)
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Die Einbindung von Google Maps und Google Reviews ist geplant, in
            der Demo aktuell jedoch nicht aktiv. Bei späterer Aktivierung erfolgt
            das Laden externer Inhalte erst nach Klick auf einen Consent-Button
            (Click-to-Load), bis dahin werden keine Daten an Google übertragen.
          </p>
        </section>

        <section className="mt-8 space-y-3 text-base text-[var(--color-ink)]">
          <h2 className="font-[family-name:var(--font-display)] text-xl">§ 7 Ihre Rechte</h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre
            gespeicherten personenbezogenen Daten (Art. 15 DSGVO), Berichtigung
            (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18),
            Widerspruch (Art. 21) und Datenübertragbarkeit (Art. 20). Es besteht
            zudem ein Beschwerderecht bei der zuständigen Aufsichtsbehörde
            (in NRW: LDI NRW, Düsseldorf).
          </p>
        </section>
      </div>
    </main>
  );
}
