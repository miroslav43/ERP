import type { ReactNode } from "react";

/**
 * Învelișul unei benzi de landing — singurul loc unde se decid fundalul,
 * ritmul vertical și scara titlurilor de secțiune, pe toate paginile publice.
 *
 * ── DIN 21 OCT 2026 ──────────────────────────────────────────────────────────
 * Ritmul nu mai e purtat de rigle, ci de fundal: albul paginii, `suprafata`
 * (un gri-verde foarte deschis) pentru benzile care trebuie să se despartă de
 * vecine și cerneala pentru ce închide. O bandă albă după altă bandă albă își
 * păstrează o linie fină deasupra, ca paginile lungi să nu curgă într-una.
 *
 * Supratitlul nu mai e scris cu majuscule spațiate și mono: e o etichetă scurtă
 * în culoarea accentului, în cazul obișnuit al propoziției. Pe multe pagini el
 * poartă termenul căutat („Program de pontaj și HR”), deci rămâne text real.
 */
type Fundal = "hartie" | "suprafata" | "cerneala";
type Inaltime = "scurta" | "medie" | "inalta";

const INALTIMI: Readonly<Record<Inaltime, string>> = {
  scurta: "py-12 sm:py-16",
  medie: "py-14 sm:py-16",
  inalta: "py-16 sm:py-24",
};

const FUNDALURI: Readonly<Record<Fundal, string>> = {
  hartie: "bg-mk-hartie text-mk-text",
  suprafata: "bg-mk-suprafata text-mk-text",
  cerneala: "mk-cerneala bg-mk-cerneala text-mk-text-inv",
};

/** Scara titlului de secțiune, folosită și de benzile care nu trec prin `Banda`. */
export const TITLU_SECTIUNE =
  "font-mk-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance";

/** Eticheta de deasupra unui titlu: scurtă, în accent, fără majuscule. */
export function Supratitlu({
  children,
  inversat = false,
}: {
  children: ReactNode;
  inversat?: boolean;
}) {
  return (
    <p
      className={`text-[0.9375rem] leading-[1.4] font-semibold ${
        inversat ? "text-mk-accent-inv" : "text-mk-accent"
      }`}
    >
      {children}
    </p>
  );
}

export function Banda({
  id,
  fundal = "hartie",
  inaltime = "medie",
  supratitlu,
  titlu,
  lead,
  aliniereTitlu = "stanga",
  "data-tipar": tipar,
  children,
}: {
  id?: string;
  fundal?: Fundal;
  inaltime?: Inaltime;
  supratitlu?: string;
  titlu?: string;
  lead?: string;
  aliniereTitlu?: "stanga" | "larg" | "centru";
  /**
   * Convenția de tipărire a proiectului (globals.css, `@media print`). Până pe
   * 8 oct 2026, `Banda` nu-l transmitea: `<Banda data-tipar="ascunde">` compila
   * (atributele cu cratimă nu se verifică pe componente) și nu făcea nimic.
   */
  "data-tipar"?: "ascunde";
  children?: ReactNode;
}) {
  const cerneala = fundal === "cerneala";
  const centru = aliniereTitlu === "centru";
  return (
    <section
      id={id}
      data-tipar={tipar}
      data-banda={fundal}
      className={`scroll-mt-20 ${FUNDALURI[fundal]}`}
    >
      <div className="max-w-mk mx-auto w-full px-[clamp(1rem,4vw,2.5rem)]">
        {/* Linia de deasupra o decide `globals.css` (`.mk-banda-rigla`): apare
            doar între două benzi albe, nu după o bandă colorată. */}
        <div className={`${fundal === "hartie" ? "mk-banda-rigla" : ""} ${INALTIMI[inaltime]}`}>
          {(supratitlu !== undefined || titlu !== undefined) && (
            <header
              className={
                centru
                  ? "mx-auto max-w-[44rem] text-center"
                  : aliniereTitlu === "larg"
                    ? "max-w-[52rem]"
                    : "max-w-[44rem]"
              }
            >
              {supratitlu !== undefined && (
                <Supratitlu inversat={cerneala}>{supratitlu}</Supratitlu>
              )}
              {titlu !== undefined && <h2 className={`${TITLU_SECTIUNE} mt-3`}>{titlu}</h2>}
            </header>
          )}
          {lead !== undefined && (
            <p
              className={`mt-5 max-w-[60ch] text-[1.125rem] leading-[1.6] text-pretty ${
                cerneala ? "text-mk-text-inv-slab" : "text-mk-text-slab"
              } ${centru ? "mx-auto text-center" : ""}`}
            >
              {lead}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Eticheta mono de 11px, folosită pentru coduri, actori și stări. */
export function EticheteMono({
  children,
  ton = "slab",
}: {
  children: ReactNode;
  ton?: "slab" | "tare";
}) {
  return (
    <span
      className={`font-mk-date text-[0.6875rem] font-medium tracking-[0.14em] uppercase ${
        ton === "slab" ? "text-mk-text-slab" : ""
      }`}
    >
      {children}
    </span>
  );
}
