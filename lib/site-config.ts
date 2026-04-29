/**
 * Single source of truth für alle Firmendaten von Fliesen Rotermund.
 * Bei Änderungen hier — Sections ziehen automatisch nach.
 *
 * Verifikation siehe `Recherche-2026-04-26.md` im Vault.
 * Widersprüche zu Öffnungszeiten + Marken-Liste sind dort markiert
 * und vor Live-Gang mit Torsten zu klären.
 */

export const siteConfig = {
  company: {
    legal: "H. und F. Rotermund GmbH & Co. KG",
    short: "Rotermund Fliesen",
    tagline: "Hamms erfahrenstes Fliesenhandwerk seit 1948.",
    claim: "Beratung, Handel und Verlegung — alles aus einer Hand.",
    foundedYear: 1948,
    generation: 3,
  },

  /* Eckdaten als Counter-Werte für die Heritage-Section */
  stats: {
    yearsActive: 78, // wird ggf. dynamisch berechnet (currentYear - foundedYear)
    generations: 3,
    showroomSamples: 300,
    teamSize: 15,
  },

  /* Generations-Story für Timeline */
  history: [
    {
      year: 1948,
      title: "Gründung",
      person: "Hermann Rotermund",
      text: "Hermann Rotermund legt den Grundstein für den Fliesenfachbetrieb in Hamm.",
    },
    {
      year: 1965,
      title: "Zweite Generation",
      person: "Wolfgang Rotermund",
      text: "Wolfgang Rotermund († 2022) übernimmt und erweitert das Geschäft um die eigene Ausstellung.",
    },
    {
      year: 2007,
      title: "Dritte Generation",
      person: "Torsten Rotermund",
      text: "Fliesenlegermeister Torsten Rotermund führt die Tradition mit moderner Technik und handwerklicher Präzision fort.",
    },
    {
      year: new Date().getFullYear(),
      title: "Heute",
      person: "15 Mitarbeiter",
      text: "Eigene Ausstellung mit rund 300 Mustern, Komplettsanierungen, eingespieltes Team.",
    },
  ],

  /* Kontakt — Telefon-Format wichtig für tel:-Links auf Mobile */
  contact: {
    street: "Viktoriastraße 136",
    zip: "59067",
    city: "Hamm",
    cityDistrict: "Hamm-Mitte",
    phone: "02381 940510",
    phoneHref: "tel:+4923812940510",
    fax: "02381 9405118",
    email: "info@fliesen-rotermund.de",
    emailHref: "mailto:info@fliesen-rotermund.de",
    /* WhatsApp-Nummer wird in Demo aus ENV gezogen, hier nur Fallback */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  },

  /* TODO: Öffnungszeiten vor Live-Gang mit Torsten verifizieren.
   * Quellen-Widerspruch: Claude-Recherche sagt Mo–Do 8–17 / Fr 8–13,
   * alte Vault-Note sagt Mo–Fr 10–18 / Sa 10–13.
   * In der Demo Platzhalter. */
  hours: [
    { days: "Montag – Freitag", time: "10:00 – 18:00 Uhr" },
    { days: "Samstag", time: "10:00 – 13:00 Uhr" },
    { days: "Sonntag", time: "Geschlossen" },
  ],

  /* Trust-Anker für Hero und Trust-Strip */
  trustBadges: [
    { label: "Echter Hammer Betrieb", since: 2014 },
    { label: "PASSGENAU Profihandwerk" },
    { label: "IHK-Meisterbetrieb" },
    { label: "300-Muster-Showroom" },
  ],

  /* Garantien-Trio — direkter Konter zu den Pain-Points der Negativ-Bewertung */
  guarantees: [
    {
      title: "Festpreis schriftlich",
      text: "Ihr Angebot ist bindend. Keine Nachverhandlungen, keine Überraschungen.",
    },
    {
      title: "Termintreue",
      text: "Termine schriftlich, Verzug regeln wir transparent — wir wissen, dass Sie Ihr Bad zurück wollen.",
    },
    {
      title: "Saubere Baustelle",
      text: "Wir räumen täglich auf. Ihr Zuhause bleibt bewohnbar, auch während der Sanierung.",
    },
  ],

  /* Leistungen — 6-Karten-Grid mit Hover-Detail */
  services: [
    {
      slug: "bad",
      title: "Badsanierung",
      summary: "Komplettsanierung aus einer Hand. Planung, Materialwahl, Verlegung.",
      details: [
        "Demontage und Entsorgung",
        "Wand- und Bodenfliesen",
        "Walk-in-Dusche oder Wanne",
        "Sanitärinstallation in Koordination",
      ],
    },
    {
      slug: "kueche",
      title: "Küche",
      summary: "Wand- und Bodenfliesen für Küchen aller Stilrichtungen.",
      details: [
        "Spritzschutz-Verlegung",
        "Großformat oder Mosaik",
        "Reinigungsfreundliche Fugen",
        "Anpassung an Küchenmöbel",
      ],
    },
    {
      slug: "terrasse",
      title: "Terrasse & Balkon",
      summary: "Witterungsbeständige Außenbereiche mit Stil und Substanz.",
      details: [
        "Frostsichere Verlegung",
        "Drainagemörtel-System",
        "Rutschhemmende Beläge",
        "Sockel- und Anschlussdetails",
      ],
    },
    {
      slug: "naturstein",
      title: "Naturstein",
      summary: "Marmor, Travertin, Granit — fachgerecht verlegt und gepflegt.",
      details: [
        "Materialberatung im Showroom",
        "Imprägnierung und Versiegelung",
        "Bodensowie Wandverlegung",
        "Pflegehinweise inklusive",
      ],
    },
    {
      slug: "mosaik",
      title: "Mosaik",
      summary: "Feine Mosaikarbeiten für Akzente in Bad, Küche oder Wellnessbereich.",
      details: [
        "Glas-, Stein- oder Metallmosaik",
        "Akzentwände und Nischen",
        "Maßgenaue Zuschnitte",
        "Filigrane Fugentechnik",
      ],
    },
    {
      slug: "barrierefrei",
      title: "Barrierefreies Bad",
      summary: "Altersgerechte Sanierung mit KfW-/Pflegekassen-Förderung.",
      details: [
        "Bodengleiche Dusche",
        "Stützgriffe und Sitze",
        "Förderantrag-Beratung",
        "DIN-18040-konform",
      ],
    },
  ],

  /* Marken im Showroom — laut Impressum-Auszug der alten Site (Recherche 2026-04-26) */
  brands: [
    "Monocibec",
    "Chronos",
    "Ibero",
    "Kronos",
    "Steuler-Design",
    "Jasba",
    "Comedil",
  ],

  /* Festpreis-Pakete S/M/L — vor Live-Gang mit Torsten validieren */
  pricingPackages: [
    {
      size: "S",
      title: "Bad Klein",
      sqm: "bis 6 m²",
      priceFrom: 8500,
      includes: [
        "Demontage + Entsorgung",
        "Untergrundvorbereitung",
        "Wand- und Bodenfliesen",
        "Sanitärobjekte einbauen",
      ],
    },
    {
      size: "M",
      title: "Bad Mittel",
      sqm: "6–10 m²",
      priceFrom: 14500,
      includes: [
        "Alles aus Paket S",
        "Walk-in-Dusche oder Wanne",
        "Beleuchtungsplanung",
        "Heizkörper-Tausch",
      ],
    },
    {
      size: "L",
      title: "Bad Premium",
      sqm: "ab 10 m²",
      priceFrom: 22000,
      includes: [
        "Alles aus Paket M",
        "Naturstein- oder Großformat-Verlegung",
        "Spa-Elemente (Dampfdusche, Beleuchtung)",
        "Komplettkoordination aller Gewerke",
      ],
    },
  ],

  /* Navigation — One-Scroller, Anker-Links */
  nav: [
    { label: "Geschichte", href: "#heritage" },
    { label: "Leistungen", href: "#leistungen" },
    { label: "Showroom", href: "#showroom" },
    { label: "Projekte", href: "#projekte" },
    { label: "Team", href: "#team" },
    { label: "Pakete", href: "#pakete" },
    { label: "Kontakt", href: "#kontakt" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
