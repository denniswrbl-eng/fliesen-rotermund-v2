"use client";

import { useReducer, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";

/**
 * MultiStepForm — 5 Schritte mit Inline-Disclosure (kein Modal).
 *
 * Schritte:
 *   1. Projekttyp     (Buttons-Grid)
 *   2. Größe in m²    (Buttons-Grid mit Bereichen)
 *   3. Stilrichtung   (Buttons-Grid)
 *   4. Wunschtermin   (Buttons-Grid)
 *   5. Kontakt        (Name, Telefon, E-Mail, optional Nachricht)
 *
 * State per useReducer (ein Single-Source-of-Truth-Object), Steps animiert
 * mit AnimatePresence. Submit ist heute ein Stub — Tag 6 hängt Resend dran.
 *
 * UX-Entscheidungen für Senioren-Zielgruppe:
 *  - Große Buttons (44px+ Tap-Target)
 *  - Auto-advance NICHT — User klickt aktiv weiter, behält Kontrolle
 *  - Pflichtfelder klar markiert, Fehler unter Feld inline
 *  - Zurück-Button immer da (außer Step 1)
 */

type FormState = {
  projektTyp: string;
  groesse: string;
  stil: string;
  termin: string;
  name: string;
  telefon: string;
  email: string;
  nachricht: string;
};

type Action =
  | { type: "set"; field: keyof FormState; value: string }
  | { type: "reset" };

const initialState: FormState = {
  projektTyp: "",
  groesse: "",
  stil: "",
  termin: "",
  name: "",
  telefon: "",
  email: "",
  nachricht: "",
};

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "set":
      return { ...state, [action.field]: action.value };
    case "reset":
      return initialState;
  }
}

const projekttypen = [
  "Badsanierung",
  "Küche",
  "Terrasse / Balkon",
  "Naturstein",
  "Mosaik",
  "Barrierefreies Bad",
];

const groessen = ["bis 5 m²", "5–10 m²", "10–20 m²", "über 20 m²", "weiß ich nicht"];

const stile = [
  "Modern",
  "Klassisch",
  "Naturstein-Optik",
  "Großformat",
  "Noch unentschieden",
];

const termine = [
  "Sofort möglich",
  "In 1–3 Monaten",
  "In 3–6 Monaten",
  "Später als 6 Monate",
  "Noch unklar",
];

export function MultiStepForm() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const totalSteps = 5;

  function validateStep(s: number): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (s === 0 && !state.projektTyp) e.projektTyp = "Bitte wählen.";
    if (s === 1 && !state.groesse) e.groesse = "Bitte wählen.";
    if (s === 2 && !state.stil) e.stil = "Bitte wählen.";
    if (s === 3 && !state.termin) e.termin = "Bitte wählen.";
    if (s === 4) {
      if (!state.name.trim()) e.name = "Bitte Namen angeben.";
      if (!state.telefon.trim() && !state.email.trim()) {
        e.telefon = "Telefon ODER E-Mail nötig.";
        e.email = "Telefon ODER E-Mail nötig.";
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(totalSteps - 1, s + 1));
  }
  function prev() {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
  }

  async function submit() {
    if (!validateStep(step)) return;
    setStatus("submitting");
    // Tag 6: hier kommt Resend-API dran. Aktuell Stub:
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-bg)]">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
          Vielen Dank.
        </h3>
        <p className="max-w-sm text-sm text-[var(--color-ink-muted)]">
          Ihre Anfrage ist bei uns. Wir melden uns innerhalb von 1–2 Werktagen
          telefonisch oder per E-Mail.
        </p>
        <p className="text-xs italic text-[var(--color-ink-muted)]">
          (Demo-Modus — keine echte Übermittlung. Tag 6 hängt Resend dran.)
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6 md:p-8">
      {/* Progress-Bar */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
          <span>
            Schritt {step + 1} / {totalSteps}
          </span>
          <span>{Math.round(((step + 1) / totalSteps) * 100)} %</span>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-[var(--color-line)]">
          <motion.div
            className="h-full bg-[var(--color-accent)]"
            initial={false}
            animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Step-Content */}
      <div className="min-h-[260px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <Step
                title="Was darf es sein?"
                subtitle="Wählen Sie den Projekttyp."
              >
                <ChipGrid
                  options={projekttypen}
                  value={state.projektTyp}
                  onChange={(v) => dispatch({ type: "set", field: "projektTyp", value: v })}
                  error={errors.projektTyp}
                />
              </Step>
            )}
            {step === 1 && (
              <Step
                title="Wie groß ist die Fläche?"
                subtitle="Eine Schätzung reicht — wir vermessen vor Ort genau."
              >
                <ChipGrid
                  options={groessen}
                  value={state.groesse}
                  onChange={(v) => dispatch({ type: "set", field: "groesse", value: v })}
                  error={errors.groesse}
                />
              </Step>
            )}
            {step === 2 && (
              <Step
                title="Welche Stilrichtung?"
                subtitle="Falls noch unklar: kein Problem, das klären wir im Showroom."
              >
                <ChipGrid
                  options={stile}
                  value={state.stil}
                  onChange={(v) => dispatch({ type: "set", field: "stil", value: v })}
                  error={errors.stil}
                />
              </Step>
            )}
            {step === 3 && (
              <Step title="Wann soll es losgehen?" subtitle="Realistisch — nicht der Wunschtermin.">
                <ChipGrid
                  options={termine}
                  value={state.termin}
                  onChange={(v) => dispatch({ type: "set", field: "termin", value: v })}
                  error={errors.termin}
                />
              </Step>
            )}
            {step === 4 && (
              <Step
                title="Wie erreichen wir Sie?"
                subtitle="Telefon ODER E-Mail — Sie entscheiden."
              >
                <div className="space-y-4">
                  <Field
                    label="Ihr Name"
                    required
                    value={state.name}
                    onChange={(v) => dispatch({ type: "set", field: "name", value: v })}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    label="Telefon"
                    type="tel"
                    value={state.telefon}
                    onChange={(v) => dispatch({ type: "set", field: "telefon", value: v })}
                    error={errors.telefon}
                    autoComplete="tel"
                  />
                  <Field
                    label="E-Mail"
                    type="email"
                    value={state.email}
                    onChange={(v) => dispatch({ type: "set", field: "email", value: v })}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <Field
                    label="Nachricht (optional)"
                    multiline
                    value={state.nachricht}
                    onChange={(v) => dispatch({ type: "set", field: "nachricht", value: v })}
                  />
                </div>
              </Step>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer-Buttons */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={prev}
          disabled={step === 0}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--color-ink-muted)] transition-colors disabled:opacity-30 enabled:hover:text-[var(--color-ink)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Zurück
        </button>

        {step < totalSteps - 1 ? (
          <button
            type="button"
            onClick={next}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-2 text-sm font-medium text-[var(--color-bg)] transition-colors duration-300 hover:bg-[var(--color-accent)]"
          >
            Weiter
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={status === "submitting"}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-cta)] px-6 py-2 text-sm font-medium text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-cta-hover)] disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Wird gesendet…
              </>
            ) : (
              <>
                Anfrage senden
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

/* ───────── interne Hilfs-Komponenten ───────── */

function Step({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
        {title}
      </h3>
      {subtitle ? (
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{subtitle}</p>
      ) : null}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function ChipGrid({
  options,
  value,
  onChange,
  error,
}: {
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {options.map((opt) => {
          const active = opt === value;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                active
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-bg)]"
                  : "border-[var(--color-line)] bg-[var(--color-bg)] text-[var(--color-ink)] hover:border-[var(--color-accent-soft)]"
              }`}
              aria-pressed={active}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {error ? (
        <p className="mt-3 text-xs text-[var(--color-accent)]">{error}</p>
      ) : null}
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  multiline = false,
  error,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  const id = `f-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]"
      >
        {label}
        {required ? " *" : ""}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-bg)] px-4 py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          className="w-full min-h-[48px] rounded-lg border border-[var(--color-line)] bg-[var(--color-bg)] px-4 py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
        />
      )}
      {error ? (
        <p className="mt-1.5 text-xs text-[var(--color-accent)]">{error}</p>
      ) : null}
    </div>
  );
}
