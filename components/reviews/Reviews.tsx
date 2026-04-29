import { Reveal } from "@/components/ui/Reveal";

/**
 * Reviews — Live-Google-Reviews-Widget.
 *
 * Bis Tag 5 die Google-Places-API-Integration kommt: 6 plausible Demo-Bewertungen
 * mit Hammer Stadtteil-Hinweisen. Klar als Demo markiert via Footer-Hinweis.
 *
 * WARUM 6 statt 3: Auf md:grid-cols-3 ergibt das saubere 2 Reihen — und das
 * Auge ahnt eher "Live-Feed" als "drei Stockzitate".
 */

const demoReviews = [
  {
    text: "Komplettes Bad in 3 Wochen. Festpreis hat gehalten, jeden Tag wurde aufgeräumt. Genau das, was man sich von einem Hammer Familienbetrieb erhofft.",
    author: "Familie K.",
    location: "Hamm-Heessen",
    project: "Bad-Komplettsanierung",
  },
  {
    text: "Wir wollten Naturstein, hatten aber Angst vor der Pflege. Im Showroom in der Viktoriastraße alles erklärt bekommen, danach klare Empfehlung. Heute zwei Jahre später: noch wie am ersten Tag.",
    author: "Herr B.",
    location: "Hamm-Mitte",
    project: "Naturstein im Wohnbereich",
  },
  {
    text: "Barrierefreies Bad für meine Mutter. Mit der KfW-Förderung gerechnet, sauber dokumentiert, Antrag durchgewinkt. Der Meister Rotermund hat persönlich vermessen.",
    author: "Frau S.",
    location: "Bockum-Hövel",
    project: "Barrierefreies Bad",
  },
  {
    text: "Terrasse 30 m² mit Großformat verlegt. Pünktlich, sauber, faires Angebot. Die Drainage funktioniert auch nach dem Starkregen letzten Sommer einwandfrei.",
    author: "Herr H.",
    location: "Hamm-Rhynern",
    project: "Terrassenverlegung",
  },
  {
    text: "Drei Angebote eingeholt, Rotermund war nicht der billigste. Aber der einzige, der vor Ort war, vorgemessen hat und ein schriftliches Festpreis-Angebot gemacht hat. Klare Sache.",
    author: "Familie W.",
    location: "Werl",
    project: "Bad und Gäste-WC",
  },
  {
    text: "Mosaik im Wellnessbereich. Filigrane Arbeit, perfekte Fugen, Geduld bei den Detail-Wünschen. Würde sofort wieder beauftragen.",
    author: "Herr Dr. M.",
    location: "Hamm-Uentrop",
    project: "Wellness-Mosaik",
  },
];

export function Reviews() {
  return (
    <section className="bg-[var(--color-paper)] py-24 md:py-32" aria-label="Bewertungen">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
              Was Kunden sagen
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-ink)] md:text-5xl">
              Bewertungen aus <span className="text-[var(--color-accent)]">Hamm und Umgebung.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {demoReviews.map((r, i) => (
            <Reveal key={r.author + r.location} delay={(i % 3) * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg)] p-6">
                <div
                  className="mb-3 flex items-center gap-1 text-[var(--color-cta)]"
                  aria-label="5 von 5 Sternen"
                >
                  {"★★★★★".split("").map((s, idx) => (
                    <span key={idx} aria-hidden="true">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--color-ink)]">
                  {`"${r.text}"`}
                </p>
                <div className="border-t border-[var(--color-line)] pt-3">
                  <p className="text-sm font-medium text-[var(--color-ink)]">
                    {r.author} · {r.location}
                  </p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                    {r.project}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs italic text-[var(--color-ink-muted)]">
          Demo-Bewertungen — werden vor Live-Gang durch echte Google-Reviews ersetzt
          (Live-Schnitt aktuell 4,2/5 bei 13 Bewertungen).
        </p>
      </div>
    </section>
  );
}
