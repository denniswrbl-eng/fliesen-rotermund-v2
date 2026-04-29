import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfterCard } from "./BeforeAfterCard";

/**
 * Vorher-Nachher-Section.
 *
 * Demo-Phase: 4 Karten mit CSS-Material-Stand-Ins (alte Fliese vs. neue Fliese
 * via Gradient + Tile-Pattern). Beim Tausch auf echte Fotos: in `cards`-Array
 * statt der MaterialTile-Komponenten einfach <Image src=...> einfügen.
 */

const cards = [
  {
    caption: "Bad-Sanierung Hamm-Heessen — alte 90er-Fliesen → Naturstein-Optik",
    before: <MaterialTile variant="alt-90er" />,
    after: <MaterialTile variant="travertin" />,
  },
  {
    caption: "Küche Bockum-Hövel — kleinformatig grau → Großformat warm",
    before: <MaterialTile variant="grau-klein" />,
    after: <MaterialTile variant="grossformat-creme" />,
  },
  {
    caption: "Walk-in-Dusche Hamm-Mitte — alte Wanne → bodengleich Marmor",
    before: <MaterialTile variant="wanne-alt" />,
    after: <MaterialTile variant="marmor" />,
  },
  {
    caption: "Terrasse Hamm-Rhynern — verwitterte Platten → frostsichere Verlegung",
    before: <MaterialTile variant="terrasse-alt" />,
    after: <MaterialTile variant="terrasse-neu" />,
  },
];

export function BeforeAfter() {
  return (
    <section id="projekte" className="bg-[var(--color-bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Projekte
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl lg:text-6xl">
              Aus alt wird wertbeständig.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--color-ink-muted)]">
              Den Schieber bewegen — links der Zustand vorher, rechts nach der Sanierung.
              Pfeiltasten funktionieren auch.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.caption} delay={(i % 2) * 0.1}>
              <BeforeAfterCard
                before={c.before}
                after={c.after}
                caption={c.caption}
              />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-sm italic text-[var(--color-ink-muted)]">
          Demo-Material — bei Beauftragung werden eigene Vorher-Nachher-Fotos aus
          Hammer Projekten eingesetzt.
        </p>
      </div>
    </section>
  );
}

/**
 * MaterialTile — CSS-only Material-Visualisierung als Bild-Stand-In.
 * Jede Variante kombiniert Gradient + Tile-Grid, um eine Material-Anmutung
 * zu erzeugen (alte vergilbte Fliese, neuer Naturstein, etc.).
 *
 * Beim Echtbild-Tausch: dieses File komplett rauswerfen,
 * stattdessen <Image src="..."/> in den cards[]-Array.
 */
function MaterialTile({
  variant,
}: {
  variant:
    | "alt-90er"
    | "travertin"
    | "grau-klein"
    | "grossformat-creme"
    | "wanne-alt"
    | "marmor"
    | "terrasse-alt"
    | "terrasse-neu";
}) {
  const styles: Record<typeof variant, { bg: string; tile: string; size: string }> = {
    "alt-90er": {
      bg: "linear-gradient(135deg, #cdb89c 0%, #b09b80 100%)",
      tile:
        "linear-gradient(45deg, transparent 48%, rgba(0,0,0,0.08) 49%, rgba(0,0,0,0.08) 51%, transparent 52%)",
      size: "40px 40px",
    },
    travertin: {
      bg: "linear-gradient(135deg, #e8d9c0 0%, #c89a7e 60%, #7a2e1f 100%)",
      tile:
        "repeating-linear-gradient(95deg, rgba(255,255,255,0.06) 0 4px, transparent 4px 14px)",
      size: "100% 100%",
    },
    "grau-klein": {
      bg: "linear-gradient(135deg, #9a9590 0%, #7d7872 100%)",
      tile:
        "linear-gradient(45deg, transparent 48%, rgba(0,0,0,0.12) 49%, rgba(0,0,0,0.12) 51%, transparent 52%)",
      size: "20px 20px",
    },
    "grossformat-creme": {
      bg: "linear-gradient(135deg, #f4ead8 0%, #d9c4a3 100%)",
      tile:
        "linear-gradient(45deg, transparent 49%, rgba(122,46,31,0.06) 50%, transparent 51%)",
      size: "120px 80px",
    },
    "wanne-alt": {
      bg: "linear-gradient(180deg, #c8c2bb 0%, #aaa49d 60%, #d6d0c8 60%, #c8c2bb 100%)",
      tile:
        "linear-gradient(45deg, transparent 48%, rgba(0,0,0,0.10) 49%, rgba(0,0,0,0.10) 51%, transparent 52%)",
      size: "30px 30px",
    },
    marmor: {
      bg: "linear-gradient(135deg, #f7f2e9 0%, #d6c4a8 100%)",
      tile:
        "repeating-linear-gradient(120deg, rgba(122,46,31,0.05) 0 2px, transparent 2px 22px)",
      size: "100% 100%",
    },
    "terrasse-alt": {
      bg: "linear-gradient(180deg, #8a8378 0%, #5c5650 100%)",
      tile:
        "linear-gradient(0deg, transparent 49%, rgba(0,0,0,0.18) 50%, transparent 51%), linear-gradient(90deg, transparent 49%, rgba(0,0,0,0.18) 50%, transparent 51%)",
      size: "60px 60px, 60px 60px",
    },
    "terrasse-neu": {
      bg: "linear-gradient(180deg, #b8945a 0%, #7a4f30 100%)",
      tile:
        "linear-gradient(0deg, transparent 49%, rgba(0,0,0,0.10) 50%, transparent 51%), linear-gradient(90deg, transparent 49%, rgba(0,0,0,0.10) 50%, transparent 51%)",
      size: "120px 60px, 120px 60px",
    },
  };

  const style = styles[variant];

  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `${style.tile}, ${style.bg}`,
        backgroundSize: `${style.size}, 100% 100%`,
        backgroundBlendMode: "multiply",
      }}
      aria-hidden="true"
    />
  );
}
