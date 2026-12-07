// src/app/(marketing)/pentru-contabili/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  CE_NU_FACE,
  CE_PRIMESTI,
  CONTUL_TAU,
  INAINTE_SA_RECOMANZI,
  PILOT_CONTABILI,
  type SectiuneContabili,
} from "@/content/landing/pentru-contabili";
import { RO } from "@/content/landing/ro";

import { AntetSecundar } from "../_componente/antet-secundar";
import { Banda } from "../_componente/banda";
import { Cadru } from "../_componente/cadru";
import { metadatePagina } from "../_componente/metadate";

/**
 * Pagina contabilului.
 *
 * Tot situl vorbește cu administratorul unei firme. Contabilul e celălalt
 * cititor — cel care are zece firme, nu una, și care decide de multe ori ce
 * program folosește clientul. Pagina răspunde la întrebările lui, în ordinea în
 * care le pune: cum arată contul, ce fișiere primesc, ce nu face.
 *
 * Aceeași croială ca `/pontaj-pe-telefon`, din același motiv: sunt pagini de
 * pași, nu de obligații legale, deci nu intră pe tiparul `PaginaLege`.
 */
export const metadata: Metadata = metadatePagina({
  titlu: "Pentru contabili: un cont, toate firmele",
  descriere:
    "Pentru cine ține zece firme: același cont la fiecare client, comuți fără să ieși din cont, nota contabilă și D112 exportate. Depunerea la ANAF rămâne la tine.",
  cale: "/pentru-contabili",
});

/**
 * Pașii unei secțiuni: titlu scurt și explicația lui, pe un rând. `dupa` e ce
 * urmează sub grilă, în aceeași bandă — azi doar îndemnul pilotului.
 */
function Pasi({ sectiune, dupa }: { sectiune: SectiuneContabili; dupa?: ReactNode }) {
  return (
    <Banda
      inaltime="medie"
      supratitlu={sectiune.supratitlu}
      titlu={sectiune.titlu}
      {...(sectiune.lead !== undefined && { lead: sectiune.lead })}
    >
      <div className="border-mk-rigla/40 mt-8 border-t">
        {sectiune.pasi.map((pas) => (
          <div
            key={pas.titlu}
            className="border-mk-rigla/40 grid gap-2 border-b py-5 md:grid-cols-12 md:gap-8"
          >
            <h3 className="font-mk-display text-[1rem] leading-[1.25] font-semibold md:col-span-4">
              {pas.titlu}
            </h3>
            <div className="md:col-span-8">
              <p className="text-mk-text-slab text-[0.9375rem] leading-[1.6]">{pas.text}</p>
              {pas.legatura !== undefined && (
                <Link
                  href={pas.legatura.href}
                  className="mt-2 inline-block text-[0.9375rem] underline underline-offset-4"
                >
                  {pas.legatura.eticheta}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
      {dupa}
    </Banda>
  );
}

export default function PaginaPentruContabili() {
  return (
    <Cadru text={RO}>
      <AntetSecundar
        text={RO.pagini.pentruContabili}
        firimituri={[
          { eticheta: "Acasă", href: "/" },
          { eticheta: "Pentru contabili", href: "/pentru-contabili" },
        ]}
      />
      {/* Contul întâi: e întrebarea care decide dacă merită citit mai departe. */}
      <Pasi sectiune={CONTUL_TAU} />
      <Pasi sectiune={CE_PRIMESTI} />
      <Pasi sectiune={CE_NU_FACE} />
      {/* Ultima, deliberat: obiecția de încredere se pune după ce omul a citit
          ce face și ce nu face, nu înainte. */}
      <Pasi sectiune={INAINTE_SA_RECOMANZI} />
      {/* Pilotul, ultimul: oferta vine după ce omul a citit ce riscă. */}
      <Pasi
        sectiune={PILOT_CONTABILI}
        dupa={
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/cere-demo"
              data-umami-event="cta-pilot-contabili"
              className="bg-mk-accent hover:bg-mk-accent-apasat inline-flex h-12 items-center rounded-lg px-6 text-[0.9375rem] font-semibold text-white transition-colors"
            >
              Vreau în pilot
            </Link>
          </div>
        }
      />
    </Cadru>
  );
}
