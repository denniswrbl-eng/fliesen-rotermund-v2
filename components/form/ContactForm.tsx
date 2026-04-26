"use client";

import { siteConfig } from "@/lib/site-config";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

/**
 * Kontakt-Section + Multi-Step-Anfrage-Form.
 * Tag-1: einfache Form + Kontakt-Block. Tag 6 baut Multi-Step + Resend-Submit aus.
 */
export function ContactForm() {
  return (
    <section id="kontakt" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
            Kontakt
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
            Sprechen wir über Ihr Projekt.
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Kontakt-Block */}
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

          {/* Form-Platzhalter */}
          <form className="space-y-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-8">
            <p className="text-sm text-[var(--color-ink-muted)]">
              Tag-1-Platzhalter. Tag 6 baut Multi-Step-Form mit Resend-Submit aus.
            </p>

            <Input label="Ihr Name" name="name" required />
            <Input label="E-Mail" name="email" type="email" required />
            <Input label="Telefon" name="phone" type="tel" />
            <Textarea label="Ihr Projekt" name="message" rows={4} required />

            <button
              type="button"
              className="w-full rounded-full bg-[var(--color-cta)] px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-cta-hover)]"
            >
              Anfrage senden (Demo)
            </button>
          </form>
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

function Input({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-bg)] px-4 py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
      />
    </label>
  );
}

function Textarea({
  label,
  name,
  rows,
  required = false,
}: {
  label: string;
  name: string;
  rows: number;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
        {label}
        {required ? " *" : ""}
      </span>
      <textarea
        name={name}
        rows={rows}
        required={required}
        className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-bg)] px-4 py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
      />
    </label>
  );
}
