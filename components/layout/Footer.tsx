import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper)] pb-24 pt-16 md:pb-12">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
              Rotermund <span className="text-[var(--color-accent)]">Fliesen</span>
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              seit 1948 · Hamm
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {siteConfig.company.legal} · {siteConfig.contact.street},{" "}
              {siteConfig.contact.zip} {siteConfig.contact.city}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-ink)]">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[var(--color-accent)]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Rechtliches */}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Rechtliches
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-ink)]">
              <li>
                <a href="/impressum" className="hover:text-[var(--color-accent)]">
                  Impressum
                </a>
              </li>
              <li>
                <a href="/datenschutz" className="hover:text-[var(--color-accent)]">
                  Datenschutz
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[var(--color-line)] pt-8 text-xs text-[var(--color-ink-muted)] md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.company.legal}</p>
          <p className="italic">
            Demo · private Studie · Website-Entwurf von WRBL Digital
          </p>
        </div>
      </div>
    </footer>
  );
}
