import Link from "next/link";

import { CONTACT } from "@/content/landing/contact";
import { MODULE_NUCLEU, moduleleDin, PACHETE, PRETURI_MODULE } from "@/content/landing/preturi";
import { slugModul } from "@/content/landing/slug-module";
import type { ContinutLanding } from "@/content/landing/tipuri";

import { Firimituri, TITLU_PAGINA } from "./antet-secundar";
import { Banda, Supratitlu } from "./banda";
import { BandaDovada, BandaIncepe, GrilaPachete } from "./benzi/comercial";
import { JsonLd } from "./json-ld";
import { type Firimitura, nodCatalogPreturi } from "./noduri-json-ld";

/**
 * Pagina de prețuri.
 *
 * ── CE S-A SCHIMBAT ───────────────────────────────────────────────────────
 * Pagina afișa „Preț la cerere” pe toate planurile, cu motivul scris pe pagină:
 * o grilă publică ar fi fost neadevărată la firma care o citește. Motivul era
 * onest, dar consecința nu se vedea: un motor generativ nu poate cita o cifră pe
 * care n-o are, iar la întrebarea „cât costă un program de pontaj pentru
 * cincisprezece angajați” răspunsul se construiește din cine a publicat un
 * număr.
 *
 * Acum e aici tabelul întreg — prețul FIECĂRUI modul, nu doar al pachetelor.
 * Asta e ce nu încape pe pagina de start și ce nu are alt loc unde să stea.
 *
 * Sumele vin din `content/landing/preturi.ts`, într-un singur exemplar. Grila de
 * pachete e aceeași componentă ca pe pagina de start: două grile care trebuie să
 * spună același lucru sunt două grile care vor ajunge să nu-l spună.
 */
export function PaginaPreturi({
  text,
  firimituri,
}: {
  text: ContinutLanding;
  /** Doar pe `/preturi`: `/en/preturi` n-are un părinte în engleză. */
  firimituri?: readonly Firimitura[];
}) {
  const modulele = text.module.grupuri.flatMap((grup) =>
    grup.module.map((modul) => ({ ...modul, grup: grup.titlu })),
  );
  const inclusInNucleu = new Set<string>(MODULE_NUCLEU);
  const roman = text.limba === "ro";

  return (
    <>
      {/* Catalogul pachetelor, legat de aplicația și organizația de pe layout
          prin `@id`. Sumele vin din `PACHETE`, numele din fișierul de limbă. */}
      <JsonLd date={nodCatalogPreturi(text)} />
      <section className="bg-mk-suprafata text-mk-text">
        <div className="max-w-mk mx-auto w-full px-[clamp(1rem,4vw,2.5rem)] pt-10 pb-14 sm:pt-14 sm:pb-20">
          {firimituri !== undefined && <Firimituri firimituri={firimituri} />}
          <Supratitlu>{text.preturi.supratitlu}</Supratitlu>
          <h1 className={`${TITLU_PAGINA} mt-4 max-w-[18ch]`}>{text.preturi.titlu}</h1>
          <p className="text-mk-text-slab mt-5 max-w-[60ch] text-[1.125rem] leading-[1.6] text-pretty">
            {text.preturi.lead}
          </p>
          {/* Pe telefon, butonul din antet e ascuns; fără acesta, primul buton de
              cont stătea sub primul ecran. Vezi `antet-secundar.tsx`. */}
          <Link
            href={text.hero.ctaPrimar.href}
            data-umami-event="cta-pret-erou"
            className="bg-mk-accent hover:bg-mk-accent-apasat mt-8 inline-flex h-12 items-center rounded-lg px-6 text-[0.9375rem] font-semibold text-white transition-colors"
          >
            {text.hero.ctaPrimar.eticheta}
          </Link>
        </div>
      </section>

      {/* Prima lună, prețul, costul de pornire, modulele — banda de sub eroul
          paginii de start până pe 21 oct 2026. */}
      <BandaDovada text={text} />

      <Banda inaltime="medie">
        {/* Pagina sărea de la H1 direct la H3 (auditul din 7 oct 2026): pachetele
            primesc un H2, ascuns vizual — grila se explică singură pe ecran. */}
        <h2 className="sr-only">{roman ? "Pachetele" : "Packages"}</h2>
        <GrilaPachete text={text} />

        <div className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          <p className="text-[0.9375rem] leading-[1.6]">{text.preturi.primaLuna}</p>
          <p className="text-mk-text-slab text-[0.9375rem] leading-[1.6]">
            {text.preturi.mentiuneTva}
          </p>
          <p className="text-mk-text-slab text-[0.9375rem] leading-[1.6]">
            {text.preturi.pestePrag.text}{" "}
            <Link
              href={text.preturi.pestePrag.legatura.href}
              data-umami-event="cta-oferta-peste-prag"
              className="text-mk-text underline underline-offset-4"
            >
              {text.preturi.pestePrag.legatura.eticheta}
            </Link>
            .
          </p>
        </div>

        {/* `relative` e obligatoriu: vezi nota din `matrice.tsx`. Fără el,
            spanurile `sr-only` din celule scapă din containerul derulabil și
            lărgesc pagina cu vreo trei sute de pixeli pe telefon. */}
        {/* Ținta legăturilor „Prețul fiecărui modul” de pe pagina de start și din
            întrebări. Înainte, tabelul n-avea titlu, iar legenda lui repeta H1-ul. */}
        <h2
          id="module"
          className="font-mk-display mt-14 scroll-mt-24 text-[1.375rem] leading-[1.15] font-semibold"
        >
          {roman ? "Prețul fiecărui modul" : "The price of every module"}
        </h2>
        <div className="border-mk-rigla relative mt-6 overflow-x-auto border">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              {roman
                ? "Prețul fiecărui modul, pe pachete"
                : "The price of every module, by package"}
            </caption>
            <thead>
              <tr className="border-mk-rigla border-b">
                <th
                  scope="col"
                  className="font-mk-date text-mk-text-slab px-3 py-2.5 text-[0.6875rem] font-medium tracking-[0.14em] uppercase"
                >
                  {text.preturi.capModul}
                </th>
                {/* Coloana care lipsea: cât costă modulul luat singur. E singurul
                    motiv pentru care cineva deschide pagina asta în loc să
                    citească grila de pachete de mai sus. */}
                <th
                  scope="col"
                  className="font-mk-date text-mk-text-slab border-mk-liniatura border-l px-3 py-2.5 text-right text-[0.6875rem] font-medium tracking-[0.14em] uppercase"
                >
                  {roman ? "Separat" : "On its own"}
                </th>
                {text.preturi.planuri.map((plan) => (
                  <th
                    key={plan.cheie}
                    scope="col"
                    className="border-mk-liniatura border-l px-3 py-2.5 text-center text-[0.9375rem] font-semibold"
                  >
                    {plan.nume}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modulele.map((modul) => {
                const pret = PRETURI_MODULE[modul.cheie];
                return (
                  <tr key={modul.cheie} className="border-mk-liniatura border-b last:border-b-0">
                    {/*
                      Numele trimite la pagina modulului. Până pe 6 oct 2026 stătea
                      lângă el slug-ul, în mono — „Parc auto flota”, „Portal angajat
                      portal-angajat” —, o cheie internă afișată ca text (auditul SEO
                      din 6 oct, #8), în locul unei legături care chiar duce undeva.
                    */}
                    <th scope="row" className="px-3 py-2.5 text-[0.9375rem] font-normal">
                      <Link
                        href={`/module/${slugModul(modul.cheie)}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {modul.titlu}
                      </Link>
                    </th>
                    <td className="font-mk-date border-mk-liniatura border-l px-3 py-2.5 text-right text-[0.875rem] tabular-nums">
                      {pret === undefined ? (
                        <span className="text-mk-text-slab text-[0.8125rem]">
                          {roman ? "în nucleu" : "in the core"}
                        </span>
                      ) : (
                        pret
                      )}
                    </td>
                    {text.preturi.planuri.map((plan) => {
                      const pachet = PACHETE.find((p) => p.cheie === plan.cheie);
                      const inclus =
                        pachet !== undefined &&
                        (inclusInNucleu.has(modul.cheie) ||
                          moduleleDin(pachet).includes(modul.cheie));
                      return (
                        <td
                          key={plan.cheie}
                          className="border-mk-liniatura border-l px-3 py-2.5 text-center"
                        >
                          <span aria-hidden="true" className={inclus ? "" : "text-mk-text-slab"}>
                            {inclus ? "✓" : "—"}
                          </span>
                          <span className="sr-only">
                            {inclus
                              ? roman
                                ? "inclus"
                                : "included"
                              : roman
                                ? "neinclus"
                                : "not included"}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="text-mk-text-slab mt-6 max-w-[62ch] text-[0.875rem] leading-[1.6]">
          {text.preturi.nota}
        </p>
      </Banda>

      {/* Pașii de pornire, mutați de pe pagina de start pe 21 oct 2026. */}
      <BandaIncepe text={text} />

      <Banda fundal="cerneala" inaltime="medie" titlu={text.contact.titlu} lead={text.contact.lead}>
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
          <a
            href={CONTACT.telefonLegatura}
            className="font-mk-display text-[1.75rem] font-semibold tabular-nums"
          >
            {CONTACT.telefon}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-[0.9375rem] break-all underline underline-offset-4"
          >
            {CONTACT.email}
          </a>
          <Link
            href={text.hero.ctaPrimar.href}
            className="bg-mk-accent hover:bg-mk-accent-apasat inline-flex min-h-12 items-center rounded-lg px-6 text-[0.9375rem] font-semibold text-white transition-colors"
          >
            {text.hero.ctaPrimar.eticheta}
          </Link>
        </div>
      </Banda>
    </>
  );
}
