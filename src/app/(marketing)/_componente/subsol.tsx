import Link from "next/link";

import { ADRESA_FIRMA, CONTACT, FIRMA, LINKEDIN } from "@/content/landing/contact";
import { slugModul } from "@/content/landing/slug-module";
import type { ContinutLanding } from "@/content/landing/tipuri";

import { Sigla } from "@/components/sigla";

/**
 * Subsolul, pe toate paginile publice: cerneala care închide pagina.
 *
 * Din 21 oct 2026, în trei etaje: cine suntem și cum ne găsești (cu un buton,
 * pentru cine a citit până jos), coloanele de legături — uneltele și ghidurile
 * rămân aici, fiindcă subsolul e singurul bloc de legături prezent pe toate
 * paginile — și, dedesubt, modulele și identitatea juridică.
 */
export function Subsol({ text }: { text: ContinutLanding }) {
  const an = new Date().getFullYear();

  return (
    <footer data-tipar="ascunde" className="mk-cerneala bg-mk-cerneala text-mk-text-inv">
      <div className="max-w-mk mx-auto w-full px-[clamp(1rem,4vw,2.5rem)] pt-14 pb-10 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            {/* Pe cerneală, sigla ia culoarea textului inversat. */}
            <Sigla clasa="text-mk-text-inv h-[18.5px] w-auto" eticheta="Administrativo" />
            <p className="text-mk-text-inv-slab mt-5 max-w-[40ch] text-[0.9375rem] leading-[1.6]">
              {text.subsol.descriere}
            </p>
            <h2 className="sr-only">{text.subsol.contactTitlu}</h2>
            <ul className="mt-6 space-y-1 text-[0.9375rem]">
              <li>
                <a
                  href={CONTACT.telefonLegatura}
                  className="inline-flex min-h-11 items-center text-[1.25rem] font-semibold tabular-nums"
                >
                  {CONTACT.telefon}
                </a>
                <span className="text-mk-text-inv-slab block text-[0.875rem]">
                  {text.contact.program}
                </span>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-mk-text-inv-slab hover:text-mk-text-inv inline-flex min-h-11 items-center break-all transition-colors"
                >
                  {CONTACT.email}
                </a>
              </li>
              {/*
                Legătura vizibilă spre pagina de firmă. `sameAs` din JSON-LD o
                declara din 23 sept, dar pe pagină nu exista: pentru vizitator
                (și pentru crawlerele care nu citesc datele structurate) firma
                n-avea nicio prezență în afara sitului. `rel="me"` spune că
                profilul e al aceleiași entități.
              */}
              <li>
                <a
                  href={LINKEDIN}
                  rel="me noopener"
                  target="_blank"
                  className="text-mk-text-inv-slab hover:text-mk-text-inv inline-flex min-h-11 items-center transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
            {text.subsol.coloane.map((coloana) => (
              <nav key={coloana.titlu} aria-label={coloana.titlu}>
                <h2 className="text-[0.9375rem] font-semibold">{coloana.titlu}</h2>
                <ul className="mt-3">
                  {coloana.legaturi.map((legatura) => (
                    <li key={`${coloana.titlu}-${legatura.eticheta}`}>
                      <Link
                        href={legatura.href}
                        className="text-mk-text-inv-slab hover:text-mk-text-inv inline-flex min-h-11 items-center text-[0.875rem] leading-[1.4] transition-colors lg:min-h-0 lg:py-1"
                      >
                        {legatura.eticheta}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      {/*
        Cele nouăsprezece module, fiecare cu legătura lui, pe fiecare pagină.

        Până pe 2 oct 2026 singurul drum spre o pagină de modul era lista
        `/module` (sau un frate din același grup). Search Console arăta atunci opt
        module neindexate, deși erau toate în sitemap: pentru un sit nou, sitemap-ul
        spune că pagina EXISTĂ, legăturile interne spun că CONTEAZĂ.

        Doar în română: paginile de modul nu au variantă engleză, iar `/en` nu
        trimite vizitatorul într-o limbă pe care n-a ales-o. Lista vine din
        catalog, nu e scrisă a doua oară.
      */}
      {text.limba === "ro" && (
        <nav aria-label="Module" className="border-mk-liniatura-inv border-t">
          <div className="max-w-mk mx-auto w-full px-[clamp(1rem,4vw,2.5rem)] py-8">
            <h2 className="text-[0.9375rem] font-semibold">Module</h2>
            <ul className="mt-3 flex flex-wrap gap-x-5">
              {text.module.grupuri
                .flatMap((grup) => grup.module)
                .map((modul) => (
                  <li key={modul.cheie}>
                    <Link
                      href={`/module/${slugModul(modul.cheie)}`}
                      className="text-mk-text-inv-slab hover:text-mk-text-inv inline-flex min-h-11 items-center text-[0.875rem] transition-colors lg:min-h-0 lg:py-1"
                    >
                      {modul.titlu}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </nav>
      )}

      {/*
        Identitatea juridică a furnizorului.

        Legea 365/2002 art. 5 o cere „în formă clară, vizibil și permanent, în
        interiorul paginii de web" — inclusiv în relația pur B2B, fiindcă art. 1
        definește destinatarul ca persoană fizică SAU juridică. Sancțiunea, art.
        22: 1.000–100.000 lei.

        Dincolo de lege: un ERP care cere acces la datele de personal ale unei
        firme trebuie să spună cine e. Datele vin din `contact.ts`, copiate din
        rândul real al firmei din bază — nu transcrise.
      */}
      <div className="border-mk-liniatura-inv border-t">
        <div className="max-w-mk mx-auto w-full px-[clamp(1rem,4vw,2.5rem)] py-5">
          <p className="text-mk-text-inv-slab text-[0.8125rem] leading-[1.7]">
            <span className="text-mk-text-inv">{FIRMA.denumire}</span>
            {" · "}
            {ADRESA_FIRMA}
            {" · "}
            CUI {FIRMA.cui}
            {" · "}
            {FIRMA.regCom}
          </p>
        </div>
      </div>

      <div className="border-mk-liniatura-inv border-t">
        <div className="max-w-mk mx-auto flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-2 px-[clamp(1rem,4vw,2.5rem)] py-5">
          <p className="text-mk-text-inv-slab text-[0.8125rem]">
            © {an} Administrativo. {text.subsol.copyright}
          </p>
          <p className="text-mk-text-inv-slab max-w-[52ch] text-[0.8125rem]">
            {text.subsol.notaDiacritice}
          </p>
        </div>
      </div>
    </footer>
  );
}
