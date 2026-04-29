# Hero-Bild — Specs

Datei: `hero.webp` (zwingend dieser Name, sonst `HeroSection.tsx` anpassen).

## Anforderungen

- Format: WebP (Fallback AVIF optional als `hero.avif` — Next.js liefert je nach Browser aus, wenn beide da sind)
- Auflösung: 2400×1600 px (3:2), wird responsive gesourced
- Dateigröße: <200 KB (Ziel ~120–180 KB bei q=72–78)
- Motiv: Naturstein-Bad oder grossformatige Fliesenfläche, **warmes Licht**, Erd-/Bordeauxtöne kompatibel
- Komposition: rechte Bildhälfte zeigt Motiv klar, linke Hälfte ruhig (Text liegt links drüber)
- KEIN sichtbares Logo / Markenname / Mensch im Bild

## Quelle

Unsplash oder Pexels (beide CC0-ähnlich, kommerziell nutzbar ohne Attribution).

Suchbegriffe die funktionieren:
- "natural stone bathroom warm"
- "travertine bathroom"
- "stone wall warm light"
- "luxury bathroom marble warm"

Konkrete Empfehlungen (vor Versand prüfen, nicht alle bleiben dauerhaft online):
- Unsplash: `photo-1552321554-5fefe8c9ef14`, `photo-1620626011761-996317b8d101`, `photo-1600607687939-ce8a6c25118c`
- Pexels: Suche "bathroom marble" / "travertine"

## Optimieren

```bash
# Mit cwebp (Google webp-tools)
cwebp -q 75 -resize 2400 0 input.jpg -o public/images/hero.webp

# Oder mit ImageMagick
magick input.jpg -resize 2400x -quality 75 -define webp:method=6 public/images/hero.webp

# Optional AVIF (~30% kleiner)
avifenc -q 60 -s 6 input.jpg public/images/hero.avif
```

Nach Austausch: `pnpm dev` neu starten, Lighthouse-Run zur Verifikation.
