// src/app/(app)/angajati/[id]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ChevronRight,
  FileCheck,
  FileCog,
  FileText,
  FolderOpen,
  KeyRound,
  Pencil,
} from "lucide-react";

import { AccesRestrictionat } from "@/components/feedback/acces-restrictionat";
import { AntetPagina } from "@/components/ui/antet-pagina";
import { AvatarAngajat } from "@/components/data/avatar-angajat";
import { Badge } from "@/components/ui/badge";
import { buton } from "@/components/ui/buton";
import { IncarcareAvatar } from "@/components/forms/incarcare-avatar";
import { can, getPermissionMap, scopeFor } from "@/lib/auth/permissions";
import { getEnabledFeatures, requireFeature } from "@/lib/auth/features";
import { requireUser } from "@/lib/auth/current-user";
import { evaluariAngajat, listeazaSabloane } from "@/lib/queries/evaluari";
import { requireTenant } from "@/lib/tenant/resolve-tenant";
import { idDinRuta } from "@/lib/rute/parametri";
import {
  ETICHETE_STATUS_EVALUARE,
  TONURI_STATUS_EVALUARE,
  tonPunctaj,
} from "../../evaluari/etichete";
import { formatDate, todayInBucharest } from "@/lib/format/date";
import { contractInVigoareLa } from "@/domain/payroll/contract";
import { textNormaContract } from "@/domain/payroll/program-saptamanal";
import { formatLei } from "@/lib/format/money";
import { Nivel } from "@/components/ui/nivel";
import { cn } from "@/lib/ui/cn";
import { pregatesteIncarcareAvatarulPropriu, salveazaAvatarulPropriu } from "@/lib/actions/profile";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  citesteAngajat,
  citesteComponenteSalariale,
  citesteRezumatDateSensibile,
  citesteScutiriFiscale,
  colegiPentruManager,
  idFisaProprie,
  lantulDeManageri,
  functiiFolosite,
  piediciStergereAngajat,
  rolurileConturilor,
} from "@/lib/queries/employees";
import { departamente } from "@/lib/queries/attendance";
import { citesteTransmiterePermisa } from "@/lib/queries/reges";
import { coduriEligibile } from "@/lib/documents/inrolare";
import { CODURI_INROLARE } from "@/lib/documents/variabile";
import { listeazaSabloanePersonalizate } from "@/lib/queries/sabloane-documente";

import { DialogIncadrare } from "./dialog-incadrare";
import { DialogEmiteDocumente } from "./dialog-emite-documente";
import { optiuniEmitere } from "./documente/optiuni-emitere";
import { ComutatorSefDepartament } from "./comutator-sef-departament";

import {
  ETICHETE_CONTRACT,
  ETICHETE_MOD_LUCRU,
  ETICHETE_ROL_CONT,
  ETICHETE_SCUTIRE,
  ETICHETE_TIP_COMPONENTA,
  TONURI_STATUS,
  etichetaStare,
  rolAdministrativ,
} from "../etichete";
import { ButonIncheieComponenta } from "./buton-incheie-componenta";
import { ButonStergeAngajat } from "./buton-sterge-angajat";
import {
  DialogRegenereazaDocumente,
  type StareDocumentRegenerare,
} from "./dialog-regenereaza-documente";
import { DateSensibile } from "./date-sensibile";
import { DialogConcediere } from "./dialog-concediere";
import { AlegereSuntAngajat } from "./alegere-sunt-angajat";
import { FormularContractNou } from "./formular-contract-nou";
import { FormularComponentaSalariala } from "./formular-componenta-salariala";
import {
  ButonContinuaCiorna,
  ButonEvaluareNoua,
  FormularEvaluareNoua,
} from "./formular-evaluare-noua";
import { FormularInceteazaContract } from "./formular-inceteaza-contract";
import { FormularModificaSalariu } from "./formular-modifica-salariu";
import { FormularScutireFiscala } from "./formular-scutire-fiscala";
import { IncarcareAvatarAdmin } from "./incarcare-avatar-admin";
import { SectiuneConcedii, type ContractDeBazaPentruConcediu } from "./sectiune-concedii";
import { SectiuneSalarizare } from "./sectiune-salarizare";
import { TinteKpi } from "./tinte-kpi";
import { SectiuneDependenti, type RandDependent } from "./sectiune-dependenti";
import { InvitatieAngajat } from "./invitatie-angajat";
import { alegeAdresaDeInvitatie } from "@/lib/invitatii/adresa";
import { DateLipsa } from "./date-lipsa";
import { poateDeschide, type ContextPorti } from "@/config/porti-ruta";
import { SectiuneInAlteModule } from "./sectiune-in-alte-module";
import { RedeschideEvaluare } from "./redeschide-evaluare";
import { Callout } from "@/components/ui/callout";
import { IstoricModificari } from "@/components/audit/istoric-modificari";
import { PermisSofer } from "@/app/(app)/flota/permis-sofer";
// ── început bloc: avantajul în natură din mașina de serviciu (flota F10, 0205) ──
import { SugestieAvantajAuto } from "@/app/(app)/flota/fiscal/sugestie-avantaj-auto";
// ── sfârșit bloc: avantajul în natură ──

export const metadata: Metadata = { title: "Fișa angajatului" };

interface ProprietatiPagina {
  readonly params: Promise<{ readonly id: string }>;
}

const CLASA_SECTIUNE = "rounded-panou border border-border bg-surface p-5 shadow-ridicat";

/** Rezerva pentru caseta „Contract nou" dacă rândul firmei nu se citește; ca în `nou/page.tsx`. */
const ZILE_CONCEDIU_IMPLICIT_FALLBACK = 20;

function Camp({
  eticheta,
  valoare,
}: {
  readonly eticheta: string;
  readonly valoare: string | null;
}) {
  const gol = valoare === null || valoare.length === 0;
  return (
    <div>
      <dt className="text-muted-foreground text-nota tracking-wide uppercase">{eticheta}</dt>
      <dd className={`text-corp mt-0.5 ${gol ? "text-muted-foreground/70 italic" : ""}`}>
        {gol ? "Necompletat" : valoare}
      </dd>
    </div>
  );
}

function GrupCampuri({
  titlu,
  children,
}: {
  readonly titlu: string;
  readonly children: ReactNode;
}) {
  return (
    <div className="border-border border-t pt-4 first:border-t-0 first:pt-0">
      <h3 className="text-muted-foreground text-nota mb-2 font-semibold tracking-wide uppercase">
        {titlu}
      </h3>
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</dl>
    </div>
  );
}

function StareGoala({ mesaj }: { readonly mesaj: string }) {
  return (
    <p className="border-border text-muted-foreground rounded-control text-corp border border-dashed px-3 py-4 text-center">
      {mesaj}
    </p>
  );
}

export default async function PaginaFisaAngajat({ params }: ProprietatiPagina) {
  const { id: idBrut } = await params;
  const id = idDinRuta(idBrut);
  const utilizator = await requireUser();
  const { tenant } = await requireTenant();
  // Două citiri independente, pe tabele diferite. Înlănțuite erau două
  // dus-întorsuri seriale spre PostgREST; costul e integral rețea, nu bază.
  const [, permisiuni, module] = await Promise.all([
    requireFeature(tenant.organizationId, "nucleu"),
    getPermissionMap(tenant.organizationId, tenant.role, tenant.memberId),
    getEnabledFeatures(tenant.organizationId),
  ]);
  const scope = scopeFor(permisiuni, "employees:read") ?? undefined;

  if (scope === undefined) {
    return <AccesRestrictionat mesaj="Nu aveți dreptul de a consulta fișele de personal." />;
  }

  const propriaFisaId =
    scope === "all" ? null : await idFisaProprie(tenant.organizationId, utilizator.id);
  const angajat = await citesteAngajat(tenant.organizationId, id, scope, propriaFisaId);
  if (angajat === null) notFound();
  // Aceeași regulă ca în `invitaAngajatul`: caseta de confirmare a invitației
  // spune dinainte pe ce adresă pleacă (sau că se va tipări o fișă). Calcul
  // pur, fără citire — `seTrimiteEmail` nu ajunge la client.
  const adresaDeInvitatie = alegeAdresaDeInvitatie(angajat, tenant.slug);

  /*
   * ── UN SINGUR VAL, NU OPT ─────────────────────────────────────────────
   * Pagina asta era cea mai grea din tot produsul: opt `await` pe rând, unul
   * după altul, niciunul dependent de rezultatul precedentului — toate au
   * nevoie doar de `angajat`, care e deja în mână. Opt dus-întors înlănțuite
   * la ~27 ms fiecare, plus valurile învelișului deasupra.
   *
   * Porțile de permisiune se evaluează ÎNAINTE, sincron: ele decid dacă o
   * interogare pleacă deloc. `Promise.resolve(…)` pe ramura refuzată păstrează
   * exact semantica de dinainte — nicio interogare, nicio schimbare de tip.
   */
  // Permisiunea ȘI modulul: tipurile de componente de platformă se văd și fără
  // Salarizare, deci formularul apărea la firmele fără modul, iar acțiunile îl
  // refuzau (`feature: "payroll"`). Acum secțiunile nu se randează deloc.
  const arePayroll = module.has("payroll");
  const poateAdaugaScutire = arePayroll && can(permisiuni, "payroll:create", "all");
  const poateAdaugaComponenta = arePayroll && can(permisiuni, "payroll:create", "all");
  // Cheie proprie din 0070; politicile au urmat-o în 0071. Până atunci poarta
  // din bază era `employees:update`, pe care managerul nu o are la niciun
  // scope: acțiunea trecea de preambul și baza o refuza cu 42501, deci
  // formularul era în fapt exclusiv al HR-ului și al administratorului,
  // contrar cerinței „managerul direct".
  // Modulul, nu doar permisiunea: șablonul de platformă e vizibil și fără
  // Evaluări, deci butonul apărea și la firmele fără modul.
  const areEvaluari = module.has("evaluations");
  const poateCreaEvaluare = areEvaluari && can(permisiuni, "evaluations:create", "team");
  const poateEditaEvaluare = areEvaluari && can(permisiuni, "evaluations:update", "team");
  // `redeschideEvaluare` cere `all`: butonul apare doar cu dreptul ăsta.
  const poateRedeschideEvaluare = areEvaluari && can(permisiuni, "evaluations:update", "all");
  // Invitarea are permisiune PROPRIE (0099), separată de `employees:update`:
  // ea consumă un loc din `seats_limit` și creează un cont, nu editează o fișă.
  // Stă printre porțile de sus fiindcă decide dacă pleacă interogarea de mai
  // jos — `invitations_select` cere `users:read` sau `employees:invite`, deci
  // pentru un manager ar fi fost oricum zero rânduri.
  const poateInvita = can(permisiuni, "employees:invite", "all");
  // Tot printre porțile de sus, din același motiv: decide dacă se mai citește
  // nomenclatorul de funcții pentru caseta „Schimbă funcția".
  const poateEditaAngajat = can(permisiuni, "employees:update", "all");
  // Comutatorul de șef scrie în `departments`, deci cere ALTĂ permisiune:
  // un `hr` schimbă încadrarea, dar nu neapărat numește șefi.
  const poateNumiSefi = can(permisiuni, "departments:update", "all");

  /*
   * Regenerarea EMITE documente, deci cere aceeași cheie ca emiterea:
   * `hr_issued_insert` (0005_hr_rls.sql:880-891) verifică `employees:create`.
   * Poarta decide și dacă se mai citește fișa postului, de care depinde doar
   * eligibilitatea bifelor din casetă.
   */
  const poateRegenera = can(permisiuni, "employees:create", "all");
  // Caseta „Contract nou" are aceeași poartă; decide dacă se mai citesc zilele
  // de concediu implicite ale firmei, de care depinde doar textul și câmpul ei.
  const poateCreaContract = can(permisiuni, "employees:create", "all");

  const dbFisa = await createServerSupabase();

  const [
    rezumatSensibil,
    scutiriFiscale,
    componenteSalariale,
    evaluari,
    sabloaneEvaluareBrute,
    sabloaneComponente,
    lantManageri,
    dependentiRes,
    documenteEmiseRes,
    invitatiePendinte,
    optiuniFunctii,
    optiuniDepartamente,
    optiuniColegi,
    sefulDepartamentului,
    areFisaPostului,
    documenteFirma,
    permiseMunca,
    zileConcediuImplicit,
    regesTransmitePermis,
  ] = await Promise.all([
    // Datele sensibile nu se randează deloc dacă scope-ul nu acoperă întreaga organizație.
    scope === "all" ? citesteRezumatDateSensibile(tenant.organizationId, id) : null,
    scope === "all" ? citesteScutiriFiscale(tenant.organizationId, id) : [],
    scope === "all" ? citesteComponenteSalariale(tenant.organizationId, id) : [],
    evaluariAngajat(tenant.organizationId, id),
    // Șabloanele arhivate nu se pot alege la o evaluare nouă: acțiunea le
    // respinge oricum, iar un `<option>` care duce garantat la un refuz e mai
    // rău decât unul absent.
    poateCreaEvaluare ? listeazaSabloane(tenant.organizationId, { includeArhivate: false }) : [],
    scope === "all" && poateAdaugaComponenta
      ? dbFisa
          .from("salary_component_types")
          .select("id, denumire, kind")
          .or(`organization_id.eq.${tenant.organizationId},organization_id.is.null`)
          .eq("activ", true)
          .is("deleted_at", null)
          .order("denumire")
          .then(({ data }) => data ?? [])
      : [],
    lantulDeManageri(tenant.organizationId, angajat.manager_path, angajat.id),
    // Persoanele în întreținere (0069). RLS (`employee_dependents_select` →
    // `app.can_see_employee`) decide singură cine le vede; pagina nu filtrează.
    dbFisa
      .from("employee_dependents")
      .select("id, nume, relatie, data_nasterii, in_intretinere_de_la, in_intretinere_pana_la")
      .eq("organization_id", tenant.organizationId)
      .eq("employee_id", angajat.id)
      .is("deleted_at", null)
      .order("in_intretinere_de_la", { ascending: true })
      .returns<RandDependent[]>(),
    /*
     * Documentele EMISE de aplicație — contractul, fișa postului, acordul de
     * confidențialitate, anexa de proprietate intelectuală, actul adițional de
     * telemuncă. Cele cinci pe care înrolarea le generează dintr-un foc.
     *
     * ── DE CE NU ERAU AICI ────────────────────────────────────────────────
     * Stau în ALTĂ tabelă decât fișierele încărcate: `hr_issued_documents`, cu
     * numerotare proprie pe serie și amprentă SHA-256, față de
     * `employee_documents`. Secțiunea „Documente" citea doar embed-ul
     * `documents` din `citesteAngajat`, adică doar încărcările. Rezultat: omul
     * abia le vedea o dată, în ecranul de confirmare al înrolării, și pe fișă
     * scria „Nu există documente încărcate pentru acest angajat" — despre un
     * angajat cu cinci documente emise pe numele lui.
     *
     * `hr_issued_select` cere doar `app.can_see_employee`: cine a ajuns pe fișă
     * le poate vedea, fără nicio poartă în plus.
     */
    dbFisa
      .from("hr_issued_documents")
      // `hr_document_templates(cod)` e nou aici: fără codul șablonului, caseta
      // de regenerare n-ar putea spune CE document e fiecare rând — `titlu` e
      // text liber, pe care firma îl poate schimba din editorul de șabloane.
      .select(
        "id, titlu, numar_afisat, emis_la, anulat_la, template_id, contract_id, hr_document_templates(cod)",
      )
      .eq("organization_id", tenant.organizationId)
      .eq("employee_id", angajat.id)
      .is("deleted_at", null)
      .order("emis_la", { ascending: false })
      .limit(50),
    /*
     * Invitația plecată și încă neacceptată, dacă există.
     *
     * `maybeSingle()` e sigur: `invitations_employee_pending_uq` (0099) permite
     * o singură invitație în așteptare per fișă. Fără rândul ăsta, butonul
     * spunea „Invită în aplicație" și răspundea „există deja o invitație" —
     * starea era vizibilă doar prin refuz.
     */
    poateInvita && angajat.user_id === null
      ? dbFisa
          .from("invitations")
          .select("email, expires_at")
          .eq("organization_id", tenant.organizationId)
          .eq("employee_id", angajat.id)
          .eq("status", "pending")
          .is("deleted_at", null)
          .maybeSingle()
          .then(({ data }) => data)
      : null,
    // Cele trei liste ale dialogului de încadrare se citesc doar pentru cine îl
    // poate și folosi: fără `employees:update = all` caseta nu se randează, deci
    // ar fi trei drumuri la bază pentru nimic.
    poateEditaAngajat ? functiiFolosite(tenant.organizationId) : [],
    poateEditaAngajat ? departamente(tenant.organizationId) : [],
    // Fișa curentă e exclusă din listă chiar de interogare: nimeni nu-și poate
    // fi propriul manager, iar schema o refuză oricum.
    poateEditaAngajat ? colegiPentruManager(tenant.organizationId, id) : [],
    // Cine conduce ACUM departamentul lui — o coloană, ca să se știe dacă
    // comutatorul pornește bifat. `departamente()` nu o aduce.
    angajat.department === null
      ? null
      : dbFisa
          .from("departments")
          .select("manager_employee_id")
          .eq("organization_id", tenant.organizationId)
          .eq("id", angajat.department.id)
          .is("deleted_at", null)
          .maybeSingle()
          .then(({ data }) => data),
    /*
     * Doar EXISTENȚA fișei postului, nu conținutul ei.
     *
     * Fișa postului e singurul dintre cele cinci documente care se sare tăcut
     * când lipsește (`inrolare.ts`, `coduriEligibile`). Fără verificarea asta,
     * caseta ar oferi o bifă care nu produce nimic la apăsare — niciun
     * document, niciun mesaj.
     */
    poateRegenera
      ? dbFisa
          .from("job_descriptions")
          .select("id")
          .eq("employee_id", angajat.id)
          .is("deleted_at", null)
          .limit(1)
          .maybeSingle()
          .then(({ data }) => data !== null)
      : false,
    // Documentele create de firmă, pentru caseta „Emite document". Aceeași
    // poartă ca regenerarea: emiterea cere `employees:create = all`.
    poateRegenera ? listeazaSabloanePersonalizate(dbFisa, tenant.organizationId) : [],
    // Permisul de muncă (0097+): doar la scope `all`, ca datele de identitate.
    scope === "all"
      ? dbFisa
          .from("work_permits")
          .select("id, tip_permis, numar, emis_de, valabil_de_la, valabil_pana")
          .eq("organization_id", tenant.organizationId)
          .eq("employee_id", id)
          .is("deleted_at", null)
          .order("valabil_pana", { ascending: false })
          .then(({ data }) => data ?? [])
      : Promise.resolve([]),
    // Zilele de concediu implicite ale firmei, pentru caseta „Contract nou":
    // aceeași citire ca în `nou/page.tsx`. Textul casetei spunea „21 de zile"
    // literal în timp ce regula firmei dădea 20 (QA 8 oct 2026, HR-023).
    poateCreaContract
      ? dbFisa
          .from("organizations")
          .select("zile_concediu_anual_implicit")
          .eq("id", tenant.organizationId)
          .maybeSingle()
          .then(({ data }) => data?.zile_concediu_anual_implicit ?? ZILE_CONCEDIU_IMPLICIT_FALLBACK)
      : ZILE_CONCEDIU_IMPLICIT_FALLBACK,
    // 0234: dialogul de concediere spune dacă încetarea pleacă la ITM sau rămâne
    // doar în registrul din aplicație. Fără modul, nu se citește nimic.
    module.has("reges") ? citesteTransmiterePermisa(dbFisa, tenant.organizationId) : false,
  ]);

  // Aruncat, nu înghițit cu `?? []`: o listă goală din cauza unei erori arată
  // exact ca dosarul gol al unui angajat nou, iar asta e chiar defectul reparat
  // mai sus. Eroarea ajunge la `angajati/error.tsx`, care are buton de reîncărcare.
  if (documenteEmiseRes.error !== null) {
    throw new Error("Nu am putut încărca documentele emise ale angajatului.");
  }
  const documenteEmise = documenteEmiseRes.data;
  // Documentul activ emis pentru fiecare contract: cardul contractului îl leagă.
  const documentContract = new Map<string, string>();
  for (const d of documenteEmise) {
    if (d.contract_id !== null && d.anulat_la === null && !documentContract.has(d.contract_id)) {
      documentContract.set(d.contract_id, d.id);
    }
  }
  // Fișa de cumul (`is_primary = false`) își leagă fișa principală a aceleiași persoane.
  const fisaPrincipala =
    angajat.is_primary || angajat.user_id === null
      ? null
      : ((
          await dbFisa
            .from("employees")
            .select("id, full_name")
            .eq("organization_id", tenant.organizationId)
            .eq("user_id", angajat.user_id)
            .eq("is_primary", true)
            .is("deleted_at", null)
            .maybeSingle()
        ).data ?? null);

  const sabloaneEvaluare = sabloaneEvaluareBrute.map((s) => ({
    id: s.id,
    denumire: s.denumire,
    criterii: s.criterii,
  }));

  /*
   * TOATE contractele active, nu doar primul găsit.
   *
   * Codul de dinainte lua `find(...)` și băga restul în blocul pliat „Istoric
   * contracte și acte adiționale". La cumul de funcții — caz pe care lista
   * chiar îl marchează, prin `is_primary` și eticheta „(cumul de funcții)" —
   * al doilea contract ACTIV ajungea sub eticheta „istoric", lângă cele
   * încetate. Că nu era intenționat se vedea chiar acolo: blocul pliat testa
   * `contract.status === "activ"` ca să ofere butonul de încetare, adică oferea
   * încetarea unui contract dintr-o secțiune numită istoric.
   *
   * `contractPrincipal` rămâne primul activ de bază: el guvernează formularul
   * de modificare salarială de la baza secțiunii.
   */
  const contracteActive = angajat.contracts.filter((c) => c.status === "activ");
  const contractPrincipal =
    contracteActive.find((c) => !c.este_act_aditional) ?? contracteActive[0] ?? null;
  const contracteIstoric = angajat.contracts.filter((c) => c.status !== "activ");
  // Punctul de lucru din contractul principal (0097), citit prin RLS: cine n-are
  // `departments:read` primește `null`, iar rândul spune „Setat", fără nume.
  const punctLucruId = contractPrincipal?.punct_lucru_id ?? null;
  const punctLucru =
    punctLucruId === null
      ? null
      : ((
          await dbFisa
            .from("puncte_lucru")
            .select("id, denumire")
            .eq("organization_id", tenant.organizationId)
            .eq("id", punctLucruId)
            .is("deleted_at", null)
            .maybeSingle()
        ).data ?? null);

  /*
   * Salariul ÎN VIGOARE azi. După un act adițional, contractul de bază rămâne
   * cum a fost semnat, iar salariul nou stă pe rândul actului — deci
   * `contractPrincipal.salariu_baza` ar arăta salariul de la angajare.
   */
  const azi = todayInBucharest();
  const contractInVigoare = contractInVigoareLa(
    angajat.contracts.map((c) => ({
      id: c.id,
      esteActAditional: c.este_act_aditional,
      parentContractId: c.parent_contract_id,
      status: c.status,
      valabilDeLa: c.valabil_de_la,
      valabilPana: c.valabil_pana,
      dataContract: c.data_contract,
      salariuBaza: Number(c.salariu_baza),
      normaOreZi: Number(c.norma_ore_zi),
      normaOreSaptamana: Number(c.norma_ore_saptamana),
    })),
    azi,
  );
  const [anAzi = 0, lunaAzi = 1] = azi.split("-").map(Number);
  const primaZiLunaUrmatoare =
    lunaAzi === 12
      ? `${String(anAzi + 1)}-01-01`
      : `${String(anAzi)}-${String(lunaAzi + 1).padStart(2, "0")}-01`;

  /*
   * Ce țintește concedierea de la finalul paginii: primul contract de BAZĂ
   * activ, niciodată un act adițional.
   *
   * `inceteazaContract` arhivează fișa doar când nu mai rămâne niciun contract
   * cu `este_act_aditional = false` activ. Un act adițional încetat n-ar scoate
   * pe nimeni din efectiv, deci butonul care promite exact asta n-are voie
   * să-l țintească — ar „reuși" fără să facă ce scrie pe el.
   */
  const contracteDeBazaActive = contracteActive.filter((c) => !c.este_act_aditional);

  /*
   * Contractul de bază după care `app.drept_concediu` (0193) calculează
   * dreptul de odihnă: cel ACTIV, altfel cel mai recent (un angajat încetat
   * are încă un sold de explicat). Aceeași alegere ca `order by (status =
   * 'activ') desc, valabil_de_la desc limit 1` din funcția SQL.
   */
  const contractDeBazaPentruConcediu = ((): ContractDeBazaPentruConcediu | null => {
    const contract =
      contracteDeBazaActive[0] ??
      [...angajat.contracts]
        .filter((c) => !c.este_act_aditional)
        .sort((a, b) => b.valabil_de_la.localeCompare(a.valabil_de_la))[0] ??
      null;
    if (contract === null) return null;
    return {
      zileConcediuAnual: contract.zile_concediu_anual,
      valabilDeLa: contract.valabil_de_la,
      incetatLa: contract.incetat_la,
    };
  })();

  /*
   * Starea per document, pentru bifele casetei de regenerare.
   *
   * Se potrivește pe CODUL șablonului, nu pe `titlu`: titlul e text liber, pe
   * care firma îl poate schimba din editorul de șabloane, deci ar fi fost o
   * cheie care se rupe exact la firmele care și-au personalizat documentele.
   * Se ia doar documentul ACTIV — cel anulat de o regenerare anterioară nu mai
   * e predecesorul nimănui.
   */
  const documenteRegenerare = ((): readonly StareDocumentRegenerare[] => {
    if (!poateRegenera || contractPrincipal === null) return [];
    const eligibile = coduriEligibile(contractPrincipal.work_mode, areFisaPostului);
    const activePeCod = new Map(
      documenteEmise
        .filter((d) => d.anulat_la === null && typeof d.hr_document_templates?.cod === "string")
        .map((d) => [d.hr_document_templates?.cod ?? "", d]),
    );

    return CODURI_INROLARE.map((cod) => {
      const activ = activePeCod.get(cod);
      const eligibil = eligibile.includes(cod);
      return {
        cod,
        numarAfisat: activ?.numar_afisat ?? null,
        emisLaAfisat: activ === undefined ? null : formatDate(activ.emis_la),
        eligibil,
        motivNeeligibil: eligibil
          ? null
          : cod === "fisa_postului"
            ? "Angajatul nu are fișa postului completată."
            : "Nu se aplică modului de lucru din contract.",
      };
    });
  })();

  const esteFisaProprie = angajat.user_id === utilizator.id;
  const contextPorti: ContextPorti = { features: module, permissions: permisiuni };
  const poateDeschideListaAngajati = poateDeschide("/angajati", contextPorti);
  // La scope `team`, echipa exclude fișa proprie (`can_access_evaluation`,
  // 0170): butonul se vedea, iar inserarea era refuzată de RLS.
  const poateCreaEvaluareAici =
    poateCreaEvaluare &&
    !(esteFisaProprie && scopeFor(permisiuni, "evaluations:create") === "team");
  const poateIncarcaPtOricine = can(permisiuni, "users:update", "all");
  // Pragul `team` e cel mai mic care deschide ecranul: `org_admin` are `all`
  // (toată firma), managerul `team` (doar echipa lui, restul îl oprește RLS).
  const poateAcordaPermisiuni = can(permisiuni, "roles:update", "team");
  const poateVedeaRegulileConcediu = can(permisiuni, "leave:read", "all");
  // Ștergerea are permisiune PROPRIE, nu `employees:update`: seed-ul o dă doar
  // lui `org_admin`, `hr` și `super_admin`, iar managerul — care poate edita
  // fișele echipei — nu o are deloc.
  const poateSterge = can(permisiuni, "employees:delete", "all");
  // Numărate doar când butonul chiar apare. Două `count` în plus la fiecare
  // deschidere de fișă, pentru un buton pe care jumătate din roluri nu-l văd,
  // ar fi cost curat.
  const [piediciStergere, roluriConturi] = await Promise.all([
    poateSterge ? piediciStergereAngajat(tenant.organizationId, angajat.id, esteFisaProprie) : null,
    rolurileConturilor(tenant.organizationId, [angajat.user_id]),
  ]);
  // Rolul din aplicație, dacă fișa are cont și dacă rolul spune ceva. Vezi nota
  // din `../etichete.ts`: e altă informație decât `status`, de aceea altă
  // insignă — și tot de acolo vine reștampilarea lui „Candidat”.
  const rolCont = rolAdministrativ(roluriConturi.get(angajat.user_id ?? "") ?? null);
  const stareAfisata = etichetaStare(angajat.status, rolCont);

  /*
   * Cele două fețe ale secțiunii de la finalul paginii, niciodată amândouă.
   *
   * Cât timp există contract activ, ștergerea e refuzată de
   * `mesajRefuzStergere` — deci un buton „Șterge fișa” lângă „Concediază” ar fi
   * arătat, din două, unul care nu poate funcționa. Invers, după încetare nu mai
   * e pe cine concedia. Ordinea de pe ecran ajunge astfel ordinea reală: întâi
   * pleacă omul, abia apoi (dacă chiar e nevoie) dispare fișa.
   *
   * Numărul de contracte vine din `piediciStergere`, nu din lista randată:
   * aceeași sursă pe care o citește acțiunea, deci ecranul nu poate promite
   * altceva decât acceptă serverul. `null` = rolul n-are `employees:delete`.
   */
  const contractDeConcediat = poateEditaAngajat ? (contracteDeBazaActive[0] ?? null) : null;
  const poateStergeFisa = piediciStergere !== null && piediciStergere.contracteActive === 0;

  const dependenti = dependentiRes.data ?? [];

  // Nota „fără cont" și lanțul managerial coboară sub titlu, prin prop-ul
  // `file` al antetului: rămân în același bloc, nu ca frați ai lui.
  const notaFaraCont =
    poateIncarcaPtOricine && angajat.user_id === null ? (
      <p className="text-muted-foreground text-nota italic">
        Fără cont în portal — nu i se poate atașa o fotografie.
      </p>
    ) : null;
  const lantAfisat =
    lantManageri.length > 0 ? (
      <ol className="text-corp flex flex-wrap items-center gap-1.5">
        {lantManageri.map((veriga) => (
          <li key={veriga.id} className="flex items-center gap-1.5">
            <Link
              href={`/angajati/${veriga.id}`}
              className="border-border bg-background hover:border-primary/30 hover:bg-primary/5 inline-flex items-center gap-1.5 rounded-full border py-1 pr-3 pl-1 transition-colors"
            >
              <AvatarAngajat url={veriga.avatar_url} nume={veriga.full_name} marime="sm" />
              <span className="font-medium">{veriga.full_name}</span>
            </Link>
            <ChevronRight aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
          </li>
        ))}
        <li className="border-primary/30 bg-primary/5 inline-flex items-center gap-1.5 rounded-full border py-1 pr-3 pl-1">
          <AvatarAngajat url={angajat.avatar_url} nume={angajat.full_name} marime="sm" />
          <span className="text-primary font-semibold">{angajat.full_name}</span>
        </li>
      </ol>
    ) : angajat.manager_path.length > 1 ? (
      <p className="text-muted-foreground text-nota">
        Lanțul de manageri nu a putut fi determinat.
      </p>
    ) : null;
  const subAntet =
    notaFaraCont === null && lantAfisat === null ? null : (
      <div className="flex flex-col gap-2">
        {notaFaraCont}
        {lantAfisat}
      </div>
    );

  return (
    <div className="space-y-6">
      {/*
        `@container` + `@2xl:`, NU `lg:`.

        Pragul care contează aici e lățimea CARDULUI, nu a ferestrei, iar cele
        două merg în sens invers exact pe intervalul care se rupea: meniul
        lateral devine fix la `md` (768px) și ia 16rem. La 767px conținutul are
        ~719px și încape; la 768px are ~464px și nu mai încape. Un prag pe
        fereastră ar fi făcut layout-ul mai strâmt fix acolo unde ecranul se
        lățește. Interogarea pe container măsoară ce rămâne după meniu, deci
        prinde și meniul colapsat, și fișa pusă vreodată într-o coloană.

        Blocul de încărcare a fotografiei are `min-w-56` înăuntru: cu avatarul
        și spațiul dintre ele, cere ~320px și nu coboară sub atât. Sub 42rem de
        card îl las pe un rând propriu, ca antetul să primească toată lățimea.
      */}
      <div className={cn(CLASA_SECTIUNE, "@container")}>
        <div className="flex flex-col gap-4 @2xl:flex-row @2xl:items-start">
          {esteFisaProprie ? (
            <IncarcareAvatar
              urlInitial={angajat.avatar_url}
              nume={angajat.full_name}
              pregateste={pregatesteIncarcareAvatarulPropriu}
              salveaza={salveazaAvatarulPropriu}
            />
          ) : poateIncarcaPtOricine && angajat.user_id !== null ? (
            <IncarcareAvatarAdmin
              employeeId={angajat.id}
              urlInitial={angajat.avatar_url}
              nume={angajat.full_name}
            />
          ) : (
            <AvatarAngajat url={angajat.avatar_url} nume={angajat.full_name} marime="lg" />
          )}
          <AntetPagina
            className="min-w-0 @2xl:flex-1"
            titlu={angajat.full_name}
            /*
             * Fișa proprie și cea de administrator se declară în descriere, nu
             * într-un banner separat: e o proprietate a fișei, ca marca sau
             * departamentul, iar un banner ar concura cu avertismentele reale.
             *
             * Fișa creată automat pentru un `org_admin` (0083) arată altfel un
             * rând gol — fără funcție, fără contract — și a fost deja ștearsă o
             * dată de pe baza reală, tocmai fiindcă părea rest de test.
             */
            firimituri={[
              { eticheta: "Angajați", href: "/angajati" },
              { eticheta: angajat.full_name },
            ]}
            descriere={
              <>
                {esteFisaProprie ? "Fișa dumneavoastră · " : ""}Marca {angajat.marca}
                {angajat.functie === null ? null : (
                  <>
                    {" · "}
                    {/* Funcția și departamentul duc la oamenii lor, prin filtrele listei. */}
                    {poateDeschideListaAngajati ? (
                      <Link
                        href={`/angajati?functie=${encodeURIComponent(angajat.functie)}&status=activ`}
                        className="underline-offset-2 hover:underline"
                      >
                        {angajat.functie}
                      </Link>
                    ) : (
                      angajat.functie
                    )}
                  </>
                )}
                {angajat.department === null ? null : (
                  <>
                    {" · "}
                    {poateDeschide("/departamente", contextPorti) ? (
                      <Link
                        href={`/departamente?departament=${angajat.department.id}`}
                        className="underline-offset-2 hover:underline"
                      >
                        {angajat.department.denumire}
                      </Link>
                    ) : (
                      angajat.department.denumire
                    )}
                  </>
                )}
                {angajat.status === "candidat" && angajat.user_id !== null
                  ? " · Administrator, fără contract de muncă — devine salariat la primul contract"
                  : ""}
              </>
            }
            /*
              Ștergerea NU mai e aici. Antetul e locul lucrurilor pe care le
              faci des cu fișa deschisă — permisiuni, editare — iar ea era a
              treia, lipită de ele, la un pixel distanță de „Editează fișa".
              A coborât în secțiunea de la finalul paginii, lângă concediere,
              unde ordinea de pe ecran spune ce se întâmplă în ce ordine.
            */
            actiuni={
              <>
                {/* Nimeni nu-și acordă sieși: `role_permissions_insert` (0063)
                    cere `member_id` diferit de membrul curent. */}
                {poateAcordaPermisiuni && !esteFisaProprie ? (
                  <Link
                    href={`/angajati/${angajat.id}/permisiuni`}
                    className={buton({ varianta: "secundar" })}
                  >
                    <KeyRound aria-hidden="true" className="size-3.5" />
                    Permisiuni
                  </Link>
                ) : null}
                {poateEditaAngajat ? (
                  <Link
                    href={`/angajati/${angajat.id}/editeaza`}
                    className={buton({ varianta: "secundar" })}
                  >
                    <Pencil aria-hidden="true" className="size-3.5" />
                    Editează fișa
                  </Link>
                ) : null}
                {rolCont === null ? null : (
                  <Badge className="text-corp px-3 py-1" ton="neutru">
                    {ETICHETE_ROL_CONT[rolCont]}
                  </Badge>
                )}
                <Badge className="text-corp px-3 py-1" ton={TONURI_STATUS[angajat.status]}>
                  {stareAfisata}
                </Badge>
              </>
            }
            {...(subAntet === null ? {} : { file: subAntet })}
          />
        </div>
      </div>

      {/*
        Restanța de date, imediat sub antet.
        Fișele create înainte de 0097 n-au act de identitate complet și n-au
        adresă — verificat pe baza reală: toate 11. Fără semnalul ăsta,
        lipsa iese la lumină abia la prima emitere de contract sau la prima
        transmitere către ITM.
      */}
      <DateLipsa
        employeeId={angajat.id}
        poateEdita={poateEditaAngajat}
        fisa={{
          serie_act: angajat.serie_act,
          numar_act: angajat.numar_act,
          act_eliberat_de: angajat.act_eliberat_de,
          act_eliberat_la: angajat.act_eliberat_la,
          adresa_strada: angajat.adresa_strada,
          adresa_oras: angajat.adresa_oras,
          adresa_judet: angajat.adresa_judet,
          // `null` când actorul n-are dreptul de a vedea rezumatul sensibil:
          // atunci nu se poate ști dacă CNP-ul lipsește, iar o restanță
          // inventată e mai rea decât una netrecută în listă.
          cnpUltimele4: rezumatSensibil?.cnp_last4 ?? "—",
          cetatenie: angajat.cetatenie,
        }}
      />

      {/*
        Încadrarea, ÎNAINTEA datelor personale și în secțiune proprie.

        Funcția, departamentul și managerul direct existau până acum doar în
        linia mică de sub titlu (`Marca 0002 · HR Lead · Producție`), unde se
        citesc dar nu se pot schimba, și în formularul de editare, unde sunt
        trei câmpuri din treizeci și șase. Cine tocmai a definit o funcție în
        nomenclator și vrea s-o pună pe cineva se uită AICI — asta e întrebarea
        care a cerut ecranul.

        Nu e „date personale": funcția e o decizie a firmei, nu un atribut al
        omului. De aceea secțiune separată, nu un al patrulea grup acolo.
      */}
      {fisaPrincipala === null ? null : (
        <Callout fel="informativ" titlu="Fișă de cumul de funcții">
          Fișa asta e secundară: persoana are și o fișă principală,{" "}
          <Link href={`/angajati/${fisaPrincipala.id}`} className="underline underline-offset-2">
            {fisaPrincipala.full_name ?? "fișa principală"}
          </Link>
          , unde stau contul, concediile și evaluările.
        </Callout>
      )}

      <section aria-labelledby="titlu-incadrare" className={CLASA_SECTIUNE}>
        <h2 id="titlu-incadrare" className="text-sectiune mb-4 font-medium">
          Încadrare
        </h2>
        <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
          {poateEditaAngajat ? (
            <DialogIncadrare
              employeeId={angajat.id}
              functie={angajat.functie}
              codCor={angajat.cod_cor}
              departamentId={angajat.department?.id ?? null}
              managerId={lantManageri.at(-1)?.id ?? null}
              departamente={optiuniDepartamente}
              colegi={optiuniColegi}
              functiiFolosite={optiuniFunctii}
            />
          ) : null}
          {/*
            Comutatorul apare DOAR când omul are un departament: „șef al
            departamentului —" n-ar avea niciun înțeles, iar acțiunea l-ar
            refuza oricum.
          */}
          {poateNumiSefi && angajat.department !== null ? (
            <ComutatorSefDepartament
              employeeId={angajat.id}
              departamentId={angajat.department.id}
              departamentDenumire={angajat.department.denumire}
              esteSef={sefulDepartamentului?.manager_employee_id === angajat.id}
            />
          ) : null}
        </div>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-muted-foreground text-nota tracking-wide uppercase">Funcție</dt>
            <dd className="mt-0.5 flex flex-wrap items-baseline gap-2">
              {angajat.functie !== null && poateDeschideListaAngajati ? (
                <Link
                  href={`/angajati?functie=${encodeURIComponent(angajat.functie)}&status=activ`}
                  className="text-corp underline-offset-2 hover:underline"
                >
                  {angajat.functie}
                </Link>
              ) : (
                <span
                  className={cn(
                    "text-corp",
                    angajat.functie === null && "text-muted-foreground/70 italic",
                  )}
                >
                  {angajat.functie ?? "Nedeclarată"}
                </span>
              )}
              {/*
                Codul COR lângă denumire, nu într-un câmp separat: el e ce se
                declară la ITM, iar absența lui BLOCHEAZĂ exportul REVISAL
                (`domain/reges/export.ts` îl respinge). Pe baza reală, toate
                cele opt fișe cu funcție îl aveau gol — deci golul trebuie să se
                vadă, nu să tacă.
              */}
              {angajat.cod_cor === null ? (
                <span className="text-danger text-nota">fără cod COR</span>
              ) : (
                <span className="text-muted-foreground text-nota font-mono">{angajat.cod_cor}</span>
              )}
            </dd>
          </div>
          {/* Departamentul duce la panoul lui (`/departamente?departament=`),
              doar pentru cine poate deschide pagina structurii. */}
          {angajat.department !== null && poateDeschide("/departamente", contextPorti) ? (
            <div>
              <dt className="text-muted-foreground text-nota tracking-wide uppercase">
                Departament
              </dt>
              <dd className="text-corp mt-0.5">
                <Link
                  href={`/departamente?departament=${angajat.department.id}`}
                  className="underline-offset-2 hover:underline"
                >
                  {angajat.department.denumire}
                </Link>
              </dd>
            </div>
          ) : (
            <Camp eticheta="Departament" valoare={angajat.department?.denumire ?? null} />
          )}
          {/*
            Managerul DIRECT, adică ultima verigă a lanțului deja citit pentru
            sub-antet — nu o a doua interogare. Lanțul de deasupra arată tot
            drumul până la vârf; aici contează cine aprobă concediile omului,
            iar „Nedesemnat" e informația care lipsea de pe fișă: fără manager
            direct, cererile lui nu ajung la nimeni.
          */}
          {/* Aceeași persoană e deja link în lanțul de sub titlu (a venit prin
              RLS); aici era text simplu — inconsecvență pe aceeași fișă. */}
          {lantManageri.at(-1) === undefined ? (
            <Camp eticheta="Manager direct" valoare={null} />
          ) : (
            <div>
              <dt className="text-muted-foreground text-nota tracking-wide uppercase">
                Manager direct
              </dt>
              <dd className="text-corp mt-0.5">
                <Link
                  href={`/angajati/${lantManageri.at(-1)?.id ?? ""}`}
                  className="underline-offset-2 hover:underline"
                >
                  {lantManageri.at(-1)?.full_name}
                </Link>
              </dd>
            </div>
          )}
          {/* Sensul angajat → punct de lucru lipsea cu totul de pe fișă. */}
          {punctLucruId === null ? (
            <Camp eticheta="Punct de lucru" valoare={null} />
          ) : punctLucru !== null && poateDeschide("/puncte-lucru", contextPorti) ? (
            <div>
              <dt className="text-muted-foreground text-nota tracking-wide uppercase">
                Punct de lucru
              </dt>
              <dd className="text-corp mt-0.5">
                <Link
                  href={`/puncte-lucru?punct=${punctLucru.id}#punct-${punctLucru.id}`}
                  className="underline-offset-2 hover:underline"
                >
                  {punctLucru.denumire}
                </Link>
              </dd>
            </div>
          ) : (
            <Camp eticheta="Punct de lucru" valoare={punctLucru?.denumire ?? "Setat"} />
          )}
        </dl>
      </section>

      {/*
        Fișa ca punct de plecare: ce ține de om în celelalte module, cu un clic,
        prefiltrat pe el. Cardurile apar doar unde pagina-țintă se deschide
        pentru rolul ăsta (registrul porților), deci hr nu vede diurna și
        managerul nu vede salarizarea — nu ca listă goală, ci deloc.
      */}
      <SectiuneInAlteModule
        organizationId={tenant.organizationId}
        angajat={{ id: angajat.id, full_name: angajat.full_name }}
        permisiuni={permisiuni}
        module={module}
        esteFisaProprie={esteFisaProprie}
        azi={azi}
      />

      <section aria-labelledby="titlu-date-personale" className={CLASA_SECTIUNE}>
        <h2 id="titlu-date-personale" className="text-sectiune mb-4 font-medium">
          Date personale
        </h2>
        <div className="space-y-4">
          <GrupCampuri titlu="Identitate">
            <Camp eticheta="Nume" valoare={angajat.last_name} />
            <Camp eticheta="Prenume" valoare={angajat.first_name} />
            <Camp
              eticheta="Data nașterii"
              valoare={angajat.data_nasterii === null ? null : formatDate(angajat.data_nasterii)}
            />
            <Camp eticheta="Cetățenie" valoare={angajat.cetatenie} />
            <Camp
              eticheta="Angajat din"
              valoare={angajat.hired_on === null ? null : formatDate(angajat.hired_on)}
            />
          </GrupCampuri>
          <GrupCampuri titlu="Contact">
            <Camp eticheta="E-mail personal" valoare={angajat.email_personal} />
            <Camp eticheta="E-mail de serviciu" valoare={angajat.email_serviciu} />
            <Camp eticheta="Telefon" valoare={angajat.telefon} />
            <Camp
              eticheta="Adresă"
              valoare={[angajat.adresa_strada, angajat.adresa_oras, angajat.adresa_judet]
                .filter((v) => v !== null)
                .join(", ")}
            />
            <Camp
              eticheta="Contact de urgență"
              valoare={[angajat.contact_urgenta_nume, angajat.contact_urgenta_telefon]
                .filter((v) => v !== null)
                .join(" · ")}
            />
          </GrupCampuri>
          <GrupCampuri titlu="Situație personală">
            <Camp
              eticheta="Persoane în întreținere"
              valoare={String(angajat.nr_persoane_intretinere)}
            />
            <Camp eticheta="Grad de handicap" valoare={angajat.grad_handicap} />
          </GrupCampuri>
          {/*
            Accesul în aplicație. Apare DOAR când fișa n-are cont: odată legată,
            butonul n-ar avea ce face, iar prezența lui ar sugera că mai e ceva
            de apăsat. Verificat pe baza reală: 4 din 11 fișe active n-aveau
            `user_id`, adică exact oamenii pentru care s-a construit pontarea de
            pe telefon.
          */}
          {poateInvita && angajat.user_id === null ? (
            <div className="sm:col-span-2">
              <h3 className="text-muted-foreground text-nota mb-2 font-medium tracking-wide uppercase">
                Acces în aplicație
              </h3>
              <InvitatieAngajat
                employeeId={angajat.id}
                numeAngajat={angajat.full_name}
                numeFirma={tenant.name}
                pendinte={
                  invitatiePendinte === null
                    ? null
                    : { adresa: invitatiePendinte.email, expiraLa: invitatiePendinte.expires_at }
                }
                adresaPrevazuta={{ adresa: adresaDeInvitatie.adresa, fel: adresaDeInvitatie.fel }}
              />
            </div>
          ) : null}

          <div className="sm:col-span-2">
            <h3 className="text-muted-foreground text-nota mb-2 font-medium tracking-wide uppercase">
              Persoane în întreținere
            </h3>
            <SectiuneDependenti
              employeeId={angajat.id}
              dependenti={dependenti}
              poateEdita={poateEditaAngajat}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="titlu-contracte" className={CLASA_SECTIUNE}>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="titlu-contracte" className="text-sectiune font-medium">
            Contracte
          </h2>
          {/* Contractele pleacă spre REGES; coada lui e la un clic, doar pentru
              cine o poate deschide (modul activ + `reges:read = all`). */}
          {poateDeschide("/reges", contextPorti) ? (
            <Link
              href={`/reges?angajat=${angajat.id}`}
              className="text-nota underline-offset-2 hover:underline"
            >
              Mesajele REGES ale acestei fișe
            </Link>
          ) : null}
        </div>
        {angajat.contracts.length === 0 ? (
          <StareGoala mesaj="Fișa nu are încă niciun contract. Adăugați contractul individual de muncă înainte de transmiterea în REVISAL." />
        ) : (
          <div className="space-y-3">
            {contracteActive.length === 0 ? (
              <StareGoala mesaj="Niciun contract activ momentan." />
            ) : (
              contracteActive.map((contract) => (
                <div
                  key={contract.id}
                  className="border-primary/25 bg-primary/5 rounded-control border p-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">
                      {contract.este_act_aditional ? "Act adițional" : "Contract"} nr.{" "}
                      {contract.numar}
                    </span>
                    {/* Documentul generat pentru contract (`hr_issued_documents.contract_id`). */}
                    {documentContract.get(contract.id) === undefined ? null : (
                      <a
                        href={`/documente/${documentContract.get(contract.id) ?? ""}?format=pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-nota underline-offset-2 hover:underline"
                      >
                        Documentul (PDF)
                      </a>
                    )}
                    <span className="bg-success/12 text-success text-nota rounded-full px-2 py-0.5 font-medium">
                      {ETICHETE_CONTRACT[contract.status] ?? contract.status}
                    </span>
                    {contract.este_act_aditional ? (
                      <span className="bg-background text-nota rounded-full px-2 py-0.5">
                        Act adițional
                      </span>
                    ) : null}
                  </div>
                  <dl className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Camp
                      eticheta="Valabil"
                      valoare={`${formatDate(contract.valabil_de_la)} – ${contract.valabil_pana === null ? "nedeterminat" : formatDate(contract.valabil_pana)}`}
                    />
                    <Camp
                      eticheta="Normă"
                      valoare={textNormaContract(
                        Number(contract.norma_ore_zi),
                        Number(contract.norma_ore_saptamana),
                      )}
                    />
                    <Camp eticheta="Salariu de bază" valoare={formatLei(contract.salariu_baza)} />
                    <Camp
                      eticheta="Mod de lucru"
                      valoare={ETICHETE_MOD_LUCRU[contract.work_mode] ?? contract.work_mode}
                    />
                  </dl>
                  {/* Un act adițional nu se încetează separat: încetează odată cu
                      contractul lui. Butonul pe card ar fi încetat doar rândul
                      actului, iar salarizarea ar fi revenit tăcut la salariul vechi. */}
                  {poateEditaAngajat && !contract.este_act_aditional ? (
                    <div className="mt-3">
                      <FormularInceteazaContract contractId={contract.id} />
                    </div>
                  ) : null}
                </div>
              ))
            )}

            {contracteIstoric.length > 0 ? (
              <details className="group">
                <summary className="text-muted-foreground text-corp flex cursor-pointer list-none items-center gap-1.5 [&::-webkit-details-marker]:hidden">
                  <ChevronRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 transition-transform group-open:rotate-90"
                  />
                  Contracte încheiate și acte adiționale inactive ({contracteIstoric.length})
                </summary>
                <ul className="border-border mt-2 space-y-2 border-l-2 pl-4">
                  {contracteIstoric.map((contract) => (
                    <li key={contract.id} className="border-border rounded-control border p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">Contract nr. {contract.numar}</span>
                        {documentContract.get(contract.id) === undefined ? null : (
                          <a
                            href={`/documente/${documentContract.get(contract.id) ?? ""}?format=pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-nota underline-offset-2 hover:underline"
                          >
                            Documentul (PDF)
                          </a>
                        )}
                        {contract.este_act_aditional ? (
                          <span className="bg-surface text-nota rounded-full px-2 py-0.5">
                            Act adițional
                          </span>
                        ) : null}
                        <span className="text-muted-foreground text-nota ml-auto">
                          {ETICHETE_CONTRACT[contract.status] ?? contract.status}
                        </span>
                      </div>
                      <dl className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <Camp
                          eticheta="Valabil"
                          valoare={`${formatDate(contract.valabil_de_la)} – ${contract.valabil_pana === null ? "nedeterminat" : formatDate(contract.valabil_pana)}`}
                        />
                        <Camp
                          eticheta="Normă"
                          valoare={textNormaContract(
                            Number(contract.norma_ore_zi),
                            Number(contract.norma_ore_saptamana),
                          )}
                        />
                        <Camp
                          eticheta="Salariu de bază"
                          valoare={formatLei(contract.salariu_baza)}
                        />
                        <Camp
                          eticheta="Mod de lucru"
                          valoare={ETICHETE_MOD_LUCRU[contract.work_mode] ?? contract.work_mode}
                        />
                        {contract.incetat_la !== null ? (
                          <Camp eticheta="Încetat la" valoare={formatDate(contract.incetat_la)} />
                        ) : null}
                        {contract.motiv_incetare !== null ? (
                          <Camp eticheta="Motivul încetării" valoare={contract.motiv_incetare} />
                        ) : null}
                      </dl>
                      {/* Aici NU mai apare butonul de încetare: blocul conține,
                          prin construcție, numai contracte care nu mai sunt
                          active. Când conținea și active, oferea încetarea unui
                          contract dintr-o secțiune numită „istoric". */}
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>
        )}

        {/*
          Alegerea „e și angajat", chiar deasupra formularului care o face.
          Condiția e exact starea creată de 0083: administrator, fără contract.
          Un salariat obișnuit fără contract e altceva — o înrolare neterminată —
          și nu are `user_id`, deci nu ajunge aici.
        */}
        {contractPrincipal === null && angajat.status === "candidat" && angajat.user_id !== null ? (
          <div className="mt-4">
            <AlegereSuntAngajat
              esteFisaProprie={esteFisaProprie}
              poateCreaContract={can(permisiuni, "employees:create", "all")}
            />
          </div>
        ) : null}

        <div className="mt-4">
          {contractPrincipal === null ? (
            poateCreaContract ? (
              <FormularContractNou
                employeeId={angajat.id}
                zileConcediuImplicit={zileConcediuImplicit}
              />
            ) : null
          ) : poateEditaAngajat ? (
            <FormularModificaSalariu
              hrefSalarizare={poateDeschide("/salarizare", contextPorti) ? "/salarizare" : null}
              contractId={contractPrincipal.id}
              salariuActual={contractInVigoare?.salariuBaza ?? contractPrincipal.salariu_baza}
              azi={azi}
              primaZiLunaUrmatoare={primaZiLunaUrmatoare}
            />
          ) : null}
        </div>
      </section>

      {/* Țintele KPI proprii: acțiunile existau fără niciun ecran. Poarta e a
          acțiunii (modulul `kpi` + `evaluations:update ≥ team`). */}
      {module.has("kpi") && can(permisiuni, "evaluations:update", "team") ? (
        <TinteKpi
          organizationId={tenant.organizationId}
          employeeId={angajat.id}
          hrefSeturi={
            poateDeschide("/evaluari/kpi/seturi", contextPorti) ? "/evaluari/kpi/seturi" : null
          }
          className={CLASA_SECTIUNE}
        />
      ) : null}

      {/* Fluturașii, popririle și istoricul lui — prin poarta lui `/salarizare`
          (modul pornit + `payroll:read = all`); fiecare link secundar prin a lui. */}
      {poateDeschide("/salarizare", contextPorti) ? (
        <SectiuneSalarizare
          organizationId={tenant.organizationId}
          employeeId={angajat.id}
          hrefIstoricVenituri={
            poateDeschide("/salarizare/istoric-venituri", contextPorti)
              ? `/salarizare/istoric-venituri?angajat=${angajat.id}`
              : null
          }
          hrefPopriri={
            poateDeschide("/salarizare/popriri", contextPorti)
              ? `/salarizare/popriri?angajat=${angajat.id}`
              : null
          }
          hrefComponente={
            poateDeschide("/salarizare/componente", contextPorti) ? "/salarizare/componente" : null
          }
          className={CLASA_SECTIUNE}
        />
      ) : null}

      {/* ── ÎNCEPUT BLOC: avantajul în natură din mașina de serviciu (flota F10, 0205) ──
          SUGESTIE pentru cine face statul de plată (`payroll:read = all`, aceeași
          poartă ca secțiunea de mai sus): nu scrie nimic, componenta „Beneficiu în
          natură” se adaugă de mână. Cu flota oprită nu se montează. */}
      {module.has("fleet") && poateDeschide("/salarizare", contextPorti) ? (
        <SugestieAvantajAuto
          organizationId={tenant.organizationId}
          employeeId={angajat.id}
          azi={azi}
          className={CLASA_SECTIUNE}
        />
      ) : null}
      {/* ── SFÂRȘIT BLOC: avantajul în natură ── */}

      <SectiuneConcedii
        organizationId={tenant.organizationId}
        employeeId={angajat.id}
        hiredOn={angajat.hired_on}
        terminatedOn={angajat.terminated_on}
        contractDeBaza={contractDeBazaPentruConcediu}
        dataNasterii={angajat.data_nasterii}
        conditiiMunca={angajat.conditii_munca}
        gradHandicap={angajat.grad_handicap}
        departmentId={angajat.department?.id ?? null}
        codCor={angajat.cod_cor}
        poateVedeaRegulile={poateVedeaRegulileConcediu}
        poateEditaRegulile={module.has("leave") && can(permisiuni, "leave:update", "all")}
        hrefCereri={
          esteFisaProprie
            ? poateDeschide("/concedii", contextPorti)
              ? "/concedii"
              : null
            : poateDeschide("/concedii/echipa", contextPorti)
              ? `/concedii/echipa?employee_id=${angajat.id}`
              : null
        }
        // Soldul e pe secțiuni per angajat doar peste scope „own"; pentru fișa
        // proprie pagina arată un singur tabel, fără ancoră.
        hrefSold={
          !poateDeschide("/concedii/sold", contextPorti)
            ? null
            : esteFisaProprie || !can(permisiuni, "leave:read", "team")
              ? "/concedii/sold"
              : `/concedii/sold#angajat-${angajat.id}`
        }
      />

      {/* ── ÎNCEPUT BLOC: permisul de conducere (flota F9, 0204) ──
          HR și administratorul îl scriu, managerul îl citește pe al echipei
          (`driver_licenses`, cheie proprie: HR primește permisele, nu parcul).
          Doar cu modulul de flotă pornit — acolo trăiesc foile care îl citesc. */}
      {module.has("fleet") && can(permisiuni, "driver_licenses:read", "own") ? (
        <PermisSofer
          organizationId={tenant.organizationId}
          employeeId={angajat.id}
          numeAngajat={angajat.full_name ?? angajat.marca}
          azi={azi}
          poateCrea={can(permisiuni, "driver_licenses:create", "own")}
          poateModifica={can(permisiuni, "driver_licenses:update", "own")}
          className={CLASA_SECTIUNE}
        />
      ) : null}
      {/* ── SFÂRȘIT BLOC: permisul de conducere ── */}

      {/*
        Permisul de muncă (angajati-P9): se scria la înrolare în `work_permits`
        și nu se afișa NICĂIERI — nici numărul, nici expirarea. Doar la scope
        `all`, ca restul datelor de identitate.
      */}
      {permiseMunca.length === 0 ? null : (
        <section aria-labelledby="titlu-permis-munca" className={CLASA_SECTIUNE}>
          <h2 id="titlu-permis-munca" className="text-sectiune mb-4 font-medium">
            Permis de muncă
          </h2>
          <ul className="space-y-2">
            {permiseMunca.map((permis) => {
              const expirat = permis.valabil_pana < azi;
              return (
                <li
                  key={permis.id}
                  className="border-border rounded-control flex flex-wrap items-baseline gap-x-3 gap-y-1 border p-3"
                >
                  <span className="font-medium">
                    {permis.tip_permis} nr. {permis.numar}
                  </span>
                  <span className="text-muted-foreground text-nota">
                    {permis.emis_de === null ? "" : `emis de ${permis.emis_de} · `}
                    {formatDate(permis.valabil_de_la)} – {formatDate(permis.valabil_pana)}
                  </span>
                  <Badge ton={expirat ? "pericol" : "succes"}>
                    {expirat ? "Expirat" : "Valabil"}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {scope === "all" && arePayroll ? (
        <section aria-labelledby="titlu-scutiri" className={CLASA_SECTIUNE}>
          <h2 id="titlu-scutiri" className="text-sectiune mb-4 font-medium">
            Scutiri fiscale
          </h2>
          {scutiriFiscale.length === 0 ? (
            <StareGoala mesaj="Angajatul nu are nicio scutire fiscală înregistrată." />
          ) : (
            <ul className="space-y-3">
              {scutiriFiscale.map((scutire) => (
                <li key={scutire.id} className="border-border rounded-control border p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">
                      {ETICHETE_SCUTIRE[scutire.exemption_type as keyof typeof ETICHETE_SCUTIRE] ??
                        scutire.exemption_type}
                    </span>
                    {scutire.procent_scutire === null ? (
                      <span className="bg-warning/12 text-nota rounded-full px-2 py-0.5 font-medium">
                        Fără procent — nu se aplică automat
                      </span>
                    ) : (
                      <span className="bg-success/12 text-success text-nota rounded-full px-2 py-0.5 font-medium">
                        {scutire.procent_scutire}%
                      </span>
                    )}
                  </div>
                  <dl className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Camp
                      eticheta="Valabil"
                      valoare={`${formatDate(scutire.valabil_de_la)} – ${scutire.valabil_pana === null ? "nedeterminat" : formatDate(scutire.valabil_pana)}`}
                    />
                    <Camp
                      eticheta="Plafon lunar"
                      valoare={
                        scutire.plafon_lunar === null ? null : formatLei(scutire.plafon_lunar)
                      }
                    />
                    <Camp eticheta="Temei legal" valoare={scutire.temei_legal} />
                  </dl>
                </li>
              ))}
            </ul>
          )}
          {poateAdaugaScutire ? (
            <div className="mt-4">
              <FormularScutireFiscala employeeId={angajat.id} />
            </div>
          ) : null}
        </section>
      ) : null}

      {scope === "all" && arePayroll ? (
        <section aria-labelledby="titlu-componente" className={CLASA_SECTIUNE}>
          <h2 id="titlu-componente" className="text-sectiune mb-4 font-medium">
            Sporuri și prime
          </h2>
          {componenteSalariale.length === 0 ? (
            <StareGoala mesaj="Angajatul nu are niciun spor sau primă asociat(ă)." />
          ) : (
            <ul className="space-y-3">
              {componenteSalariale.map((componenta) => {
                const activa =
                  componenta.valabil_pana === null ||
                  componenta.valabil_pana >= new Date().toISOString().slice(0, 10);
                const denumireComponenta =
                  componenta.component_type?.denumire ??
                  ETICHETE_TIP_COMPONENTA[componenta.kind] ??
                  componenta.kind;
                return (
                  <li key={componenta.id} className="border-border rounded-control border p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{denumireComponenta}</span>
                      <span className="bg-primary/10 text-primary text-nota rounded-full px-2 py-0.5 font-medium">
                        {componenta.procent !== null
                          ? `${String(componenta.procent)}%`
                          : formatLei(componenta.suma ?? 0)}
                      </span>
                      {!activa ? (
                        <span className="bg-background text-muted-foreground text-nota rounded-full px-2 py-0.5 font-medium">
                          Încheiată
                        </span>
                      ) : null}
                      {activa && poateAdaugaComponenta ? (
                        <span className="ml-auto">
                          <ButonIncheieComponenta
                            id={componenta.id}
                            employeeId={angajat.id}
                            denumire={denumireComponenta}
                          />
                        </span>
                      ) : null}
                    </div>
                    <dl className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <Camp
                        eticheta="Valabil"
                        valoare={`${formatDate(componenta.valabil_de_la)} – ${componenta.valabil_pana === null ? "nedeterminat" : formatDate(componenta.valabil_pana)}`}
                      />
                      <Camp eticheta="Observații" valoare={componenta.observatii} />
                    </dl>
                  </li>
                );
              })}
            </ul>
          )}
          {poateAdaugaComponenta ? (
            <div className="mt-4">
              <FormularComponentaSalariala
                employeeId={angajat.id}
                sabloane={sabloaneComponente}
                poateDeschideComponente={can(permisiuni, "payroll:read", "own")}
              />
            </div>
          ) : null}
        </section>
      ) : null}

      {areEvaluari ? (
        <section aria-labelledby="titlu-evaluari" className={CLASA_SECTIUNE}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="titlu-evaluari" className="text-sectiune font-medium">
              Evaluări
            </h2>
            <span className="text-nota flex flex-wrap items-center gap-3">
              {/* Secțiunea nu ducea nicăieri: nici la modul, nici la KPI-ul omului. */}
              {poateDeschide("/evaluari", contextPorti) ? (
                <Link href="/evaluari" className="underline-offset-2 hover:underline">
                  Modulul de evaluări
                </Link>
              ) : null}
              {poateDeschide("/evaluari/kpi", contextPorti) ? (
                <Link
                  href={`/evaluari/kpi?angajat=${angajat.id}`}
                  className="underline-offset-2 hover:underline"
                >
                  KPI lunar
                </Link>
              ) : null}
              {poateCreaEvaluareAici && sabloaneEvaluare.length > 0 ? (
                <ButonEvaluareNoua employeeId={angajat.id} sabloane={sabloaneEvaluare} />
              ) : null}
            </span>
          </div>

          {evaluari.length === 0 ? (
            <StareGoala mesaj="Angajatul nu are nicio evaluare înregistrată." />
          ) : (
            <ul className="space-y-3">
              {evaluari.map((evaluare) => {
                const criteriiDupaCod = new Map(evaluare.criterii.map((c) => [c.cod, c]));
                return (
                  <li
                    key={evaluare.id}
                    id={`evaluare-${evaluare.id}`}
                    className="border-border rounded-panou scroll-mt-20 border p-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{evaluare.sablon ?? "Șablon șters"}</span>
                      {evaluare.versiune_sablon === null ? null : (
                        <span className="text-muted-foreground text-nota tabular-nums">
                          v{evaluare.versiune_sablon}
                        </span>
                      )}
                      <span className="text-muted-foreground text-corp">
                        {formatDate(evaluare.data_evaluarii)}
                      </span>
                      <Badge ton={TONURI_STATUS_EVALUARE[evaluare.status]}>
                        {ETICHETE_STATUS_EVALUARE[evaluare.status]}
                      </Badge>
                    </div>

                    {evaluare.punctaj.procent === null ? null : (
                      <div className="mt-2 max-w-sm">
                        <Nivel
                          valoare={evaluare.punctaj.procent}
                          din={100}
                          marime="subtire"
                          ton={tonPunctaj(evaluare.punctaj.procent)}
                          eticheta={`Punctajul evaluării din ${formatDate(evaluare.data_evaluarii)}`}
                          text={
                            evaluare.punctaj.necompletate === 0
                              ? `${String(evaluare.punctaj.procent)} %`
                              : `${String(evaluare.punctaj.procent)} % pe ${String(evaluare.punctaj.completate)} din ${String(evaluare.criterii.length)} criterii`
                          }
                        />
                      </div>
                    )}

                    {/* Criteriile vin din INSTANTANEUL evaluării, nu din șablonul
                      de azi: denumirea și scala sunt cele de la momentul
                      notării. Un criteriu nenotat se scrie „—", nu „0". */}
                    <ul className="text-nota mt-2 flex flex-wrap gap-2">
                      {evaluare.raspunsuri.map((raspuns) => {
                        const criteriu = criteriiDupaCod.get(raspuns.criteriu_cod);
                        if (criteriu === undefined) return null;
                        return (
                          <li
                            key={raspuns.criteriu_cod}
                            className="bg-background border-border rounded-full border px-2.5 py-1"
                          >
                            {criteriu.denumire}
                            {": "}
                            {criteriu.tip === "text" ? (
                              <span className="text-muted-foreground">
                                {raspuns.raspuns_text ?? "—"}
                              </span>
                            ) : raspuns.scor === null ? (
                              <span className="text-muted-foreground">nenotat</span>
                            ) : criteriu.tip === "da_nu" ? (
                              <span className="tabular-nums">
                                {raspuns.scor === 1 ? "da" : "nu"}
                              </span>
                            ) : (
                              <span className="tabular-nums">
                                {raspuns.scor}/{criteriu.scala_max}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>

                    {evaluare.concluzie === null ? null : (
                      <p className="text-muted-foreground text-corp mt-2">{evaluare.concluzie}</p>
                    )}

                    {/* Ciorna se poate corecta; evaluarea finalizată e imuabilă
                      pentru scope-ul de echipă, prin politica din 0071. */}
                    {evaluare.status === "draft" && poateEditaEvaluare ? (
                      <div className="mt-3">
                        <ButonContinuaCiorna
                          employeeId={angajat.id}
                          sabloane={sabloaneEvaluare}
                          ciorna={{
                            id: evaluare.id,
                            data_evaluarii: evaluare.data_evaluarii,
                            concluzie: evaluare.concluzie,
                            criterii: evaluare.criterii,
                            raspunsuri: evaluare.raspunsuri,
                            sablon: evaluare.sablon,
                          }}
                        />
                      </div>
                    ) : null}
                    {evaluare.status === "finalizat" && poateRedeschideEvaluare ? (
                      <div className="mt-3">
                        <RedeschideEvaluare
                          id={evaluare.id}
                          eticheta={`Evaluarea din ${formatDate(evaluare.data_evaluarii)}`}
                        />
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}

          {poateCreaEvaluareAici && sabloaneEvaluare.length === 0 ? (
            <FormularEvaluareNoua
              employeeId={angajat.id}
              sabloane={sabloaneEvaluare}
              poateCreaSabloane={can(permisiuni, "evaluations:update", "all")}
            />
          ) : null}
        </section>
      ) : null}

      {/*
       * Secțiunea listează documentele, dar descărcarea, încărcarea și
       * retragerea trăiesc pe `/angajati/[id]/documente` — o pagină completă
       * către care, până acum, nu ducea NICIUN link din tot `src`. Se ajungea
       * la ea doar tastând adresa, deci documentele de pe fișă erau o listă
       * din care nu se putea deschide nimic.
       */}
      <section aria-labelledby="titlu-documente" className={CLASA_SECTIUNE}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="titlu-documente" className="text-sectiune font-medium">
            Documente
            {/* Numărătoarea le cuprinde pe amândouă. Cât timp arăta doar
                încărcările, un angajat cu cinci documente emise afișa „(0)". */}
            {documenteEmise.length + angajat.documents.length > 0 ? (
              <span className="text-muted-foreground ml-2 font-normal">
                ({documenteEmise.length + angajat.documents.length})
              </span>
            ) : null}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {poateRegenera && contractPrincipal !== null ? (
              <DialogRegenereazaDocumente employeeId={angajat.id} documente={documenteRegenerare} />
            ) : null}
            {poateRegenera ? (
              <DialogEmiteDocumente
                employeeId={angajat.id}
                optiuni={optiuniEmitere({
                  codModLucru: contractPrincipal?.work_mode ?? null,
                  areFisaPostului,
                  activePeCod: new Map(
                    documenteEmise.flatMap((d) =>
                      d.anulat_la === null && typeof d.hr_document_templates?.cod === "string"
                        ? [[d.hr_document_templates.cod, d.numar_afisat] as const]
                        : [],
                    ),
                  ),
                  documenteFirma,
                })}
              />
            ) : null}
            {poateEditaAngajat ? (
              <Link href="/angajati/sabloane-documente" className={buton({ varianta: "tertiar" })}>
                <FileCog aria-hidden="true" className="size-3.5" />
                Modifică șabloane
              </Link>
            ) : null}
            <Link
              href={`/angajati/${angajat.id}/documente`}
              className={buton({ varianta: "secundar" })}
            >
              <FolderOpen aria-hidden="true" className="size-3.5" />
              Deschide dosarul
            </Link>
          </div>
        </div>

        {documenteEmise.length === 0 ? null : (
          <div className="mb-5">
            <h3 className="text-muted-foreground text-nota mb-1 font-medium tracking-wide uppercase">
              Emise de aplicație
            </h3>
            <p className="text-muted-foreground text-nota mb-2">
              Generate din șabloane, cu număr propriu și amprentă. Se deschid ca PDF.
            </p>
            <ul className="divide-border text-corp divide-y">
              {documenteEmise.map((document) => (
                <li key={document.id} className="flex flex-wrap items-center gap-3 py-2.5">
                  <FileCheck aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
                  {/*
                   * Direct la PDF, într-o filă nouă. Ruta `/documente/[id]` e
                   * deja publică pentru cine poate vedea fișa (RLS:
                   * `hr_issued_select`), deci nu mai trece prin dosar.
                   */}
                  <Link
                    href={`/documente/${document.id}?format=pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1 font-medium underline-offset-2 hover:underline"
                  >
                    {document.titlu}
                  </Link>
                  {document.anulat_la === null ? null : <Badge ton="neutru">Anulat</Badge>}
                  <span className="text-muted-foreground shrink-0">
                    {document.numar_afisat} · {formatDate(document.emis_la)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {documenteEmise.length === 0 ? null : (
          <h3 className="text-muted-foreground text-nota mb-2 font-medium tracking-wide uppercase">
            Încărcate în dosar
          </h3>
        )}
        {angajat.documents.length === 0 ? (
          <StareGoala
            mesaj={
              documenteEmise.length === 0
                ? "Nu există documente pentru acest angajat. Dosarul se completează din „Deschide dosarul”."
                : "Niciun fișier încărcat în dosar. Se încarcă din „Deschide dosarul”."
            }
          />
        ) : (
          <ul className="divide-border text-corp divide-y">
            {angajat.documents.map((document) => (
              <li key={document.id} className="flex flex-wrap items-center gap-3 py-2.5">
                <FileText aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
                <Link
                  href={`/angajati/${angajat.id}/documente`}
                  className="min-w-0 flex-1 font-medium underline-offset-2 hover:underline"
                >
                  {document.titlu}
                </Link>
                {document.confidential ? <Badge ton="atentie">Confidențial</Badge> : null}
                <span className="text-muted-foreground shrink-0">
                  {document.data_document === null ? "—" : formatDate(document.data_document)}
                  {document.valabil_pana !== null
                    ? ` · expiră ${formatDate(document.valabil_pana)}`
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {rezumatSensibil !== null ? (
        <DateSensibile
          employeeId={angajat.id}
          cnpUltimele4={rezumatSensibil.cnp_last4}
          ibanUltimele4={rezumatSensibil.iban_last4}
          banca={rezumatSensibil.banca}
        />
      ) : null}

      {/*
        Sfârșitul fișei, la propriu — ULTIMA secțiune, sub datele sensibile.

        Poziția e argumentul. Cât timp „Șterge fișa” stătea în antet, cea mai
        ireversibilă operațiune a modulului era la un pixel de „Editează fișa”,
        adică exact lângă lucrul pe care omul îl face de zeci de ori pe zi.
        Aici ajungi doar derulând peste tot ce are omul în firmă — contracte,
        salariu, documente, concedii — ceea ce e fix contextul în care se ia
        decizia asta.

        Chenarul roșu e singurul din produs care marchează o SECȚIUNE, nu un
        buton. Butonul distructiv e conturat și se inversează la hover
        (`buton.tsx`), dar aici semnalul trebuie să existe și înainte ca ochiul
        să ajungă la buton.
      */}
      {contractDeConcediat === null && !poateStergeFisa ? null : (
        <section
          aria-labelledby="titlu-incetare-colaborare"
          className={cn(CLASA_SECTIUNE, "border-danger/40")}
        >
          <h2 id="titlu-incetare-colaborare" className="text-sectiune font-medium">
            Încetarea colaborării
          </h2>

          {contractDeConcediat === null ? (
            <p className="text-muted-foreground text-corp mt-1 max-w-prose text-pretty">
              {angajat.full_name} nu mai are niciun contract activ. Fișa rămâne în evidență cu tot
              istoricul — pontaj, concedii, documente — fiindcă adeverințele de vechime se emit din
              el și după plecare. Ștergerea o scoate din listă, din căutare, din organigramă și din
              pontaj.
              {poateDeschide("/onboarding/noua", contextPorti) ? (
                <>
                  {" "}
                  <Link
                    href={`/onboarding/noua?angajat=${angajat.id}`}
                    className="text-foreground underline-offset-2 hover:underline"
                  >
                    Pornește parcursul de ieșire
                  </Link>
                  , dacă nu există deja.
                </>
              ) : null}
            </p>
          ) : (
            <>
              <p className="text-muted-foreground text-corp mt-1 max-w-prose text-pretty">
                {angajat.full_name} este în efectiv, cu contractul nr. {contractDeConcediat.numar}{" "}
                de la {formatDate(contractDeConcediat.valabil_de_la)}. Concedierea îl încetează la
                data pe care o alegi, trimite evenimentul de încetare către REGES și trece fișa în
                arhivă.
              </p>
              {/*
                Nuanța nu e cosmetică: la cumul de funcții, `inceteazaContract`
                arhivează fișa doar după ce CADE ȘI ultimul contract de bază.
                Fără rândul ăsta, butonul ar promite o ieșire din efectiv care
                nu se întâmplă, iar omul ar crede că a rămas un bug.
              */}
              {contracteDeBazaActive.length > 1 ? (
                <p className="text-danger text-nota mt-2 max-w-prose">
                  Are {contracteDeBazaActive.length} contracte de bază active. Concedierea îl
                  încetează doar pe cel de mai sus; fișa iese din efectiv abia după ce se încheie și
                  celelalte.
                </p>
              ) : null}
            </>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {contractDeConcediat === null ? null : (
              <DialogConcediere
                reges={
                  !module.has("reges")
                    ? "fara_modul"
                    : regesTransmitePermis
                      ? "transmite"
                      : "doar_registru"
                }
                hrefReges={
                  poateDeschide("/reges", contextPorti) ? `/reges?angajat=${angajat.id}` : null
                }
                hrefIesire={
                  poateDeschide("/onboarding/noua", contextPorti)
                    ? `/onboarding/noua?angajat=${angajat.id}`
                    : null
                }
                contractId={contractDeConcediat.id}
                numarContract={contractDeConcediat.numar}
                nume={angajat.full_name}
                marca={angajat.marca}
                valabilDeLa={contractDeConcediat.valabil_de_la}
              />
            )}
            {poateStergeFisa && piediciStergere !== null ? (
              <ButonStergeAngajat
                id={angajat.id}
                nume={angajat.full_name}
                marca={angajat.marca}
                status={stareAfisata}
                piedici={piediciStergere}
              />
            ) : null}
          </div>
        </section>
      )}
      {/* Cine a schimbat obiectul ăsta: jurnalul de audit, filtrat pe rândul lui (doar cu audit:read). */}
      <IstoricModificari tenant={tenant} entityId={angajat.id} />
    </div>
  );
}
