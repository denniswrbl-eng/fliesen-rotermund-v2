# fliesen-rotermund-v2

Demo-Website für **Rotermund Fliesen GmbH & Co. KG** (Hamm).
Komplett-Neubau, Niveau-Anker `bjj-gym-template`, aber handwerker-optimiert.

## Tech-Stack

- Next.js 16 App Router · TypeScript strict (`noUncheckedIndexedAccess`)
- Tailwind 4 mit `@theme`-Direktive
- Framer Motion (`motion/react`), Lenis Smooth-Scroll
- Resend (Form-Mails)
- Cloudflare Workers + `@opennextjs/cloudflare` (Hosting)
- Plausible (Analytics)

**Kein Three.js / WebGL** — bewusst weggelassen, weil Zielgruppe (45–70-jährige Privatkunden in Hamm) nicht tech-affin ist.

## Setup

```powershell
pnpm install
pnpm dev
```

Browser: http://localhost:3000

## Specs

Im Vault unter `01_Business/30_Clients/Rotermund-Hamm/tech/`:

- `Site-Spec-v2.md` — Gesamt-Architektur
- `spec-hero.md` — Hero-Section Detail
- `spec-cloudflare-deploy.md` — Workers + OpenNext Setup
- `Setup-Anleitung.md` — Schritt-für-Schritt
- `Recherche-2026-04-26.md` — Konsolidierte Kundenrecherche

## Status

| Tag | Inhalt | Status |
|---|---|---|
| 1 | Scaffold, Tokens, Section-Stubs, TopBar, Hero-Layout | aktuell |
| 2 | Hero polish + Foto + Number-Counter | offen |
| 3 | Heritage-Timeline animieren + Garantien polish | offen |
| 4 | Showroom + Marken-Marquee + Vorher-Nachher-Slider | offen |
| 5 | Team-Polish + Pricing-Hover + Google-Reviews-API | offen |
| 6 | Multi-Step-Form + Resend-Submit | offen |
| 7 | Rechtsseiten + Lighthouse + Cloudflare-Deploy | offen |

## Wichtig

- **Kein `git push` ohne Bestätigung von Dennis**
- **Keine API-Keys ins Repo** — `.env.local` ist gitignored, `.env.example` als Vorlage
- **Demo-Phase:** Site ist `noindex`, nicht für die Öffentlichkeit
