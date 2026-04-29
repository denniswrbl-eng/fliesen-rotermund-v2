import { siteConfig } from "@/lib/site-config";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { MultiStepForm } from "./MultiStepForm";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Kontakt-Section + Multi-Step-Anfrage-Form.
 * Form-Logik in MultiStepForm.tsx ausgelagert (5 Schritte, useReducer).
 * Tag 6 hängt Resend-API an den Submit-Stub.
 */
export function ContactForm() {
  return (
    <section id="kontakt" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Kontakt
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
              Sprechen wir über Ihr Projekt.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Kontakt-Block */}
          <Reveal>
            <div className="space-y-8">
              <ContactItem
                icon={<Phone className="h-5 w-5" />}
                label="Telefon"
                value={siteConfig.contact.phone}
                href={siteConfig.contact.phoneHref}
              />
              <ContactItem
                icon={<Mail className="h-5 w-5" />}
                label="E-Mail"
                value={siteConfig.contact.email}
                href={siteConfig.contact.emailHref}
              />
              <ContactItem
                icon={<MapPin className="h-5 w-5" />}
                label="Showroom"
                value={`${siteConfig.contact.street}, ${siteConfig.contact.zip} ${siteConfig.contact.city}`}
              />
              <div>
                <div className="mb-3 flex items-center gap-3 text-[var(--color-accent)]">
                  <Clock className="h-5 w-5" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                    Öffnungszeiten
                  </span>
                </div>
                <ul className="space-y-1 text-sm text-[var(--color-ink)]">
                  {siteConfig.hours.map((h) => (
                    <li key={h.days}>
                      <span className="text-[var(--color-ink-muted)]">{h.days}: </span>
                      {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Multi-Step-Form */}
          <Reveal delay={0.1}>
            <MultiStepForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="mb-2 flex items-center gap-3 text-[var(--color-accent)]">
        {icon}
        <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">{label}</span>
      </div>
      <p className="text-lg text-[var(--color-ink)]">{value}</p>
    </>
  );
  return href ? (
    <a href={href} className="block transition-colors hover:text-[var(--color-accent)]">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}
