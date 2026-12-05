---
tip: modul
titlu: Puncte de lucru
aliases: [puncte-lucru, sedii, locatii]
cai:
  - "src/app/(app)/puncte-lucru/**"
  - "src/schemas/punct-lucru.ts"
  - "supabase/migrations/0030_onboarding_companie.sql"
  - "supabase/migrations/0096_pontaj_rapid.sql"
tabele: [puncte_lucru, attendance_entries]
permisiuni:
  [
    departments:read,
    departments:create,
    departments:update,
    maintenance:read,
    employees:read,
    audit:read,
  ]
capcane: [17]
citeste_daca:
  - "poartă de citire scrisă doar pe „none” → secțiunea „Rute”"
  - "legătură sau cifră care nu apare pe fișa unui punct → secțiunea „Rute”"
  - "cod poștal respins la salvare, sau rând vechi care nu se mai poate salva → „Server Actions”"
scris_pe: 1e2451aa65c2f50552d5e6084f678079e1681dbc
scris_la: 2026-12-05
tags: [modul]
---

# Puncte de lucru

Sediile și locațiile firmei, plus **codul de pontaj** afișat la fiecare — hârtia pe care
angajatul o scanează ca să-și marcheze prezența.

**Nu are resursă proprie de permisiune.** Totul trece prin `departments:*`: e structura
firmei, doar pe altă axă decât [[modul/departamente]]. Cine poate schimba departamentele
poate schimba și punctele de lucru; nu există rând `puncte_lucru` în `role_permissions`, iar
o cheie inventată ar întoarce `none` — refuz tăcut.

## Paginile modulului

Pagina asta ține rutele, poarta lor, acțiunile și ce refuză baza. Codul de pontaj s-a
spart pe subpagină (`.claude/docs/meta/conventii.md`).

| Pagină                        | Ce ține                                                                  |
| ----------------------------- | ------------------------------------------------------------------------ |
| [[modul/puncte-lucru/cod-qr]] | `rotesteCodPontaj`, eticheta butonului, afișul tipăribil, codul în audit |

## Rute

| Rută                      | Poartă                                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `/puncte-lucru`           | `requireFeature(..., "nucleu")` + `departments:read`; scrierea cere `departments:create` / `departments:update` la `all` |
| `/puncte-lucru/[id]`      | fișa punctului — aceeași poartă ca lista: `departments:read` nenul, nu `all`                                             |
| `/puncte-lucru/[id]/afis` | afișul tipăribil, cu codul — cere `departments:update` la `all`, nu `:read`                                              |

Poarta de citire a listei se scrie cu `scopeFor`, respinsă pe `null` **și** pe `"none"`:
`getPermissionMap` scoate scope-ul `none` din hartă după rezolvare (`permissions.ts:127`),
iar `scopeFor` întoarce `null` pentru o cheie absentă (`permissions.ts:142-144`) — o
comparație scrisă doar pe `=== "none"` nu se închide niciodată. Ăsta a fost un defect
real aici: `manager` n-are niciun rând `departments:*` în seed, trecea de poartă și primea
un ecran gol în loc de `AccesRestrictionat`. Aceeași formă completă e în
[[modul/departamente]].

Afișul cere `departments:update`, nu `:read`, fiindcă poartă codul în clar, iar cine îl
vede poate ponta de oriunde — e un secret operațional, nu o listă.

Fișa `/puncte-lucru/[id]` nu adaugă poartă proprie: aceeași `departments:read` ca lista,
la fel înregistrată în `src/config/porti-ruta.ts`. Rândul vine prin politica de SELECT,
deci pentru cine nu-l vede punctul **nu există**: `maybeSingle()` + `notFound()`, adică
404, nu „interzis". Segmentul trece prin `idDinRuta` (`src/lib/rute/parametri.ts`) — și pe
fișă, și pe `/puncte-lucru/[id]/afis` —, deci un `[id]` care nu e UUID dă tot 404, înainte
de orice interogare, nu un 22P02 ieșit la suprafață ca eroare de server.
Restul ecranului se ramifică pe permisiuni, nu pe poartă: acțiunile și rândul „Cod de
pontare" — care spune doar `generat`, niciodată codul — cer `departments:update` la
`all`; legătura spre echipamente cere feature-ul `maintenance` plus `maintenance:read` la
`team`, cea spre angajați `employees:read = all`, cea spre codurile QR feature-ul
`attendance` plus `departments:update`. Cifrele se numără cu `count` exact, pe același
predicat ca lista-țintă, și DOAR unde linkul se afișează. „Istoricul modificărilor" își
citește singur poarta — `audit:read` la `all` — și nu randează nimic sub ea; filtrul e
`entity_id`, iar toate acțiunile modulului scriu acolo id-ul punctului.

Preambulul celor trei pagini pornește `requireFeature` și `getPermissionMap` prin
`Promise.all` — citiri independente, pe tabele diferite (pe listă și pe fișă, în același
val pleacă și `getEnabledFeatures`). În `/puncte-lucru`, selectul de
puncte pleacă în același val (înlănțuit doar de `createServerSupabase()`), iar `error` se
verifică după poartă, ca înainte: `Promise.all` schimbă doar ordinea în timp a cererilor,
nu ordinea deciziilor — respingerea lui `requireFeature` se propagă la fel ca înlănțuită.

## Server Actions

`src/app/(app)/puncte-lucru/actions.ts` — toate pe `minScope: "all"`, deci un scope `team`
e refuzat cu `INTERZIS` înainte de orice interogare. Contractul lor (poartă, payload,
filtre, coduri de eroare) e fixat de `src/app/(app)/puncte-lucru/actions.test.ts`, pe
clientul Supabase fals — care prinde un filtru de organizație lipsă, nu o politică greșită.
`ActiuniPunctLucru` e același component pe listă și pe fișă, cu același `areCodPontaj` în
loc de cod: o schimbare în el atinge ambele ecrane.

| Funcție                                                                     | Permisiune           |
| --------------------------------------------------------------------------- | -------------------- |
| `creeazaPunctLucru`                                                         | `departments:create` |
| `actualizeazaPunctLucru`, `dezactiveazaPunctLucru`, `reactiveazaPunctLucru` | `departments:update` |
| `rotesteCodPontaj`                                                          | `departments:update` |

**Codul poștal e șase cifre, verificate doar în Zod.** `creeazaPunctLucruSchema` (și, prin
`.extend()`, cea de actualizare) îl ia din `codPostalOptional` (`src/schemas/comun.ts`),
nu din `textOptional`-ul local: un punct de lucru e sigur în România, reședința unui
angajat nu — de aceea regula stă în schema comună. Gol rămâne permis (`null`), dar un
„12ab" iese `VALIDARE` pe câmpul `cod_postal`, înainte de orice interogare —
`actions.test.ts` cere zero apeluri pe `puncte_lucru`. În formulare, `inputMode="numeric"`

- `maxLength={6}` sunt doar ajutor de tastare; formularul de editare preumple valoarea din
  rând, deci un cod mai vechi, scris când câmpul era text liber, blochează salvarea până e
  corectat.

## Ce refuză baza tăcut

- **Denumirea e unică pe firmă, case-insensitive**, prin index unic parțial pe
  `lower(denumire)` cu `where deleted_at is null`. Un al doilea „Depozit" scris cu altă
  literă mare e respins cu 23505; un punct de lucru șters logic **nu** blochează refolosirea
  numelui.
- **Indexul e parțial**, deci un `.upsert()` pe el cade cu 42P10 — PostgREST nu emite
  predicatul în `ON CONFLICT`. Se face citire-apoi-INSERT-sau-UPDATE.
- **Zero rânduri la UPDATE nu înseamnă niciodată „era deja așa".** `activ` nu apare în
  `USING`-ul politicii, deci a doua apăsare atinge din nou același rând: golul e rând
  șters logic sau lipsa lui `departments:update = all`. Codurile diferă și sunt fixate în
  `actions.test.ts`: `actualizeazaPunctLucru` (singura care filtrează `deleted_at is null`)
  dă `NEGASIT`, iar `dezactiveazaPunctLucru`, `reactiveazaPunctLucru` și `rotesteCodPontaj`
  dau `CONFLICT`, cu mesaj care cere reîncărcarea paginii. — capcana #17
- **Pe `cod_postal`, baza nu refuză nimic.** Coloana e `text` fără constrângere
  (`supabase/migrations/0030_onboarding_companie.sql:296`), deci singura poartă e schema
  Zod. Orice scriere care o ocolește — seed, backfill, SQL direct — intră cu orice șir, și
  rândul rămâne așa până îl atinge cineva din formular.
- **Codul bazei nu se înghite.** Fiecare scriere trece eroarea prin `mapPostgrestError`,
  deci 23505 iese `CONFLICT` și 42501 iese `INTERZIS`, nu `EROARE_INTERNA` — regresia e
  prinsă de `actions.test.ts`.

## Ce se mișcă împreună

Codul și legătura cu pontajul vin din `0096_pontaj_rapid.sql`, nu din `0030`: acolo s-a
adăugat coloana `cod_pontaj` (token opac, între 16 și 64 de caractere) și
`attendance_entries.punct_lucru_id`, care reține UNDE s-a pontat. Setările operaționale ale
pontării — modul, verificarea, ora de start — sunt la [[modul/pontaj/setari]], nu aici.

Punctul are două adrese, cu rosturi diferite. `/puncte-lucru/[id]` e fișa lui: o deschide
numele din listă și, când codul lipsește, callout-ul afișului. Forma
`/puncte-lucru?punct=<id>#punct-<id>` (evidențiere pe server + ancoră) rămâne „punctul ÎN
listă" — o folosesc firimitura fișei, întoarcerile din afiș, fișa angajatului (punctul
contractului principal, prin RLS: fără `departments:read` rândul spune „Setat"), fișa
echipamentului, lista de coduri QR și sediul scanat din celula de pontaj
(`SediuPontaj.href`, pus de pagină doar pentru cine poate deschide `/puncte-lucru`; în
celulă e `target="_blank"`, fiindcă celula e un dialog modal).

## Când NU e suficientă pagina asta

- Ce se întâmplă cu codul după scanare: [[modul/pontaj]].
- Cealaltă axă a structurii: [[modul/departamente]].
- De ce fiecare entitate capătă fișă proprie și cum se leagă firimiturile: [[strat/navigare]].
