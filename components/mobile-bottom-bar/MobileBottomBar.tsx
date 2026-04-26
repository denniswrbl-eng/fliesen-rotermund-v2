"use client";

import { Phone, MessageCircle, FileEdit } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * Sticky Mobile-Bottom-Bar.
 * Drei gleichwertige Buttons: Anrufen / WhatsApp / Anfrage.
 * Senioren-Zielgruppe: Telefon-First, immer einen Tap zum Anruf.
 */
export function MobileBottomBar() {
  const whatsapp = siteConfig.contact.whatsapp;
  const whatsappHref = whatsapp
    ? `https://wa.me/${whatsapp.replace(/\D/g, "")}`
    : siteConfig.contact.phoneHref;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-[var(--color-line)] bg-[var(--color-paper)]/95 backdrop-blur-md md:hidden"
      aria-label="Schnell-Aktionen"
    >
      <a
        href={siteConfig.contact.phoneHref}
        className="flex flex-col items-center justify-center gap-1 py-3 text-xs text-[var(--color-ink)] transition-colors hover:bg-[var(--color-bg)] active:bg-[var(--color-bg)]"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Anrufen
      </a>
      <a
        href={whatsappHref}
        className="flex flex-col items-center justify-center gap-1 border-x border-[var(--color-line)] py-3 text-xs text-[var(--color-ink)] transition-colors hover:bg-[var(--color-bg)] active:bg-[var(--color-bg)]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        WhatsApp
      </a>
      <a
        href="#kontakt"
        className="flex flex-col items-center justify-center gap-1 py-3 text-xs text-[var(--color-ink)] transition-colors hover:bg-[var(--color-bg)] active:bg-[var(--color-bg)]"
      >
        <FileEdit className="h-5 w-5" aria-hidden="true" />
        Anfrage
      </a>
    </nav>
  );
}
