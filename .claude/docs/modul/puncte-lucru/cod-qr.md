---
tip: modul
titlu: Puncte de lucru — codul QR și afișul de pontare
aliases: [puncte-lucru-cod-qr, afis-pontare, rotestecodpontaj]
cai:
  - "src/app/(app)/puncte-lucru/[id]/afis/**"
  - "src/app/(app)/puncte-lucru/actiuni-punct-lucru.tsx"
  - "src/app/(app)/puncte-lucru/actions.ts"
  - "supabase/migrations/0096_pontaj_rapid.sql"
tabele: [puncte_lucru]
permisiuni: [departments:update, audit:read]
capcane: [17]
citeste_daca:
  - "cod de pontaj care nu mai merge după tipărire, sau eticheta butonului → secțiunea „Rotește” în cod"
scris_pe: 1e2451aa65c2f50552d5e6084f678079e1681dbc
scris_la: 2026-12-05
tags: [modul]
---

# Puncte de lucru — codul QR și afișul de pontare

Secțiune extrasă din [[modul/puncte-lucru]]: corpul paginii-mamă trecuse de țintă, iar
codul de pontaj — cum se rotește, cum se numește pe buton, ce se întâmplă cu afișele deja
lipite — se citește singur, fără restul structurii firmei.

## „Rotește" în cod, „cod QR nou" pe buton

`rotesteCodPontaj` scrie un secret nou de 24 de octeți (`base64url`, 32 de caractere).
**Codul vechi se anulează**, deci toate afișele deja lipite la punctul de lucru devin
inutile în clipa apăsării. Cine apasă trebuie să știe asta înainte, nu după.

**Vocabularul e însă rupt în două, intenționat.** Acțiunea rămâne `rotesteCodPontaj` —
„rotirea unui secret" e limbaj de inginer. Butonul din `actiuni-punct-lucru.tsx` **nu**
mai spune asta: afișează `Generează un cod QR nou` când codul există deja și
`Generează codul QR` când nu, fiindcă „rotește" nu era un avertisment pentru omul de la
personal, era un cuvânt fără înțeles. Propoziția întreagă („afișele tipărite nu vor mai
funcționa") călătorește în atributul `title`, pus **doar** când `areCodPontaj`. Nu
redenumi butonul înapoi; motivul e scris lângă el. Nu există dialog de confirmare —
`title` e singura frână, iar un dialog rămâne pasul următor firesc.

„Cod QR", nu „cod de pontare", fiindcă afișul randează chiar un QR: SVG din pachetul
`qrcode`, cu corecție `H`, peste un URL absolut construit din `NEXT_PUBLIC_APP_URL` —
care se coace la **build**, deci un afiș tipărit după o mutare de domeniu fără rebuild
trimite oamenii la vechea adresă.

Două decizii în jurul lui:

- **Codul NU intră în audit.** `allow: []` — jurnalul de audit e citibil de oricine are
  `audit:read`, iar codul e un secret. Faptul că a fost rotit e tot ce se consemnează;
  `actions.test.ts` verifică asta serializând tot auditul și căutând codul în el.
- **`.select()` după `.update()`.** Politica de UPDATE cere `departments:update = all` în
  `USING`, iar un refuz atinge zero rânduri **fără eroare**. Fără verificare, ecranul ar
  afișa un cod nou care nu s-a scris nicăieri — iar afișul tipărit după el n-ar funcționa
  la nimeni. — capcana #17
