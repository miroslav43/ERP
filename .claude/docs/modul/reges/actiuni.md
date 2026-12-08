---
tip: modul
titlu: REGES — Server Actions
cai:
  - "src/app/(app)/reges/actions.ts"
  - "src/app/(app)/reges/actiuni-api.ts"
  - "src/app/(app)/reges/constante.ts"
  - "src/lib/reges/coada.ts"
  - "src/lib/reges/acord.ts"
  - "src/app/api/reges/reconciliere/route.ts"
tabele:
  [
    reges_evenimente,
    reges_mesaje,
    reges_apeluri,
    reges_credentiale,
    reges_propuneri,
    reges_nomenclatoare,
    salary_component_types,
    organizations,
  ]
permisiuni: [reges:create, reges:update, reges:transmit, reges:configure, reges:export]
feature: reges
capcane: [17]
scris_pe: 4f29bd67c3b0529a508a4a974be08571cc2d301d
scris_la: 2026-12-08
tags: [modul, hr]
---

# REGES — Server Actions

Secțiune extrasă din [[modul/reges]]: cele două fișiere de acțiuni, poarta fiecăreia și
ciclul prin care un mesaj pleacă la Inspecția Muncii.

## Server Actions

Sunt în **două** fișiere, toate la scope `all`:

- `src/app/(app)/reges/actions.ts` — ce nu atinge rețeaua: `marcheazaTransmis`
  (`reges:update`) și `exportaEvenimente` (`reges:export`).
- `src/app/(app)/reges/actiuni-api.ts` — ce vorbește cu Inspecția Muncii; antetul lui spune
  de ce ocolește RLS. `pregatesteTransmiterea`, `propunePlecarea` → `reges:create`;
  `transmiteMesajul`, `raspundePropunerii` → `reges:transmit`; `anuleazaMesajul`,
  `salveazaClasificarea` → `reges:update`; `salveazaCredentialele`, `testeazaConexiunea`,
  `comutaActivarea`, `sincronizeazaNomenclatoarele`, `creeazaSporAngajator` →
  `reges:configure`. `creeazaSporAngajator` înregistrează un spor **propriu firmei** în
  registrul angajatorului și scrie UUID-ul întors în
  `salary_component_types.reges_tip_spor_id` — act de configurare, nu transmitere de
  contract; n-are încă ecran.

**Poarta acțiunii trebuie să fie identică cu poarta paginii.** `marcheazaTransmis` a
declarat până la `0087` o cheie de citire, în timp ce pagina ținea butonul în spatele unei
chei de scriere — iar o Server Action se poate chema direct, fără ecran. Marcarea unui
eveniment drept transmis e o afirmație despre registrul oficial, deci acțiunea cere azi
exact ce gatează pagina. Regula se aplică peste tot, nu doar aici.

Revalidarea se **declară** pe fiecare acțiune; nu mai există nicio funcție exportată care
să cheme `revalidatePath` pentru alt apelant.

Reconcilierea cozii nu e o acțiune, ci ruta `src/app/api/reges/reconciliere/route.ts`.
Comanda care o cheamă nu se reproduce din memorie — sursa de adevăr e
`deploy/reges-reconciliere.service`, care trece secretul prin `-K -`, nu prin argv.

## Acordul platformei, înaintea oricărei scrieri în registrul oficial

Din `0234_reges_transmitere_aprobata.sql`, modulul pornit și cheile API puse nu mai sunt
de ajuns: transmiterea se deschide per firmă, din Super-Admin
(`organizations.reges_transmitere_permisa`, implicit închisă). Poarta e
`citesteAcordTransmitere` din `src/lib/reges/acord.ts`; lipsa acordului oprește acțiunea cu
`MESAJ_TRANSMITERE_NEAPROBATA`, care spune omului că registrul se ține în continuare în
aplicație. Coloana o schimbă doar o sesiune de serviciu sau de platformă —
`internal.guard_organizations` o readuce la valoarea veche pentru oricine altcineva, deci
`org_admin`-ul firmei nu și-o deschide singur.

Cer acordul: `transmiteMesajul`, `raspundePropunerii` și `creeazaSporAngajator`, care îl
trec mai departe lui `cheamaReges` ca argument `acord`; plus `pregatesteTransmiterea` și
`propunePlecarea`, care nu ating rețeaua, dar pun rânduri în coadă — un mesaj pus acum ar
pleca singur, din ciclul de reconciliere, în ziua în care transmiterea se deschide, vechi
și neverificat de nimeni. Nu-l cer acțiunile care nu scriu în registru: anularea,
clasificarea, credențialele, comutarea, plus `testeazaConexiunea` și
`sincronizeazaNomenclatoarele` — profilul și nomenclatoarele se **citesc**
(`esteDoarCitire`, care cade închis: un POST nou, neclasificat, e tratat ca scriere).

Citirea se face prima, înaintea stării locale și a jetonului: `cheamaReges` ar refuza
oricum cererea — `motiv: "neaprobat"`, fără să atingă rețeaua — dar abia după ce omul a
așteptat jetonul și rândul a fost deja mișcat. O eroare la citirea coloanei se aruncă: „nu
știu" nu are voie să devină nici „da", nici un „nu" tăcut care ascunde o pană a bazei.

`AcordTransmitere` e un tip marcat, nu un boolean, și singurul loc care îl poate fabrica e
`citesteAcordTransmitere`. Un drum nou de transmitere scris fără să ceară acordul nu trece
de compilare — nu doar de o revizuire atentă.

## Transmiterea își revendică mesajul înainte de a vorbi cu ITM

`transmiteMesajul` nu se mulțumește cu verificarea stării de la început: înainte de apelul
HTTP mută rândul `de_transmis` → `in_curs` cu un UPDATE **condiționat pe starea veche** și
cu `.select()` după el (capcana #17). Zero rânduri = altcineva a luat mesajul, iar acțiunea
se oprește cu „a plecat deja sau a fost anulat". Două apăsări simultane trec amândouă de
prima verificare; fără revendicare, fișa cu CNP pleca de două ori la Inspecția Muncii, iar
al doilea răspuns suprascria `response_id`-ul primului.

Din `in_curs` se iese pe toate drumurile, nu doar pe cel fericit:

- excepție neprevăzută din client → rândul se întoarce în `de_transmis`, ca să nu rămână
  blocat într-o stare pe care nimic nu o mai mișcă;
- refuz de validare (un 400 primește mereu același refuz) → `esuat`, fără reîncercare;
- orice alt refuz → înapoi în `de_transmis`, cu `incercari` mărit.

Marcarea finală (`asteapta_raspuns` + `response_id`) face și ea `.select()`, și tratarea
rezultatului gol e **inversul** celei obișnuite: mesajul A PLECAT. Raportat ca succes,
rândul rămânea fără `response_id`, reconcilierea nu-l mai putea lega, iar o a doua apăsare
retrimitea fișa — de aceea eroarea îi spune explicit operatorului să nu retrimită, ci să
reîncarce și să ceară verificarea răspunsurilor.
