// src/app/(app)/reges/page.tsx
import { FileCheck2 } from "lucide-react";
import Link from "next/link";
import { AccesRestrictionat } from "@/components/feedback/acces-restrictionat";
import { AntetPagina } from "@/components/ui/antet-pagina";
import { Callout } from "@/components/ui/callout";
import { buton } from "@/components/ui/buton";
import { StareGoala } from "@/components/ui/stare-goala";
import { Tabel, type Coloana } from "@/components/ui/tabel";
import { meetsScope } from "@/config/permissions";
import { requireFeature } from "@/lib/auth/features";
import { getPermissionMap, scopeFor } from "@/lib/auth/permissions";
import { formatDate } from "@/lib/format/date";
import {
  FILTRE_IMPLICITE,
  idOrganizatie,
  interogheazaEvenimenteReges,
  interogheazaMesajeReges,
  interogheazaPropuneriReges,
  propuneriDeRaspuns,
  type FiltruStare,
  type RandMesaj,
  citesteTransmiterePermisa,
} from "@/lib/queries/reges";
import { citesteRezumatCredentiale } from "@/lib/reges/credentiale";
import { createServerSupabase } from "@/lib/supabase/server";
import { requireTenant } from "@/lib/tenant/resolve-tenant";
import {
  ETICHETE_OPERATIE,
  ETICHETE_STARE_MESAJ,
  ETICHETE_STATUS,
  ETICHETE_TIP,
  OPTIUNI_STARE,
} from "./constante";
import { ActiuniEveniment, ButonExport } from "./actiuni-client";
import { ButonAnuleazaMesaj, ButonPregateste, ButonTransmite } from "./coada-client";
import { AnuntTransmitereNeactivata } from "./anunt-transmitere";
import { NavReges } from "./nav-reges";
import { PastileFiltre } from "@/components/ui/pastile-filtre";

export const metadata = { title: "REGES-Online — evidența evenimentelor" };

const STARI_VALIDE: readonly FiltruStare[] = ["toate", "intarziate", "de_transmis", "transmise"];

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function esteStare(valoare: string | undefined): valoare is FiltruStare {
  return valoare !== undefined && STARI_VALIDE.includes(valoare as FiltruStare);
}

const CLASA_STARE: Record<string, string> = {
  intarziat: "bg-danger/8 text-danger ring-1 ring-danger/40",
  astazi: "bg-warning/12 text-foreground ring-1 ring-warning/40",
  in_termen: "bg-surface text-foreground ring-1 ring-border",
  transmis: "bg-surface text-foreground ring-1 ring-success/40",
  anulat: "bg-surface text-muted-foreground ring-1 ring-border",
};

export default async function PaginaReges(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { tenant } = await requireTenant();
  // Două citiri independente, pe tabele diferite. Înlănțuite erau două
  // dus-întorsuri seriale spre PostgREST; costul e integral rețea, nu bază.
  const [, permisiuni] = await Promise.all([
    requireFeature(tenant.organizationId, "reges"), // modul dezactivat ⇒ 404
    getPermissionMap(tenant.organizationId, tenant.role, tenant.memberId),
  ]);

  const scopCitire = scopeFor(permisiuni, "reges:read") ?? undefined;
  if (!meetsScope(scopCitire, "all")) {
    return (
      <AccesRestrictionat mesaj="Nu aveți dreptul de a consulta registrul general de evidență a salariaților. Solicitați administratorului firmei permisiunea „REGES — citire”." />
    );
  }
  const poateActualiza = meetsScope(scopeFor(permisiuni, "reges:update") ?? undefined, "all");
  const poatePregati = meetsScope(scopeFor(permisiuni, "reges:create") ?? undefined, "all");
  const poateTransmite = meetsScope(scopeFor(permisiuni, "reges:transmit") ?? undefined, "all");
  const poateExporta = meetsScope(scopeFor(permisiuni, "reges:export") ?? undefined, "all");
  // Rândul duce la fișă doar pentru cine o poate deschide pe a ORICUI: cu
  // `employees:read = team` (suprascriere), salariații din afara echipei dau 404.
  const poateDeschideFisa = meetsScope(scopeFor(permisiuni, "employees:read") ?? undefined, "all");
  const poateConfigura = meetsScope(scopeFor(permisiuni, "reges:configure") ?? undefined, "all");

  const parametri = await props.searchParams;
  const stareBruta = Array.isArray(parametri["stare"]) ? parametri["stare"][0] : parametri["stare"];
  // Filtrul de intrare din fișa angajatului: un UUID sau nimic.
  const angajatBrut = Array.isArray(parametri["angajat"])
    ? parametri["angajat"][0]
    : parametri["angajat"];
  const angajatFiltrat =
    typeof angajatBrut === "string" && UUID_RE.test(angajatBrut) ? angajatBrut : null;
  const filtre = {
    ...FILTRE_IMPLICITE,
    stare: esteStare(stareBruta) ? stareBruta : "toate",
    angajat: angajatFiltrat,
  };
  // Filtrul de intrare din registrul de evenimente: mesajele UNUI eveniment.
  const evenimentBrut = parametri["eveniment"];
  const evenimentFiltrat =
    typeof evenimentBrut === "string" && UUID_RE.test(evenimentBrut) ? evenimentBrut : null;
  // Filtrul cozii de mesaje (din sumarul ei): una dintre stările mesajului sau nimic.
  const mesajeBrut = parametri["mesaje"];
  const mesajeFiltrate =
    typeof mesajeBrut === "string" &&
    (["de_transmis", "asteapta_raspuns", "esuat", "reusit"] as const).some((s) => s === mesajeBrut)
      ? mesajeBrut
      : null;

  const supabase = await createServerSupabase();
  const organizationId = idOrganizatie(tenant);
  // Propunerile se citesc și aici, dar NU se randează: din ele iese doar cifra
  // de pe fila „Propuneri detașare". Citirea completă, în locul unui `count()`
  // separat, e ce ține pastila legată de listă — vezi `propuneriDeRaspuns`.
  // Firma cea mai mare din producție are 8 salariați; costul e o interogare în
  // paralel cu celelalte două, nu un rând în plus de latență.
  const [{ randuri, statistici, azi }, coada, propuneri, credentiale, transmiterePermisa] =
    await Promise.all([
      interogheazaEvenimenteReges(supabase, organizationId, filtre),
      interogheazaMesajeReges(supabase, organizationId, 200, angajatFiltrat),
      interogheazaPropuneriReges(supabase, organizationId),
      /*
       * Doar ca să știm DACĂ modulul e legat de Inspecția Muncii — nu ce chei
       * are. Rezumatul nu întoarce niciun secret; `reges_read_credentiale` e
       * chiar funcția care există ca să nu treacă cifrul prin aplicație.
       */
      citesteRezumatCredentiale(supabase, organizationId),
      // 0234: transmiterea o deschide platforma, per firmă.
      citesteTransmiterePermisa(supabase, organizationId),
    ]);

  const mesajePeEveniment = new Map<string, number>();
  for (const m of coada.randuri) {
    if (m.evenimentId !== null)
      mesajePeEveniment.set(m.evenimentId, (mesajePeEveniment.get(m.evenimentId) ?? 0) + 1);
  }

  /*
   * Fără credențiale, NIMIC nu poate pleca: fiecare drum către API trece prin
   * `citesteCredentiale` → `jetonValid`, iar amândouă refuză. Starea e sigură —
   * dar până acum nu era SPUSĂ nicăieri, iar butonul „Transmite acum" arăta la
   * fel ca într-un modul conectat și eșua abia la apăsare, cu un mesaj tehnic.
   *
   * Un modul care se vede, dar nu trimite, e o stare legitimă și utilă: se
   * poate pregăti registrul, se pot vedea termenele, fără nicio atingere a
   * registrului oficial. Ce lipsea era ca omul să știe în care dintre cele două
   * stări se află ÎNAINTE să apese.
   */
  const conectat = credentiale !== null;

  // Coada de mesaje API — un strat SUB registrul de evenimente, nu în locul lui.
  // Un eveniment legal („angajare") se traduce în unul sau două mesaje REGES, iar
  // al doilea nu poate pleca până nu vine identificatorul salariatului din primul.
  const COLOANE_MESAJE: readonly Coloana<RandMesaj>[] = [
    {
      cheie: "operatie",
      antet: "Operație",
      peTelefon: "titlu",
      celula: (m) => (
        <span className="text-foreground">
          {ETICHETE_OPERATIE[m.operatie] ?? m.operatie}
          <span className="text-muted-foreground text-nota block">
            {/* Numele vine din `numeDupaId`, deci e vizibil prin RLS când nu e `null`. */}
            {m.angajatNume !== null && m.angajatId !== null && poateDeschideFisa ? (
              <Link
                href={`/angajati/${m.angajatId}`}
                className="relative underline-offset-2 hover:underline"
              >
                {m.angajatNume}
              </Link>
            ) : (
              (m.angajatNume ?? "—")
            )}
            {m.contractNumar === null ? "" : ` · CIM ${m.contractNumar}`}
          </span>
        </span>
      ),
    },
    {
      cheie: "stare",
      antet: "Stare",
      celula: (m) => (
        <span className="text-foreground">
          {ETICHETE_STARE_MESAJ[m.stare] ?? m.stare}
          {m.rezultatMesaj === null && m.eroare === null ? null : (
            <span className="text-muted-foreground text-nota block">
              {m.rezultatMesaj ?? m.eroare}
            </span>
          )}
        </span>
      ),
    },
    {
      cheie: "referinta",
      antet: "Identificator REGES",
      celula: (m) =>
        m.referintaId === null ? (
          <span className="text-muted-foreground">—</span>
        ) : (
          <code className="text-nota">{m.referintaId}</code>
        ),
    },
    {
      cheie: "trimis",
      antet: "Trimis",
      celula: (m) => (m.trimisLa === null ? "—" : formatDate(m.trimisLa.slice(0, 10))),
    },
    {
      cheie: "actiuni",
      antet: "Acțiuni",
      // `actiuni`, nu `insigna`: butoanele conțin `<div>`-uri, iar insigna e un
      // `<span>` — marcaj nevalid și eroare de hidratare pe telefon.
      peTelefon: "actiuni",
      celula: (m) => {
        if (m.stare !== "de_transmis") return <span className="text-muted-foreground">—</span>;
        return (
          <div className="space-y-2">
            {m.tip === "salariat" && poateTransmite && transmiterePermisa ? (
              <ButonTransmite
                mesajId={m.id}
                numeAngajat={m.angajatNume ?? "salariat"}
                hrefAngajat={
                  poateDeschideFisa && m.angajatId !== null && m.angajatNume !== null
                    ? `/angajati/${m.angajatId}`
                    : null
                }
                transmisibil={m.transmisibil}
              />
            ) : (
              <span className="text-muted-foreground text-nota">
                {!transmiterePermisa
                  ? "Transmitere neactivată"
                  : m.transmisibil
                    ? "Pleacă la următoarea reconciliere"
                    : "Așteaptă mesajul precedent"}
              </span>
            )}
            {poateActualiza ? <ButonAnuleazaMesaj mesajId={m.id} /> : null}
          </div>
        );
      },
    },
  ];

  /**
   * Nicio coloană nu e `sortabil`: citirea REGES n-are cursor, ordinea după
   * termenul de transmitere e chiar rostul registrului, iar un antet care pare
   * sortabil și nu face nimic e mai rău decât unul care nu pare.
   *
   * Coloana de acțiuni e `insigna`, nu `meta`: pe telefon, `meta` randează
   * într-un `<p>`, iar formularul de marcare e un `<div>` — un `<div>` într-un
   * `<p>` rupe HTML-ul la parsare și dă nepotrivire de hidratare. Ca `insigna`
   * stă în afara paragrafului, deasupra linkului care acoperă cardul, deci
   * rămâne apăsabilă.
   */
  const coloane: readonly Coloana<(typeof randuri)[number]>[] = [
    {
      cheie: "salariat",
      antet: "Salariat",
      peTelefon: "titlu",
      celula: (rand) => (
        <>
          <span className="text-foreground font-medium">{rand.angajatNume}</span>
          <span className="text-muted-foreground text-nota block">
            Marca {rand.angajatMarca}
            {rand.contractNumar === null ? "" : ` · CIM ${rand.contractNumar}`}
          </span>
        </>
      ),
    },
    {
      cheie: "eveniment",
      antet: "Eveniment",
      peTelefon: "meta",
      celula: (rand) => {
        // Mesajele deja pregătite din evenimentul ăsta, din coada afișată (cele
        // mai noi 200): legătura dintre registru și coadă lipsea în ambele sensuri.
        const mesaje = mesajePeEveniment.get(rand.id) ?? 0;
        return (
          <>
            {ETICHETE_TIP[rand.tip]}
            {mesaje === 0 ? null : (
              <Link
                href={`/reges?eveniment=${rand.id}#coada-mesaje`}
                className="text-muted-foreground text-nota relative block underline-offset-2 hover:underline"
              >
                {mesaje === 1 ? "un mesaj în coadă" : `${String(mesaje)} mesaje în coadă`}
              </Link>
            )}
          </>
        );
      },
    },
    {
      cheie: "data",
      antet: "Data",
      peTelefon: "meta",
      celula: (rand) => <span className="tabular-nums">{formatDate(rand.dataEvenimentului)}</span>,
    },
    {
      cheie: "termen",
      antet: "Termen",
      peTelefon: "meta",
      celula: (rand) => <span className="tabular-nums">{formatDate(rand.termenTransmitere)}</span>,
    },
    {
      cheie: "stare",
      antet: "Stare",
      peTelefon: "insigna",
      celula: (rand) => (
        <>
          <span
            className={`text-nota inline-block rounded px-2 py-0.5 font-medium ${CLASA_STARE[rand.stare] ?? ""}`}
          >
            {rand.stare === "intarziat"
              ? `Întârziat cu ${rand.zileIntarziere} ${rand.zileIntarziere === 1 ? "zi" : "zile"}`
              : rand.stare === "astazi"
                ? "Termen astăzi"
                : rand.stare === "in_termen"
                  ? `Mai sunt ${rand.zileRamase} ${rand.zileRamase === 1 ? "zi" : "zile"}`
                  : ETICHETE_STATUS[rand.status]}
          </span>
          {rand.eroare === null ? null : (
            <span className="text-danger text-nota mt-1 block">{rand.eroare}</span>
          )}
        </>
      ),
    },
    {
      cheie: "itm",
      antet: "Înregistrare ITM",
      peTelefon: "meta",
      celula: (rand) => rand.numarInregistrare ?? "—",
    },
    {
      cheie: "actiuni",
      antet: "Acțiuni",
      // `actiuni`, nu `insigna`: butoanele conțin `<div>`-uri, iar insigna e un
      // `<span>` — marcaj nevalid și eroare de hidratare pe telefon.
      peTelefon: "actiuni",
      // Două drumuri, deliberat. „Pregătește" traduce evenimentul în mesaje API
      // și e drumul normal de acum înainte. „Marchează transmis" rămâne pentru
      // evenimentele rezolvate ÎN AFARA aplicației — direct din portalul ITM —
      // altfel registrul ar arăta la nesfârșit restanțe care nu există.
      celula: (rand) =>
        rand.stare === "transmis" || rand.stare === "anulat" ? (
          <span className="text-muted-foreground text-nota">Nimic de făcut</span>
        ) : (
          <div className="space-y-2">
            {poatePregati && conectat && transmiterePermisa ? (
              <ButonPregateste evenimentId={rand.id} />
            ) : null}
            {poateActualiza ? (
              <ActiuniEveniment evenimentId={rand.id} numeAngajat={rand.angajatNume} azi={azi} />
            ) : null}
            {!poatePregati && !poateActualiza ? (
              <span className="text-muted-foreground text-nota">Fără drept de transmitere</span>
            ) : null}
            {poatePregati && !transmiterePermisa ? (
              <span className="text-muted-foreground text-nota">Transmitere neactivată</span>
            ) : poatePregati && !conectat ? (
              <span className="text-muted-foreground text-nota">Neconectat la ITM</span>
            ) : null}
          </div>
        ),
    },
  ];

  const bannerNeactivat = transmiterePermisa ? null : <AnuntTransmitereNeactivata />;

  const bannerNeconectat =
    conectat || !transmiterePermisa ? null : (
      <Callout fel="informativ" titlu="Modulul e pornit, dar NU e conectat la Inspecția Muncii">
        Registrul se construiește local: evenimentele se înregistrează, termenele se calculează,
        nimic nu pleacă. Nu există chei API pentru firma aceasta, iar fără ele fiecare încercare de
        transmitere se oprește înainte de a atinge rețeaua.
        {poateConfigura ? (
          <>
            {" "}
            Conectarea se face din fila „Chei API”, și cere o alegere explicită între mediul de test
            și cel de producție.
          </>
        ) : null}
      </Callout>
    );

  return (
    <div className="space-y-6">
      {/*
        „Chei API" era buton de acțiune în antet; acum e a treia filă a benzii.
        Un modul nu-și ține navigarea în două locuri — cine caută secțiunile
        REGES le găsește pe toate pe același rând.
      */}
      <AntetPagina
        titlu="REGES-Online (fost Revisal)"
        descriere={`Registrul general de evidență a salariaților. Netransmiterea în termen a unui eveniment este contravenție, separat pentru fiecare salariat. Situația la ${formatDate(azi)}.`}
        file={
          <NavReges
            activ="registru"
            poateCiti
            poateConfigura={poateConfigura}
            propuneriDeRaspuns={propuneriDeRaspuns(propuneri)}
          />
        }
      />

      {bannerNeactivat}
      {bannerNeconectat}
      <PastileFiltre
        active={
          angajatFiltrat === null
            ? []
            : [
                {
                  cheie: "angajat",
                  eticheta: `Doar: ${
                    randuri.find((r) => r.angajatId === angajatFiltrat)?.angajatNume ??
                    coada.randuri.find((m) => m.angajatId === angajatFiltrat)?.angajatNume ??
                    "angajatul ales"
                  }`,
                },
              ]
        }
      />

      {/*
        Cifrele se numără în bază, pe tot registrul, nu peste rândurile afișate:
        pe filtrul „Transmise” fișa „Întârziate” arăta 0, iar peste 100 de
        evenimente toate patru erau mai mici decât realitatea. De aceea, când un
        filtru e activ, se spune explicit că sinteza nu-l urmează.
      */}
      <section aria-label="Situația întregului registru" className="space-y-2">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {/* Fiecare fișă deschide filtrul de dedesubt care îi conține rândurile. */}
          {[
            {
              eticheta: "Întârziate",
              valoare: statistici.intarziate,
              clasa: CLASA_STARE["intarziat"],
              stare: "intarziate",
            },
            {
              eticheta: "Cu termen azi",
              valoare: statistici.astazi,
              clasa: CLASA_STARE["astazi"],
              stare: "de_transmis",
            },
            {
              eticheta: "În termen",
              valoare: statistici.inTermen,
              clasa: CLASA_STARE["in_termen"],
              stare: "de_transmis",
            },
            {
              eticheta: "Transmise",
              valoare: statistici.transmise,
              clasa: CLASA_STARE["transmis"],
              stare: "transmise",
            },
          ].map((fisa) => (
            <Link
              key={fisa.eticheta}
              href={`/reges?stare=${fisa.stare}`}
              className={`rounded-panou block p-4 hover:underline ${fisa.clasa ?? ""}`}
            >
              <p className="text-corp font-medium">{fisa.eticheta}</p>
              <p className="text-cifra font-semibold tabular-nums">{fisa.valoare}</p>
            </Link>
          ))}
        </div>
        {filtre.stare === "toate" ? null : (
          <p className="text-muted-foreground text-nota">
            Cifrele de mai sus privesc întregul registru, nu filtrul ales.
          </p>
        )}
      </section>

      <nav aria-label="Filtrare după stare" className="flex flex-wrap gap-2">
        {OPTIUNI_STARE.map((optiune) => {
          const activ = optiune.valoare === filtre.stare;
          return (
            <a
              key={optiune.valoare}
              href={`/reges?stare=${optiune.valoare}`}
              aria-current={activ ? "page" : undefined}
              className={buton({ varianta: activ ? "primar" : "secundar" })}
            >
              {optiune.eticheta}
            </a>
          );
        })}
        {poateExporta ? <ButonExport /> : null}
      </nav>

      {randuri.length === 0 ? (
        <StareGoala
          fel="filtrata"
          pictograma={FileCheck2}
          titlu="Niciun eveniment pentru filtrul ales"
          descriere="Evenimentele de raportat se creează automat la înregistrarea unui contract, la modificarea salariului, a funcției sau a normei, la suspendare și la încetare."
          actiune={{ eticheta: "Vezi angajații", href: "/angajati" }}
        />
      ) : (
        <Tabel
          caption="Evenimente REGES-Online, ordonate după termenul de transmitere"
          coloane={coloane}
          randuri={randuri}
          cheieRand={(rand) => rand.id}
          href={(rand) =>
            poateDeschideFisa && rand.angajatVizibil ? `/angajati/${rand.angajatId}` : null
          }
          densitate="compact"
          gol={null}
          // Citirea taie la `filtre.limita` rânduri, fără să spună. Într-un
          // registru unde netransmiterea în termen e contravenție per salariat,
          // un eveniment care nu se vede e mai rău decât o eroare.
          trunchiat={randuri.length >= filtre.limita}
        />
      )}

      <section id="coada-mesaje" className="scroll-mt-24 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-foreground font-medium">Mesaje către Inspecția Muncii</h2>
          {/* Sumarul e și filtrul cozii: respinsele, singurele care cer acțiune,
              se izolează cu un clic. `?mesaje=` se aplică pe rândurile citite. */}
          <p className="text-muted-foreground text-nota flex flex-wrap gap-x-2">
            {(
              [
                ["de_transmis", coada.statistici.deTransmis, "de transmis"],
                ["asteapta_raspuns", coada.statistici.asteapta, "în așteptare"],
                ["esuat", coada.statistici.esuate, "respinse"],
                ["reusit", coada.statistici.reusite, "confirmate"],
              ] as const
            ).map(([cheie, numar, eticheta], indice) => (
              <span key={cheie}>
                {indice === 0 ? "" : "· "}
                <Link
                  href={`/reges?${new URLSearchParams({
                    ...(filtre.stare === "toate" ? {} : { stare: filtre.stare }),
                    ...(filtre.angajat === null ? {} : { angajat: filtre.angajat }),
                    mesaje: cheie,
                  }).toString()}#coada-mesaje`}
                  className={
                    mesajeFiltrate === cheie
                      ? "text-foreground font-medium underline"
                      : "hover:underline"
                  }
                >
                  {numar} {eticheta}
                </Link>
              </span>
            ))}
            {mesajeFiltrate === null ? null : (
              <Link href="/reges#coada-mesaje" className="hover:underline">
                · toate
              </Link>
            )}
          </p>
        </div>
        <Tabel
          caption="Coada de mesaje REGES-Online"
          coloane={COLOANE_MESAJE}
          randuri={coada.randuri.filter(
            (m) =>
              (mesajeFiltrate === null || m.stare === mesajeFiltrate) &&
              (evenimentFiltrat === null || m.evenimentId === evenimentFiltrat),
          )}
          cheieRand={(m) => m.id}
          // Rândul duce la detaliu: acolo se vede ce clasificare va pleca la ITM,
          // se corectează înainte de transmitere și se citește jurnalul apelurilor.
          href={(m) => `/reges/${m.id}`}
          densitate="compact"
          gol={
            <StareGoala
              fel="initiala"
              pictograma={FileCheck2}
              titlu="Nu e nimic de transmis"
              descriere="Un eveniment din registrul de mai sus devine mesaj abia după «Pregătește pentru REGES». Până atunci nu pleacă nimic."
            />
          }
        />
      </section>
    </div>
  );
}
