import Link from "next/link";

import { lunar, MODULE_NUCLEU, PACHETE, sumaSeparat } from "@/content/landing/preturi";
import type { ContinutLanding } from "@/content/landing/tipuri";

import { Banda } from "../banda";
import { Foaia } from "../foaia";
import { ancoraRand } from "@/content/legal/cuprins";

/**
 * Benzile de vânzare folosite în afara paginii de start: dovada și grila de
 * pachete (pe `/preturi`), pașii de pornire (pe `/preturi`), siguranța datelor
 * în cuvinte simple (pe `/incredere`), foaia lunii închise (pe
 * `/comparatie/excel`) și întrebările lungi (pe `/intrebari`).
 *
 * Până pe 21 oct 2026 toate stăteau pe pagina de start. Refacerea le-a mutat pe
 * pagina care le corespunde, în loc să le arunce — raportul
 * `docs/comercial/refacere-site-2026-10-21.md` §8 are lista.
 */
type ProprietatiBanda = { readonly text: ContinutLanding };

/**
 * Foaia colectivă a lunii, mutată din erou (7 oct) pe `/comparatie/excel` pe
 * 21 oct 2026. E răspunsul cel mai bun la „de ce nu Excel?”: totalurile se
 * închid și pe rânduri, și pe coloane, randate pe server, funcționale fără JS.
 */
export function BandaLunaInchisa({ text }: ProprietatiBanda) {
  return (
    <Banda id="luna-inchisa" inaltime="medie">
      <div className="[&>figure]:mt-6">
        <p className="max-w-[62ch] text-[1.0625rem] leading-[1.6] text-pretty">
          {text.foaie.punte}
        </p>
        <Foaia text={text.foaie} />
      </div>
    </Banda>
  );
}

export function BandaDovada({ text }: ProprietatiBanda) {
  return (
    <Banda id="dovada" inaltime="scurta">
      <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {text.dovada.randuri.map((rand) => (
          <div key={rand.eticheta}>
            <dt className="font-mk-display text-[2.25rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">
              {rand.valoare}
            </dt>
            <dd className="mt-2">
              <span className="block text-[1rem] font-semibold">{rand.eticheta}</span>
              <span className="text-mk-text-slab mt-1 block max-w-[34ch] text-[0.9375rem] leading-[1.5]">
                {rand.nota}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </Banda>
  );
}

/** Grila de pachete. Exportată separat: o folosește și pagina `/preturi`. */
export function GrilaPachete({ text }: ProprietatiBanda) {
  const numeModul = new Map(
    text.module.grupuri.flatMap((grup) => grup.module).map((modul) => [modul.cheie, modul.titlu]),
  );

  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {text.preturi.planuri.map((plan) => {
        const pachet = PACHETE.find((p) => p.cheie === plan.cheie);
        if (pachet === undefined) return null;
        const separat = sumaSeparat(pachet);
        // NU `module`: Next interzice atribuirea variabilei cu numele ăsta
        // (`@next/next/no-assign-module-variable`) — se ciocnește cu obiectul
        // `module` din CommonJS și rupe bundle-ul în moduri greu de urmărit.
        const deAfisat = pachet.optionale.length === 0 ? MODULE_NUCLEU : pachet.optionale;

        return (
          <div
            key={plan.cheie}
            className={`bg-mk-hartie flex flex-col rounded-2xl border p-6 sm:p-7 ${
              pachet.recomandat === true
                ? "border-mk-accent mk-ridicat border-2"
                : "border-mk-liniatura"
            }`}
          >
            <h3 className="font-mk-display text-[1.375rem] leading-[1.15] font-semibold tracking-[-0.015em]">
              {plan.nume}
            </h3>
            <p className="text-mk-text-slab mt-2 min-h-[3rem] text-[0.875rem] leading-[1.5]">
              {plan.pentru}
            </p>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mk-display text-[1.75rem] leading-none font-semibold tracking-[-0.02em] tabular-nums">
                {lunar(pachet.pret, text.limba)}
              </span>
              {separat > pachet.pret && (
                <span className="font-mk-date text-mk-text-slab text-[0.8125rem] tabular-nums line-through">
                  {text.preturi.inLocDe} {separat}
                </span>
              )}
            </p>
            <ul className="border-mk-liniatura mt-5 flex-1 space-y-1.5 border-t pt-4">
              {pachet.optionale.length > 0 && (
                <li className="text-mk-text-slab pb-1 text-[0.8125rem] font-semibold">
                  {text.preturi.pesteNucleu}
                </li>
              )}
              {deAfisat.map((cheie) => (
                <li key={cheie} className="text-[0.9375rem] leading-[1.4]">
                  {numeModul.get(cheie) ?? cheie}
                </li>
              ))}
            </ul>
            <Link
              href={text.hero.ctaPrimar.href}
              // Numele poartă pachetul: altfel s-ar ști că cineva a apăsat un
              // card de preț, dar nu pe CARE — adică nu s-ar putea spune ce
              // pachet se vinde singur și care are nevoie de o conversație.
              data-umami-event={`cta-pret-${plan.cheie}`}
              className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-lg px-4 text-center text-[0.9375rem] font-semibold transition-colors ${
                pachet.recomandat === true
                  ? "bg-mk-accent hover:bg-mk-accent-apasat text-white"
                  : "border-mk-rigla hover:border-mk-text border"
              }`}
            >
              {text.hero.ctaPrimar.eticheta}
            </Link>
          </div>
        );
      })}
    </div>
  );
}

/**
 * `<details>` nativ, deschis fără o linie de JavaScript.
 *
 * NU se marchează cu `FAQPage`: rezultatele îmbogățite s-au retras la 7 mai
 * 2026. Ce rămâne valoros e structura însăși — o întrebare urmată imediat de
 * răspunsul ei e unitatea pe care un motor generativ o poate cita întreagă.
 */
export function BandaIntrebari({ text }: ProprietatiBanda) {
  return (
    <Banda
      id="intrebari"
      supratitlu={text.intrebari.supratitlu}
      titlu={text.intrebari.titlu}
      lead={text.intrebari.lead}
    >
      <div className="border-mk-liniatura mt-10 border-t">
        {text.intrebari.intrebari.map((intrebare) => (
          // `id` din întrebare: răspunsul se poate lega direct, iar Chromium
          // deschide singur `<details>`-ul țintit dintr-o adresă cu ancoră.
          <details
            key={intrebare.q}
            id={ancoraRand(intrebare.q)}
            className="border-mk-liniatura group scroll-mt-24 border-b"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-baseline justify-between gap-6 py-4 text-[1.0625rem] leading-[1.4] font-semibold [&::-webkit-details-marker]:hidden">
              {/* `<h3>` în `<summary>` e HTML valid și pune întrebările în
                  structura paginii, unde pot fi ținte de citare (auditul din
                  7 oct 2026). Preflight-ul îi lasă mărimea și grosimea părintelui. */}
              <h3>{intrebare.q}</h3>
              <span
                aria-hidden="true"
                className="font-mk-date text-mk-text-slab shrink-0 text-[0.875rem] group-open:hidden"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="font-mk-date text-mk-text-slab hidden shrink-0 text-[0.875rem] group-open:inline"
              >
                −
              </span>
            </summary>
            <p className="text-mk-text-slab max-w-[72ch] pb-5 text-[0.9375rem] leading-[1.6]">
              {intrebare.a}
            </p>
            {intrebare.legatura !== undefined && (
              <Link
                href={intrebare.legatura.href}
                className="text-mk-accent -mt-2 mb-4 inline-flex min-h-11 items-center text-[0.9375rem] font-semibold underline-offset-4 hover:underline"
              >
                {intrebare.legatura.eticheta}
              </Link>
            )}
          </details>
        ))}
      </div>
    </Banda>
  );
}

/**
 * Siguranța datelor, în cuvintele cumpărătorului: cine vede, ce se criptează,
 * unde stau datele. Mutată de pe pagina de start pe `/incredere` (21 oct 2026),
 * unde stă deasupra variantei tehnice.
 */
export function BandaSiguranta({ text }: ProprietatiBanda) {
  const { siguranta } = text;

  return (
    <Banda
      id="pe-scurt"
      supratitlu={siguranta.supratitlu}
      titlu={siguranta.titlu}
      lead={siguranta.lead}
    >
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siguranta.puncte.map((punct) => (
          <li key={punct.titlu} className="bg-mk-suprafata rounded-2xl p-6">
            <h3 className="font-mk-display text-[1.1875rem] leading-[1.2] font-semibold">
              {punct.titlu}
            </h3>
            <p className="text-mk-text-slab mt-2 text-[0.9375rem] leading-[1.6]">{punct.text}</p>
          </li>
        ))}
      </ul>
    </Banda>
  );
}

/**
 * Pașii de pornire — singura secvență reală de pe `/preturi`, deci singurul loc
 * numerotat. Mutată de pe pagina de start pe 21 oct 2026.
 */
export function BandaIncepe({ text }: ProprietatiBanda) {
  const { incepe } = text;

  return (
    <Banda
      id="incepe"
      fundal="suprafata"
      supratitlu={incepe.supratitlu}
      titlu={incepe.titlu}
      lead={incepe.lead}
    >
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {incepe.pasi.map((pas, index) => (
          <li key={pas.titlu} className="bg-mk-hartie rounded-2xl p-6">
            <span
              aria-hidden="true"
              className="bg-mk-accent grid h-9 w-9 place-items-center rounded-full text-[0.9375rem] font-semibold text-white"
            >
              {index + 1}
            </span>
            <h3 className="font-mk-display mt-4 text-[1.1875rem] leading-[1.2] font-semibold">
              {pas.titlu}
            </h3>
            <p className="text-mk-text-slab mt-2 text-[0.9375rem] leading-[1.55]">{pas.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[58ch] text-[1rem] leading-[1.6]">{incepe.alternativa.text}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={text.hero.ctaPrimar.href}
            data-umami-event="cta-incepe"
            className="bg-mk-accent hover:bg-mk-accent-apasat inline-flex min-h-12 items-center rounded-lg px-6 text-[0.9375rem] font-semibold text-white transition-colors"
          >
            {text.hero.ctaPrimar.eticheta}
          </Link>
          <Link
            href={incepe.alternativa.legatura.href}
            data-umami-event="cta-incepe-demo"
            className="border-mk-rigla hover:border-mk-text inline-flex min-h-12 items-center rounded-lg border px-6 text-[0.9375rem] font-semibold transition-colors"
          >
            {incepe.alternativa.legatura.eticheta}
          </Link>
        </div>
      </div>
    </Banda>
  );
}
