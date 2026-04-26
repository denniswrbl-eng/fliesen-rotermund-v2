/**
 * JSON-LD Schema.org Generators für lokale SEO.
 * Phase 2 wird AggregateRating + FAQPage + Service ergänzt.
 */

import { siteConfig } from "@/lib/site-config";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://fliesen-rotermund.de/#localbusiness",
    name: siteConfig.company.short,
    legalName: siteConfig.company.legal,
    description: siteConfig.company.tagline,
    foundingDate: `${siteConfig.company.foundedYear}-01-01`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.street,
      postalCode: siteConfig.contact.zip,
      addressLocality: siteConfig.contact.city,
      addressCountry: "DE",
    },
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    areaServed: [
      "Hamm",
      "Werl",
      "Soest",
      "Bergkamen",
      "Unna",
      "Kamen",
      "Welver",
      "Lippetal",
      "Ahlen",
    ],
  };
}
