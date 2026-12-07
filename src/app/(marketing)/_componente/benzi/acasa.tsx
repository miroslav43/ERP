import Link from "next/link";
import type { ReactNode } from "react";

import { CONTACT, FIRMA } from "@/content/landing/contact";
import { lunar, PRET_NUCLEU, PRETURI_MODULE } from "@/content/landing/preturi";
import type { ContinutLanding } from "@/content/landing/tipuri";

import { Banda, Supratitlu, TITLU_SECTIUNE } from "../banda";
import { capturaInalta, capturaModulului, INALTIME_CAPTURA, LATIME_CAPTURA } from "../vitrine";

/**
 * Pagina de start, refăcută pe 21 oct 2026: opt benzi, fiecare cu o idee.
 *
 * Refacerea din 6 oct adăugase fără să taie: douăsprezece benzi, 16.000 px și
 * peste 3.000 de cuvinte. Aici fiecare bandă are un titlu scurt, cel mult două
 * fraze sub el, iar restul e imagine, listă scurtă sau legătură spre pagina
 * care explică. Ce a ieșit de pe pagina de start s-a mutat pe pagina lui —
 * lista e în `docs/comercial/refacere-site-2026-10-21.md` §8.
 *
 * Fără `"use client"`, ca restul stratului de marketing: întrebările se deschid
 * cu `<details>`, iar singura mișcare (linia fluxului) e CSS pur.
 */
type ProprietatiBanda = { readonly text: ContinutLanding };

const LATIME = "max-w-mk mx-auto w-full px-[clamp(1rem,4vw,2.5rem)]";

/** Butonul principal — aceeași culoare pe tot situl (vezi `globals.css`). */
const BUTON_PRINCIPAL =
  "bg-mk-accent hover:bg-mk-accent-apasat inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-center text-[1rem] font-semibold text-white transition-colors";
const BUTON_SECUNDAR =
  "border-mk-rigla hover:border-mk-text hover:bg-mk-hartie inline-flex min-h-12 items-center justify-center rounded-lg border px-6 py-3 text-center text-[1rem] font-semibold transition-colors";
/** Legătura de la capătul unui card sau al unei benzi. */
const LEGATURA =
  "text-mk-accent hover:text-mk-accent-apasat inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold underline-offset-4 hover:underline";

/** Săgeata de după o legătură. SVG, nu „→”: glifa nu e în subsetul fontului. */
function Sageata() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none">
      <path
        d="M4 10h11M11 5.5 15.5 10 11 14.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Bifa({ clasa = "text-mk-accent" }: { clasa?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 ${clasa}`} fill="none">
      <path
        d="m5 10.5 3.2 3.2L15 6.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Rama de browser în jurul unei capturi: trei puncte și adresa, nimic în plus. */
function RamaBrowser({ adresa, children }: { adresa: string; children: ReactNode }) {
  return (
    <div className="border-mk-liniatura bg-mk-hartie mk-ridicat overflow-hidden rounded-xl border">
      <div className="border-mk-liniatura bg-mk-suprafata flex items-center gap-3 border-b px-3 py-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="bg-mk-liniatura h-2.5 w-2.5 rounded-full" />
          <span className="bg-mk-liniatura h-2.5 w-2.5 rounded-full" />
          <span className="bg-mk-liniatura h-2.5 w-2.5 rounded-full" />
        </span>
        <span
          aria-hidden="true"
          className="bg-mk-hartie text-mk-text-slab truncate rounded-md px-3 py-0.5 text-[0.75rem]"
        >
          {adresa}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Rama de telefon: un contur gros, rotunjit, în culoarea cernelii. */
function RamaTelefon({ children, clasa = "" }: { children: ReactNode; clasa?: string }) {
  return (
    <div
      className={`border-mk-cerneala bg-mk-cerneala mk-ridicat overflow-hidden rounded-[1.75rem] border-[5px] ${clasa}`}
    >
      {children}
    </div>
  );
}

/* ═══ 1. EROUL ═══════════════════════════════════════════════════════════════ */

/**
 * Eroul: rezultatul, butonul principal, demonstrația, ce NU riști și produsul
 * real — pontajul lunii în browser și portalul angajatului pe telefon.
 *
 * ── DE CE AȘA (21 oct 2026) ─────────────────────────────────────────────────
 * Videoclipul de birou de dinainte (7 oct) arăta mâini pe laptopuri, adică nu
 * arăta produsul. Opt din zece situri din categorie pun interfața în erou
 * (cercetarea din raport, §3). Pe telefon, la 390 px, deasupra pliului rămân
 * titlul, o frază, butonul principal și începutul capturii.
 *
 * Captura mare e elementul LCP pe birou: `fetchPriority="high"`, încărcare
 * imediată și dimensiuni declarate, ca să nu miște nimic la sosire. Pe telefon
 * LCP-ul e titlul, cu fontul preîncărcat din `layout.tsx`.
 */
export function BandaErou({ text }: ProprietatiBanda) {
  const ecran = capturaModulului("attendance");
  const telefon = capturaInalta("portal-pontare");
  const { hero } = text;

  return (
    <section id="sus" className="bg-mk-hartie text-mk-text overflow-hidden">
      <div
        className={`${LATIME} grid items-center gap-10 pt-8 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24`}
      >
        <div className="mk-intra lg:col-span-6">
          <Supratitlu>{hero.supratitlu}</Supratitlu>
          <h1 className="font-mk-display mt-4 text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance">
            {hero.titlu}
          </h1>
          <p className="text-mk-text-slab mt-5 max-w-[46ch] text-[1.125rem] leading-[1.6] text-pretty sm:text-[1.1875rem]">
            {hero.lead}
          </p>
          {/*
            `data-umami-event`: numele sunt aceleași ca înainte de 21 oct 2026,
            ca seria de clicuri să se poată compara peste refacere.
          */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <Link
              href={hero.ctaPrimar.href}
              data-umami-event="cta-erou"
              className={BUTON_PRINCIPAL}
            >
              {hero.ctaPrimar.eticheta}
            </Link>
            <Link
              href={hero.ctaSecundar.href}
              data-umami-event="cta-erou-secundar"
              className={BUTON_SECUNDAR}
            >
              {hero.ctaSecundar.eticheta}
            </Link>
          </div>
          <ul className="text-mk-text-slab mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.875rem] sm:mt-5 sm:gap-x-5 sm:text-[0.9375rem]">
            {hero.asigurari.map((asigurare) => (
              <li key={asigurare} className="flex items-center gap-1.5">
                <Bifa />
                {asigurare}
              </li>
            ))}
          </ul>
          {/* Ascuns pe telefon: împingea captura sub bara de consimțământ.
              Numărul rămâne în banda de încredere și în subsol. */}
          <p className="text-mk-text-slab mt-4 hidden text-[0.9375rem] sm:block">
            {hero.suna}{" "}
            <a
              href={CONTACT.telefonLegatura}
              data-umami-event="telefon-erou"
              className="text-mk-text inline-flex min-h-11 items-center font-semibold tabular-nums underline-offset-4 hover:underline"
            >
              {CONTACT.telefon}
            </a>
          </p>
        </div>

        <div className="relative lg:col-span-6">
          {/* Fundalul colorat din spatele capturii: singura pată de culoare a eroului. */}
          <div
            aria-hidden="true"
            className="bg-mk-accent-tenta absolute -inset-x-4 -top-6 -bottom-10 -z-0 rounded-[2rem] sm:-inset-x-8 lg:-right-[20vw] lg:-left-10"
          />
          <div className="relative pr-[18%] pb-10 sm:pr-[14%] lg:pr-0 lg:pb-14 lg:pl-[8%]">
            {ecran !== undefined && (
              <RamaBrowser adresa="administrativo.ro/pontaj">
                {/* eslint-disable-next-line @next/next/no-img-element --
                    Fișierele sunt deja WebP în trei lățimi; motivul complet e în
                    `prin-geam.tsx`. */}
                <img
                  src={ecran.sursa}
                  srcSet={ecran.srcset}
                  sizes="(min-width: 1240px) 640px, (min-width: 1024px) 52vw, 80vw"
                  alt={hero.ecranAlt}
                  width={LATIME_CAPTURA}
                  height={INALTIME_CAPTURA}
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </RamaBrowser>
            )}
            {telefon !== undefined && (
              <RamaTelefon clasa="absolute right-0 bottom-0 w-[34%] sm:w-[28%] lg:right-auto lg:-bottom-2 lg:left-0 lg:w-[30%]">
                {/* eslint-disable-next-line @next/next/no-img-element -- vezi mai sus. */}
                <img
                  src={telefon.sursa}
                  srcSet={telefon.srcset}
                  sizes="(min-width: 1024px) 200px, 34vw"
                  alt={hero.telefonAlt}
                  width={telefon.latime}
                  height={telefon.inaltime}
                  // Leneșă: fără `loading`, React 19 o preîncarcă și concurează
                  // cu captura mare (elementul LCP) pentru banda telefonului.
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[390/700] h-auto w-full object-cover object-top"
                />
              </RamaTelefon>
            )}
          </div>
          {/*
            Al treilea drum, după cont și demonstrație: ecranul viu, fără cont.
            `<a>`, nu `<Link>`: vitrina e o pagină fără antetul sitului.
          */}
          <p className="relative mt-4 lg:pl-[38%]">
            <a href={hero.demo.href} data-umami-event="demo-leave-erou" className={LEGATURA}>
              {hero.demo.eticheta}
              <Sageata />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══ 2. DUREREA ═════════════════════════════════════════════════════════════ */

/** Obiectul din fiecare scenă, desenat — fișierul, mesajul, ștampila. */
function Artefact({ index, eticheta }: { index: number; eticheta: string }) {
  if (index === 0) {
    return (
      <span className="border-mk-liniatura bg-mk-hartie inline-flex max-w-full items-center gap-2 rounded-lg border px-3 py-2">
        <span
          aria-hidden="true"
          className="bg-mk-co grid h-6 w-6 shrink-0 place-items-center rounded text-[0.6875rem] font-bold text-white"
        >
          X
        </span>
        <span className="font-mk-date truncate text-[0.8125rem]">{eticheta}</span>
      </span>
    );
  }
  if (index === 1) {
    return (
      <span className="bg-mk-accent-tenta inline-block rounded-2xl rounded-bl-sm px-4 py-2 text-[0.9375rem]">
        {eticheta}
      </span>
    );
  }
  return (
    <span className="border-mk-an text-mk-an inline-block -rotate-3 rounded-md border-2 px-3 py-1 text-[0.8125rem] font-bold tracking-[0.04em] uppercase">
      {eticheta}
    </span>
  );
}

export function BandaDurere({ text }: ProprietatiBanda) {
  const { realitatea } = text;
  return (
    <Banda
      id="realitatea"
      fundal="suprafata"
      supratitlu={realitatea.supratitlu}
      titlu={realitatea.titlu}
      lead={realitatea.lead}
      aliniereTitlu="larg"
    >
      <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
        {realitatea.scene.map((scena, index) => (
          <li key={scena.titlu} className="bg-mk-hartie rounded-2xl p-6 sm:p-7">
            <div className="flex h-12 items-center">
              <Artefact index={index} eticheta={scena.artefact} />
            </div>
            <h3 className="font-mk-display mt-6 text-[1.375rem] leading-[1.2] font-semibold tracking-[-0.015em]">
              {scena.titlu}
            </h3>
            <p className="text-mk-text-slab mt-2 text-[1rem] leading-[1.55]">{scena.text}</p>
          </li>
        ))}
      </ul>
    </Banda>
  );
}

/* ═══ 3. CUM SE LEAGĂ ════════════════════════════════════════════════════════ */

/**
 * O cerere de concediu urmărită în patru opriri. E o secvență reală, deci
 * numerotarea are sens. Linia care le leagă e singurul element animat la
 * derulare de pe sit — vezi `.mk-flux-linie` în `globals.css`.
 */
export function BandaFlux({ text }: ProprietatiBanda) {
  const { flux } = text;
  return (
    <Banda id="cum-se-leaga" supratitlu={flux.supratitlu} titlu={flux.titlu} lead={flux.lead}>
      <ol className="relative mt-12 grid gap-8 lg:grid-cols-4 lg:gap-6">
        {/* Linia: verticală pe telefon (prin centrul cercurilor), orizontală pe birou. */}
        <span
          aria-hidden="true"
          className="bg-mk-liniatura absolute top-5 bottom-5 left-5 w-0.5 lg:top-5 lg:right-[12.5%] lg:bottom-auto lg:left-[12.5%] lg:h-0.5 lg:w-auto"
        >
          <span className="mk-flux-linie bg-mk-accent absolute inset-0 origin-top lg:origin-left" />
        </span>
        {flux.pasi.map((pas, index) => (
          <li
            key={pas.titlu}
            className="relative grid grid-cols-[2.5rem_1fr] content-start gap-x-5 lg:grid-cols-1 lg:text-center"
          >
            <span
              aria-hidden="true"
              className="bg-mk-accent ring-mk-hartie relative z-10 grid h-10 w-10 place-items-center rounded-full text-[1rem] font-semibold text-white ring-8 lg:mx-auto"
            >
              {index + 1}
            </span>
            <div className="lg:mt-6">
              <p className="text-mk-accent text-[0.9375rem] font-semibold">{pas.eticheta}</p>
              <h3 className="font-mk-display mt-1 text-[1.25rem] leading-[1.2] font-semibold tracking-[-0.015em]">
                {pas.titlu}
              </h3>
              <p className="text-mk-text-slab mt-2 text-[0.9375rem] leading-[1.55]">{pas.text}</p>
              {/* Schița stării, cum ar apărea în aplicație. */}
              <p className="border-mk-liniatura bg-mk-hartie mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.8125rem] font-medium">
                <span aria-hidden="true" className="bg-mk-galben h-2 w-2 rounded-full" />
                {pas.stare}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 lg:text-center">
        <a href={flux.demo.href} data-umami-event="demo-leave-flux" className={LEGATURA}>
          {flux.demo.eticheta}
          <Sageata />
        </a>
      </p>
    </Banda>
  );
}

/* ═══ 4. CE FACE ═════════════════════════════════════════════════════════════ */

type Rand = ContinutLanding["produs"]["randuri"][number];

/** Captura unui modul, tăiată din colțul din stânga sus, ca o fereastră deschisă. */
function Decupaj({ cheie, descriere }: { cheie: string; descriere: string }) {
  const captura = capturaModulului(cheie);
  if (captura === undefined) return null;
  return (
    <div className="bg-mk-accent-tenta mt-auto overflow-hidden pt-6 pl-6 sm:pl-7">
      <div className="border-mk-liniatura bg-mk-hartie mk-ridicat h-40 overflow-hidden rounded-tl-xl border-t border-l">
        {/* eslint-disable-next-line @next/next/no-img-element --
            WebP gata făcut; `lazy`, fiindcă banda e sub pliu — vezi
            `preincarcari.test.tsx`. */}
        <img
          src={captura.sursa}
          srcSet={captura.srcset}
          sizes="(min-width: 1024px) 560px, 140vw"
          alt={descriere}
          width={LATIME_CAPTURA}
          height={INALTIME_CAPTURA}
          loading="lazy"
          decoding="async"
          className="block h-auto w-[150%] max-w-none"
        />
      </div>
    </div>
  );
}

function VizualCard({ rand }: { rand: Rand }) {
  if (rand.captura === "telefon") {
    const telefon = capturaInalta("portal-pontare");
    if (telefon === undefined) return null;
    return (
      <div className="bg-mk-accent-tenta mt-auto flex h-64 flex-1 items-start justify-center overflow-hidden px-6 pt-8 lg:h-auto">
        <RamaTelefon clasa="w-[62%] max-w-[15rem] rounded-b-none border-b-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- vezi `Decupaj`. */}
          <img
            src={telefon.sursa}
            srcSet={telefon.srcset}
            sizes="16rem"
            alt={rand.descriereCaptura}
            width={telefon.latime}
            height={telefon.inaltime}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </RamaTelefon>
      </div>
    );
  }
  if (rand.captura !== null)
    return <Decupaj cheie={rand.captura} descriere={rand.descriereCaptura} />;
  if (rand.panou === undefined) return null;
  return (
    <div className="bg-mk-accent-tenta mt-auto px-5 pt-5 pb-5">
      <div className="bg-mk-hartie mk-ridicat rounded-xl p-4">
        <p className="text-mk-text-slab text-[0.8125rem] font-semibold">{rand.panou.titlu}</p>
        <table className="mt-2 w-full text-left">
          <tbody>
            {rand.panou.randuri.map((r) => (
              <tr key={r.ce} className="border-mk-liniatura border-t">
                <th scope="row" className="py-2 pr-3 text-[0.875rem] font-medium">
                  {r.ce}
                </th>
                <td className="text-mk-text-slab py-2 text-right text-[0.8125rem]">{r.termen}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-mk-text-slab mt-1 text-[0.75rem]">{rand.panou.sursa}</p>
      </div>
    </div>
  );
}

/**
 * Cinci rezultate în cinci carduri, nu nouăsprezece module: catalogul rămâne pe
 * `/module`. Grila e asimetrică pe birou — telefonul, cel mai înalt, ține
 * coloana din stânga pe două rânduri.
 */
const ASEZARE = ["sm:col-span-2 lg:col-span-1 lg:row-span-2", "", "", "", ""] as const;

export function BandaCeFace({ text }: ProprietatiBanda) {
  const { produs } = text;
  return (
    <Banda
      id="produs"
      fundal="suprafata"
      supratitlu={produs.supratitlu}
      titlu={produs.titlu}
      lead={produs.lead}
    >
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {produs.randuri.map((rand, index) => (
          <li
            key={rand.titlu}
            className={`bg-mk-hartie border-mk-liniatura flex flex-col overflow-hidden rounded-2xl border ${ASEZARE[index] ?? ""}`}
          >
            <div className="p-6">
              <h3 className="font-mk-display text-[1.375rem] leading-[1.15] font-semibold tracking-[-0.02em]">
                {rand.titlu}
              </h3>
              <p className="text-mk-text-slab mt-2 max-w-[48ch] text-[0.9375rem] leading-[1.55]">
                {rand.text}
              </p>
              <p className="mt-2 flex flex-wrap gap-x-6">
                <Link
                  href={rand.legatura.href}
                  data-umami-event={`produs-${rand.legatura.href.replace(/^\//, "").replaceAll("/", "-")}`}
                  className={LEGATURA}
                >
                  {rand.legatura.eticheta}
                  <Sageata />
                </Link>
                {rand.demo !== undefined && (
                  <a
                    href={rand.demo.href}
                    data-umami-event={`demo-${rand.demo.href.split("/").pop() ?? ""}`}
                    className="text-mk-text-slab hover:text-mk-text inline-flex min-h-11 items-center text-[0.9375rem] underline underline-offset-4"
                  >
                    {rand.demo.eticheta}
                  </a>
                )}
              </p>
            </div>
            <VizualCard rand={rand} />
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Link href={produs.legaturaModule.href} className={LEGATURA}>
          {produs.legaturaModule.eticheta}
          <Sageata />
        </Link>
        <p className="text-mk-text-slab text-[0.8125rem]">{produs.notaCaptura}</p>
      </div>
    </Banda>
  );
}

/* ═══ 5. PENTRU CINE ═════════════════════════════════════════════════════════ */

export function BandaPentruCine({ text }: ProprietatiBanda) {
  const { pentruCine } = text;
  return (
    <Banda
      id="pentru-cine"
      supratitlu={pentruCine.supratitlu}
      titlu={pentruCine.titlu}
      lead={pentruCine.lead}
    >
      <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {pentruCine.roluri.map((rol) => (
          <li key={rol.cine} className="border-mk-accent flex flex-col border-l-2 pl-5">
            <h3 className="font-mk-display text-[1.25rem] leading-[1.2] font-semibold tracking-[-0.015em]">
              {rol.cine}
            </h3>
            <p className="text-mk-text-slab mt-2 flex-1 text-[1rem] leading-[1.55]">{rol.text}</p>
            <Link href={rol.legatura.href} className={`${LEGATURA} mt-2`}>
              {rol.legatura.eticheta}
              <Sageata />
            </Link>
          </li>
        ))}
      </ul>
    </Banda>
  );
}

/* ═══ 6. UNELTE GRATUITE ═════════════════════════════════════════════════════ */

/**
 * Uneltele sunt motorul de trafic al sitului (cercetarea din 6 oct): pagina de
 * start, cea mai legată pagină, trebuie să ducă la fiecare. Primele patru au
 * card — calculatorul de salariu primul și mai mare; restul uneltelor și toate
 * ghidurile rămân legături, deci numărul legăturilor interne nu scade.
 */
export function BandaUnelte({ text }: ProprietatiBanda) {
  const { unelteGratuite } = text;
  const [primul, ...restul] = unelteGratuite.unelte;
  const cuCard = restul.slice(0, 3);
  const inLista = restul.slice(3);

  return (
    <Banda
      id="unelte"
      fundal="suprafata"
      supratitlu={unelteGratuite.supratitlu}
      titlu={unelteGratuite.titlu}
      lead={unelteGratuite.lead}
    >
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {primul !== undefined && (
          <li className="sm:col-span-2">
            <Link
              href={primul.href}
              data-umami-event={`unealta-${primul.href.split("/").pop() ?? ""}`}
              className="mk-cerneala bg-mk-cerneala text-mk-text-inv group flex h-full flex-col rounded-2xl p-6 transition-colors sm:p-7"
            >
              <span className="text-mk-accent-inv text-[0.875rem] font-semibold">
                {primul.formate}
              </span>
              <span className="font-mk-display mt-2 text-[1.625rem] leading-[1.15] font-semibold tracking-[-0.02em]">
                {primul.titlu}
              </span>
              <span className="text-mk-text-inv-slab mt-2 flex-1 text-[0.9375rem] leading-[1.55]">
                {primul.text}
              </span>
              <span className="bg-mk-accent group-hover:bg-mk-accent-apasat mt-6 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-lg px-4 text-[0.9375rem] font-semibold text-white transition-colors">
                {unelteGratuite.butonPrimul}
                <Sageata />
              </span>
            </Link>
          </li>
        )}
        {cuCard.map((unealta) => (
          <li key={unealta.href}>
            <Link
              href={unealta.href}
              data-umami-event={`unealta-${unealta.href.split("/").pop() ?? ""}`}
              className="bg-mk-hartie border-mk-liniatura hover:border-mk-accent flex h-full flex-col rounded-2xl border p-6 transition-colors"
            >
              <span className="text-mk-accent text-[0.875rem] font-semibold">
                {unealta.formate}
              </span>
              <span className="font-mk-display mt-2 text-[1.1875rem] leading-[1.2] font-semibold tracking-[-0.01em]">
                {unealta.titlu}
              </span>
              <span className="text-mk-text-slab mt-2 text-[0.9375rem] leading-[1.5]">
                {unealta.text}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-[1rem] font-semibold">{unelteGratuite.alteleTitlu}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {inLista.map((unealta) => (
              <li key={unealta.href}>
                <Link
                  href={unealta.href}
                  data-umami-event={`unealta-${unealta.href.split("/").pop() ?? ""}`}
                  className="bg-mk-hartie border-mk-liniatura hover:border-mk-accent inline-flex min-h-11 items-center rounded-full border px-4 text-[0.9375rem] transition-colors"
                >
                  {unealta.titlu}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[1rem] font-semibold">{unelteGratuite.ghiduriTitlu}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {unelteGratuite.ghiduri.map((ghid) => (
              <li key={ghid.href}>
                <Link
                  href={ghid.href}
                  className="bg-mk-hartie border-mk-liniatura hover:border-mk-accent inline-flex min-h-11 items-center rounded-full border px-4 text-[0.9375rem] transition-colors"
                >
                  {ghid.eticheta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Link href={unelteGratuite.legaturaToate.href} className={`${LEGATURA} mt-6`}>
        {unelteGratuite.legaturaToate.eticheta}
        <Sageata />
      </Link>
    </Banda>
  );
}

/* ═══ 7. PREȚUL ══════════════════════════════════════════════════════════════ */

/**
 * O cifră, ce include, „nu pe angajat” și drumul spre `/preturi`. Sumele vin
 * din `preturi.ts`: prețul nucleului și cel mai mic preț de modul, calculat —
 * scris de mână, ar rămâne în urmă la prima schimbare de tarif.
 */
export function BandaPret({ text }: ProprietatiBanda) {
  const { pretScurt } = text;
  const celMaiIeftinModul = Math.min(...Object.values(PRETURI_MODULE));

  return (
    <Banda id="preturi">
      <div className="bg-mk-accent-tenta grid gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
        <div className="lg:col-span-7">
          <Supratitlu>{pretScurt.supratitlu}</Supratitlu>
          <h2 className={`${TITLU_SECTIUNE} mt-3 max-w-[22ch]`}>{pretScurt.titlu}</h2>
          <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
            <span className="font-mk-display text-[clamp(4rem,9vw,6rem)] leading-[0.9] font-semibold tracking-[-0.04em] tabular-nums">
              {PRET_NUCLEU}
            </span>
            <span className="font-mk-display text-[1.5rem] font-semibold">lei</span>
          </p>
          <p className="text-mk-text-slab mt-3 max-w-[40ch] text-[1.0625rem] leading-[1.5]">
            {pretScurt.pentru}
          </p>
        </div>
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <ul className="space-y-3">
            {pretScurt.include.map((ce) => (
              <li key={ce} className="flex items-center gap-3 text-[1.0625rem] font-medium">
                <Bifa />
                {ce}
              </li>
            ))}
            <li className="text-mk-text-slab border-mk-accent/20 border-t pt-3 text-[0.9375rem] leading-[1.5]">
              {pretScurt.moduleDeLa} {lunar(celMaiIeftinModul, text.limba)}.
            </li>
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href={text.hero.ctaPrimar.href}
              data-umami-event="cta-pret-acasa"
              className={BUTON_PRINCIPAL}
            >
              {text.hero.ctaPrimar.eticheta}
            </Link>
            <Link href={pretScurt.legatura.href} className={BUTON_SECUNDAR}>
              {pretScurt.legatura.eticheta}
            </Link>
          </div>
        </div>
      </div>
    </Banda>
  );
}

/* ═══ 8. ÎNCREDERE ȘI START ══════════════════════════════════════════════════ */

/**
 * Cine suntem, ce ne asumăm, unde stau datele, cinci întrebări și butonul de
 * final — totul într-o bandă: e răspunsul la „pot să am încredere?”, citit de
 * cine a ajuns până aici.
 *
 * Fără nume și fotografii de fondatori: decizia e a lor (raportul, §12). Până
 * atunci, firma, orașul și telefonul la care răspunde un om.
 *
 * Întrebările nu se marchează cu `FAQPage`: rezultatele îmbogățite s-au retras
 * pe 7 mai 2026 (vezi `BandaIntrebari` din `comercial.tsx`).
 */
export function BandaIncredere({ text }: ProprietatiBanda) {
  const { promisiuni, intrebariScurte, final, hero } = text;

  return (
    <Banda id="siguranta" fundal="suprafata">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Supratitlu>{promisiuni.supratitlu}</Supratitlu>
          <h2 className={`${TITLU_SECTIUNE} mt-3`}>{promisiuni.titlu}</h2>
          <p className="text-mk-text-slab mt-5 text-[1.0625rem] leading-[1.6]">{promisiuni.lead}</p>
          <div id="contact" className="bg-mk-hartie mt-8 scroll-mt-24 rounded-2xl p-6">
            <p className="text-[0.9375rem] leading-[1.55]">
              {text.contact.cine.replace("{firma}", FIRMA.denumire).replace("{oras}", FIRMA.oras)}
            </p>
            <a
              href={CONTACT.telefonLegatura}
              data-umami-event="telefon-incredere"
              className="font-mk-display mt-3 inline-flex min-h-11 items-center text-[1.75rem] font-semibold tracking-[-0.01em] tabular-nums"
            >
              {CONTACT.telefon}
            </a>
            <p className="text-mk-text-slab text-[0.875rem]">{text.contact.program}</p>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-12">
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {promisiuni.puncte.map((punct) => (
              <li key={punct.titlu} className="flex gap-3">
                <span className="bg-mk-accent mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full">
                  <Bifa clasa="h-4 w-4 text-white" />
                </span>
                <span>
                  <span className="font-mk-display block text-[1.1875rem] leading-[1.25] font-semibold">
                    {punct.titlu}
                  </span>
                  <span className="text-mk-text-slab mt-1 block text-[0.9375rem] leading-[1.55]">
                    {punct.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="font-mk-display text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.015em]">
              {intrebariScurte.titlu}
            </h3>
            <Link href={intrebariScurte.legatura.href} className={LEGATURA}>
              {intrebariScurte.legatura.eticheta}
              <Sageata />
            </Link>
          </div>
          <div className="divide-mk-liniatura border-mk-liniatura mt-4 divide-y border-y">
            {intrebariScurte.intrebari.map((intrebare) => (
              <details key={intrebare.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.125rem] leading-[1.4] font-semibold [&::-webkit-details-marker]:hidden">
                  {intrebare.q}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="text-mk-accent h-5 w-5 shrink-0 transition-transform group-open:rotate-45"
                    fill="none"
                  >
                    <path
                      d="M10 4v12M4 10h12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </summary>
                <div className="max-w-[64ch] pb-5">
                  <p className="text-mk-text-slab text-[1rem] leading-[1.6]">{intrebare.a}</p>
                  {intrebare.legatura !== undefined && (
                    <Link href={intrebare.legatura.href} className={`${LEGATURA} mt-1`}>
                      {intrebare.legatura.eticheta}
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      <div
        id="incepe"
        className="mk-cerneala bg-mk-cerneala text-mk-text-inv mt-14 scroll-mt-24 rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-14"
      >
        <h2 className={`${TITLU_SECTIUNE} mx-auto max-w-[22ch]`}>{final.titlu}</h2>
        <p className="text-mk-text-inv-slab mx-auto mt-4 max-w-[52ch] text-[1.0625rem] leading-[1.6]">
          {final.text}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={hero.ctaPrimar.href}
            data-umami-event="cta-incepe"
            className={BUTON_PRINCIPAL}
          >
            {hero.ctaPrimar.eticheta}
          </Link>
          <Link
            href={hero.ctaSecundar.href}
            data-umami-event="cta-incepe-demo"
            className="border-mk-rigla-inv hover:border-mk-text-inv inline-flex min-h-12 items-center justify-center rounded-lg border px-6 py-3 text-[1rem] font-semibold transition-colors"
          >
            {hero.ctaSecundar.eticheta}
          </Link>
        </div>
        <ul className="text-mk-text-inv-slab mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[0.9375rem]">
          {hero.asigurari.map((asigurare) => (
            <li key={asigurare} className="flex items-center gap-1.5">
              <Bifa clasa="text-mk-accent-inv" />
              {asigurare}
            </li>
          ))}
        </ul>
      </div>
    </Banda>
  );
}
