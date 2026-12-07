// src/app/(app)/reges/propuneri/page.tsx
import { ArrowLeftRight } from "lucide-react";

import { AccesRestrictionat } from "@/components/feedback/acces-restrictionat";
import { AntetPagina } from "@/components/ui/antet-pagina";
import { Callout } from "@/components/ui/callout";
import { StareGoala } from "@/components/ui/stare-goala";
import { Tabel, type Coloana } from "@/components/ui/tabel";
import { meetsScope } from "@/config/permissions";
import { requireFeature } from "@/lib/auth/features";
import { getPermissionMap, scopeFor } from "@/lib/auth/permissions";
import { formatDate } from "@/lib/format/date";
import {
  citesteTransmiterePermisa,
  contracteEligibilePropunere,
  idOrganizatie,
  interogheazaPropuneriReges,
  optiuniNomenclator,
  propuneriDeRaspuns,
  type RandPropunere,
} from "@/lib/queries/reges";
import { createServerSupabase } from "@/lib/supabase/server";
import { requireTenant } from "@/lib/tenant/resolve-tenant";
import { AnuntTransmitereNeactivata } from "../anunt-transmitere";
import { NavReges } from "../nav-reges";
import { FormularPropunere } from "./formular-propunere";
import { RaspunsPropunere } from "./raspuns-propunere";
import { LinkEntitate } from "@/components/ui/link-entitate";

export const metadata = { title: "REGES-Online — propuneri de detașare și mutare" };

const ETICHETE_STARE: Record<string, string> = {
  noua: "Nouă",
  acceptata: "Acceptată",
  respinsa: "Respinsă",
  incetata: "Încetată",
  expirata: "Expirată",
};

const ETICHETE_FEL: Record<string, string> = { detasare: "Detașare", mutare: "Mutare" };

export default async function PaginaPropuneriReges({
  searchParams,
}: {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // `?nou=<id>`: propunerea tocmai pusă în coadă, evidențiată pe server.
  const nouBrut = (await searchParams)["nou"];
  const nouId = typeof nouBrut === "string" ? nouBrut : null;
  const { tenant } = await requireTenant();
  // Două citiri independente, pe tabele diferite. Înlănțuite erau două
  // dus-întorsuri seriale spre PostgREST; costul e integral rețea, nu bază.
  const [, permisiuni] = await Promise.all([
    requireFeature(tenant.organizationId, "reges"),
    getPermissionMap(tenant.organizationId, tenant.role, tenant.memberId),
  ]);

  if (!meetsScope(scopeFor(permisiuni, "reges:read") ?? undefined, "all")) {
    return (
      <AccesRestrictionat mesaj="Nu aveți dreptul de a consulta propunerile de detașare. Solicitați administratorului firmei permisiunea „REGES — citire”." />
    );
  }
  const poateRaspunde = meetsScope(scopeFor(permisiuni, "reges:transmit") ?? undefined, "all");
  const poateConfigura = meetsScope(scopeFor(permisiuni, "reges:configure") ?? undefined, "all");

  const supabase = await createServerSupabase();
  const organizationId = idOrganizatie(tenant);
  const poatePropune = meetsScope(scopeFor(permisiuni, "reges:create") ?? undefined, "all");
  const poateDeschideFisa = meetsScope(scopeFor(permisiuni, "employees:read") ?? undefined, "all");
  const [propuneri, contracte, temeiuri, transmiterePermisa] = await Promise.all([
    interogheazaPropuneriReges(supabase, organizationId),
    poatePropune
      ? contracteEligibilePropunere(supabase, organizationId)
      : Promise.resolve([] as const),
    poatePropune ? optiuniNomenclator(supabase, "TemeiDetasare") : Promise.resolve([] as const),
    citesteTransmiterePermisa(supabase, organizationId),
  ]);

  const primite = propuneri.filter((p) => p.directie === "primita");
  const trimise = propuneri.filter((p) => p.directie === "trimisa");

  const COLOANE_COMUNE: readonly Coloana<RandPropunere>[] = [
    {
      cheie: "fel",
      antet: "Fel",
      celula: (p) => (
        <span className="text-foreground">
          {ETICHETE_FEL[p.fel] ?? p.fel}
          <span className="text-muted-foreground text-nota block">
            {ETICHETE_STARE[p.stare] ?? p.stare}
          </span>
        </span>
      ),
    },
    {
      cheie: "partener",
      antet: "Angajatorul celălalt",
      celula: (p) => (
        <span className="text-foreground">
          {p.partenerNume ?? "—"}
          {p.partenerCui === null ? null : (
            <span className="text-muted-foreground text-nota block">CUI {p.partenerCui}</span>
          )}
        </span>
      ),
    },
    {
      cheie: "salariat",
      antet: "Salariat",
      // CNP-ul apare doar mascat: o propunere primită descrie un om care nu e
      // (încă) angajatul nostru, iar datele lui n-au ce căuta întregi la noi.
      celula: (p) => (
        <span className="text-foreground">
          {/* Doar propunerea TRIMISĂ descrie un angajat al nostru; cea primită, un om de la alt angajator. */}
          <LinkEntitate
            href={
              p.directie === "trimisa" && p.employeeId !== null && poateDeschideFisa
                ? `/angajati/${p.employeeId}`
                : null
            }
          >
            {p.salariatNume ?? "—"}
          </LinkEntitate>
          {p.salariatCnpUltimele4 === null ? null : (
            <span className="text-muted-foreground text-nota block">
              CNP *********{p.salariatCnpUltimele4}
            </span>
          )}
        </span>
      ),
    },
    {
      cheie: "perioada",
      antet: "Perioada",
      celula: (p) =>
        p.dataInceput === null
          ? "—"
          : `${formatDate(p.dataInceput)} – ${p.dataSfarsit === null ? "nedeterminat" : formatDate(p.dataSfarsit)}`,
    },
    { cheie: "temei", antet: "Temei legal", celula: (p) => p.temeiLegal ?? "—" },
  ];

  // Coloana de acțiuni e `insigna` pe telefon: un `<div>` cu formular într-o
  // celulă redată ca `<p>` rupe hidratarea pe ecran mic — capcana pe care o
  // documentează deja tabelul din pagina principală a modulului.
  const COLOANA_RASPUNS: Coloana<RandPropunere> = {
    cheie: "actiuni",
    antet: "Acțiuni",
    peTelefon: "insigna",
    celula: (p) =>
      // 0234: răspunsul pleacă la ITM, deci cere și acordul platformei.
      p.stare === "noua" && poateRaspunde && transmiterePermisa ? (
        <RaspunsPropunere
          propunereId={p.id}
          descriere={`${(ETICHETE_FEL[p.fel] ?? p.fel).toLowerCase()} pentru ${p.salariatNume ?? "salariatul propus"}`}
        />
      ) : (
        <span className="text-muted-foreground text-nota">
          {p.raspunsLa === null ? "—" : formatDate(p.raspunsLa.slice(0, 10))}
        </span>
      ),
  };

  const coloanePrimite: readonly Coloana<RandPropunere>[] = [...COLOANE_COMUNE, COLOANA_RASPUNS];

  return (
    <div className="space-y-8">
      {/*
        Firimitura „REGES-Online / Propuneri" a dispărut: banda de file spune
        același lucru și, spre deosebire de ea, duce ÎNAPOI cu un clic, nu doar
        în sus. Două indicatoare pentru aceeași apartenență ar fi redundante.
      */}
      <AntetPagina
        titlu="Propuneri de detașare și mutare"
        descriere="La REGES-Online nu se transmite direct o detașare, ci o propunere, pe care angajatorul destinație o acceptă sau o respinge separat."
        file={
          <NavReges
            activ="propuneri"
            poateCiti
            poateConfigura={poateConfigura}
            propuneriDeRaspuns={propuneriDeRaspuns(propuneri)}
          />
        }
      />

      {transmiterePermisa ? null : <AnuntTransmitereNeactivata />}

      {!poateRaspunde ? (
        <Callout fel="informativ" titlu="Doar citire">
          Acceptarea și respingerea cer permisiunea „REGES — transmitere”.
        </Callout>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-foreground font-medium">Primite</h2>
        <Tabel
          randuri={primite}
          coloane={coloanePrimite}
          cheieRand={(p) => p.id}
          densitate="compact"
          caption="Propuneri primite de la alți angajatori"
          gol={
            <StareGoala
              fel="initiala"
              pictograma={ArrowLeftRight}
              titlu="Nicio propunere primită"
              descriere="Aici apar propunerile trimise de alți angajatori către firma dumneavoastră, culese periodic din coada Inspecției Muncii."
            />
          }
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-foreground font-medium">Trimise</h2>
        {poatePropune && transmiterePermisa ? (
          <FormularPropunere contracte={contracte} temeiuri={temeiuri} />
        ) : null}
        <Tabel
          randuri={trimise}
          evidentiat={(p) => p.id === nouId}
          idRand={(p) => `propunere-${p.id}`}
          coloane={COLOANE_COMUNE}
          cheieRand={(p) => p.id}
          // Rândul duce la mesajul din coadă (starea și răspunsul ITM), când există.
          href={(p) => (p.mesajId === null ? null : `/reges/${p.mesajId}`)}
          densitate="compact"
          caption="Propuneri trimise altor angajatori"
          gol={
            <StareGoala
              fel="initiala"
              pictograma={ArrowLeftRight}
              titlu="Nicio propunere trimisă"
              descriere="O detașare pusă pe un contract și transmisă la REGES apare aici, până când angajatorul destinație răspunde."
            />
          }
        />
      </section>
    </div>
  );
}
