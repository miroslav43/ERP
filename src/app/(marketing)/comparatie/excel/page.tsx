// src/app/(marketing)/comparatie/excel/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

import {
  ANTET_COMPARATIE,
  CAND_RAMAI,
  CE_SE_PASTREAZA,
  PERECHI,
} from "@/content/legal/comparatie-excel";
import { LEGATURI_CONEXE } from "@/content/landing/legaturi";
import { RO } from "@/content/landing/ro";

import { AntetSecundar } from "../../_componente/antet-secundar";
import { Banda } from "../../_componente/banda";
import { BandaLunaInchisa } from "../../_componente/benzi/comercial";
import { Cadru } from "../../_componente/cadru";
import { metadatePagina } from "../../_componente/metadate";
import { PeAcelasiSubiect } from "../../_componente/pe-acelasi-subiect";

/**
 * Pontaj în Excel sau în aplicație.
 *
 * Concurentul real al produsului nu e alt program, e foaia de calcul: așa
 * lucrează majoritatea firmelor de 10–150 de oameni. Cine caută comparația asta
 * nu caută un produs, caută un răspuns la „chiar merită să schimb?".
 *
 * Pagina conține o secțiune în care răspunsul e „nu". Nu din modestie: o
 * comparație care pierde de fiecare dată se citește ca reclamă, iar cititorul
 * atent — exact cel care caută comparații înainte să cumpere — o închide.
 */
export const metadata: Metadata = metadatePagina({
  titlu: "Pontaj în Excel sau în aplicație",
  descriere:
    "Unde se rupe foaia de calcul la pontaj și unde nu se rupe deloc. Comparație pe opt aspecte concrete, plus situațiile în care e în regulă să rămâi la Excel.",
  cale: "/comparatie/excel",
});

export default function PaginaComparatieExcel() {
  return (
    <Cadru text={RO}>
      <AntetSecundar
        text={ANTET_COMPARATIE}
        firimituri={[
          { eticheta: "Acasă", href: "/" },
          { eticheta: "Comparații", href: "/comparatie" },
          { eticheta: "Excel sau aplicație", href: "/comparatie/excel" },
        ]}
      />

      <Banda inaltime="medie">
        <div className="border-mk-rigla/40 border-t">
          <div className="border-mk-rigla/40 hidden border-b py-3 md:grid md:grid-cols-12 md:gap-8">
            <p className="text-mk-accent text-[0.875rem] font-semibold md:col-span-3">Aspect</p>
            <p className="text-mk-accent text-[0.875rem] font-semibold md:col-span-4">În Excel</p>
            <p className="font-mk-date border-mk-rigla/40 text-[0.6875rem] font-medium tracking-[0.14em] uppercase md:col-span-5 md:border-l md:pl-8">
              În Administrativo
            </p>
          </div>
          {PERECHI.map((p) => (
            <div
              key={p.aspect}
              className="border-mk-rigla/40 grid gap-3 border-b py-5 md:grid-cols-12 md:gap-8"
            >
              <p className="font-mk-display text-[1rem] leading-[1.25] font-semibold md:col-span-3">
                {p.aspect}
              </p>
              {/*
                Eticheta pe celulă, sub `md`: capul de tabel de mai sus e
                `hidden md:grid`, deci pe telefon — și în textul extras de un
                motor, care nu vede coloane — rândurile nu spuneau care parte e
                Excel și care e aplicația.
              */}
              <p className="text-mk-text-slab text-[0.9375rem] leading-[1.6] md:col-span-4">
                <span className="font-mk-date mb-1 block text-[0.6875rem] font-medium tracking-[0.14em] uppercase md:hidden">
                  În Excel
                </span>
                {p.excel}
              </p>
              <p className="border-mk-rigla/40 text-[0.9375rem] leading-[1.6] md:col-span-5 md:border-l md:pl-8">
                <span className="text-mk-accent mb-1 block text-[0.875rem] font-semibold md:hidden">
                  În Administrativo
                </span>
                {p.aplicatie}
              </p>
            </div>
          ))}
        </div>
      </Banda>

      {/* Foaia lunii închise, mutată din eroul paginii de start pe 21 oct 2026:
          e dovada vizuală a rândului „totalurile se închid” din tabelul de sus. */}
      <BandaLunaInchisa text={RO} />

      {/*
        Secțiunea în care răspunsul e „rămâi la Excel". E partea care face
        pagina credibilă, deci nu se scoate când vine presiunea de conversie.
      */}
      <Banda fundal="cerneala" inaltime="medie" titlu={CAND_RAMAI.titlu} aliniereTitlu="larg">
        <div className="mt-8 max-w-[68ch] space-y-4">
          {CAND_RAMAI.paragrafe.map((p) => (
            <p key={p} className="text-mk-text-inv-slab text-[0.9375rem] leading-[1.7]">
              {p}
            </p>
          ))}
        </div>
      </Banda>

      <Banda inaltime="medie" titlu={CE_SE_PASTREAZA.titlu}>
        <div className="mt-6 max-w-[68ch] space-y-4">
          {CE_SE_PASTREAZA.paragrafe.map((p) => (
            <p key={p} className="text-mk-text-slab text-[0.9375rem] leading-[1.7]">
              {p}
            </p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={RO.hero.ctaPrimar.href}
            data-umami-event="cta-comparatie-excel"
            className="bg-mk-accent hover:bg-mk-accent-apasat inline-flex h-12 items-center rounded-lg px-6 text-[0.9375rem] font-semibold text-white transition-colors"
          >
            {RO.hero.ctaPrimar.eticheta}
          </Link>
          <Link
            href="/pontaj-pe-telefon"
            className="border-mk-rigla hover:border-mk-text inline-flex h-12 items-center rounded border px-6 text-[0.9375rem] font-medium transition-colors"
          >
            Cum se pontează
          </Link>
        </div>
        <PeAcelasiSubiect legaturi={LEGATURI_CONEXE["/comparatie/excel"]} />
      </Banda>
    </Cadru>
  );
}
