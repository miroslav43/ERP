# LinkedIn: pagina Administrativo, trimestrul 4 2026

Pagina: **https://www.linkedin.com/company/144846087/** (legată de sit prin
`sameAs`, din 23 sept 2026).

**Designul complet** — decizii, calendarul celor 28 de postări, sistemul vizual,
regulile de ajustare — e în
[`docs/superpowers/specs/2026-09-23-linkedin-t4-design.md`](../../superpowers/specs/2026-09-23-linkedin-t4-design.md).
Aici stă doar ce se folosește săptămânal.

## Unde sunt planșele și kit-ul

- **Pânza Claude Design** (sursa planșelor, 1080×1350):
  https://claude.ai/artifact/A8wvj3U1WaAqzgsPXYsDFZ
- **Kit-ul lotului curent** (text de copiat + fișierele de urcat; din 9 oct, lotul 2):
  https://claude.ai/artifact/XjG4YCBbDfufXX7fbDkibr
- **Pe Drive:** folderul „Administrativo — LinkedIn”, cu un Google Doc pe lot
  (textele, gata de copiat de pe telefon). Imaginile și PDF-urile NU sunt acolo:
  robotul `claude-seo@…` n-are acces la folder (partajarea a fost refuzată de
  barieră pe 9 oct), iar conectorul nu urcă fișiere mari. Fișierele stau în kit
  și în `unelte/pachet/` (un folder pe zi, cu pașii de programare).
- Uneltele stau în [`unelte/`](unelte/), iar ieșirile lor sunt ignorate de git:

  ```bash
  cd docs/comercial/linkedin/unelte
  python3 genereaza.py      # planșele: canvas/project/*.dc.html + export/*.html
  node randeaza.cjs         # export/*.html → png/
  node pdf.cjs              # caruselele în PDF + imaginile, în livrare/
  python3 kit_genereaza.py  # pagina-kit din lot-NN.md, în kit/
  python3 pachet_genereaza.py  # un folder pe zi, cu pașii din LinkedIn, + arhiva
  ```

  Pentru un lot nou se schimbă planșele din `genereaza.py`, lista din `pdf.cjs`
  și sursa din `kit_genereaza.py`; pânza și kit-ul se republică pe aceleași
  adrese.

- Fișierele exportate NU intră în git. Se regenerează din planșe: HTML-ul
  fiecărei planșe e randat local cu Playwright (`headless_shell` din
  `~/.cache/ms-playwright`) în PNG, iar caruselele sunt legate într-un PDF de
  1080×1350 pe pagină.

## Automatizarea

Ce se poate automatiza, cu surse și cele trei variante (manual, unealtă terță,
API propriu): [`automatizare.md`](automatizare.md).

## Pe scurt

- **Vocea:** pagina, la plural. Profilul lui Miro redistribuie cel mult o dată
  pe săptămână.
- **Ritmul:** marți carusel-ghid, joi imagine; 8:30. Zilnic, 3–5 comentarii utile
  ale paginii la contabili și oameni de HR.
- **Îndemnul:** în seria de reach (lotul 2), pilotul apare o singură dată,
  într-un P.S. din primul comentariu (#16). În rest, pilotul pentru contabili — 10 cabinete, înscrieri până pe
  31 ian 2027 (prelungite pe 7 dec 2026, de la 15 nov), gratuit pentru firme până pe 31 mar 2027, apoi 20% timp de 6 luni.
  Sursa unică a cifrelor: `PILOT` din `src/content/landing/pentru-contabili.ts`.
- **Ce măsurăm:** în seria de reach, afișările, salvările, redistribuirile și
  urmăritorii noi; altfel, înscrierile la pilot, apoi mesajele și cererile de
  demo. Nu like-urile.

## Loturile

| Lot             | Postări               | Rulează     | Livrat până pe | Stare |
| --------------- | --------------------- | ----------- | -------------- | ----- |
| [L1](lot-01.md) | #1–4                  | 2 – 8 oct   | Vi 25 sep      | scris |
| [L2](lot-02.md) | #5–19, rezerve #20–22 | 12 – 30 oct | Vi 9 oct       | scris |
| [L3](lot-03.md) | #23–27                | 2 – 6 nov   | Vi 30 oct      | scris |

Lotul 2 a devenit pe 8 oct o **serie de reach** de 15 postări zilnice (plus 3
rezerve), care absoarbe ciorna veche a lotului 2 (REGES API, foaia de pontaj,
control ITM). Calendarul din spec (#9–#28, marți și joi) nu mai e programul.

L3, scris pe 22 oct, e **lotul uneltelor noi**: cinci postări zilnice, câte una
pe unealtă, cu linkul direct spre ea. Concediile pe 2027 intră prin programarea
concediilor (#23). Închiderea de an și primul caz din pilot rămân pentru L4, care
se scrie după rezultatele seriei. Planșele și kit-ul lui L3 sunt generate local
(`L3-*` în `unelte/`), dar nu sunt încă republicate pe pânză și în kit.

## Cine face ce

| Cine   | Ce                                                                                                                                                                                 |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude | la fiecare lot: citește tabelul de jos, scrie 4 postări, verifică fiecare cifră în `src/content/legal/`, face planșele în Claude Design, publică kit-ul, comite și împinge textele |
| Miro   | luni: citește și programează (20 min) · zilnic: comentarii (10 min) · la postare: link în primul comentariu, răspunsuri în primele 2 ore · vineri: completează tabelul (5 min)     |

## Reguli de scris

- Nicio cifră legală care nu e deja pe sit, cu articolul lângă ea.
- Nimic care sugerează experiență pe care n-o avem („amenzile pe care le vedem”).
- Nu se copiază textul de pe sit. 150–250 de cuvinte, un caz concret, o întrebare.
- Primele două rânduri opresc derularea — atât se vede înainte de „…mai mult”.
- Max 3 hashtag-uri. Linkul în primul comentariu, cu UTM:
  `?utm_source=linkedin&utm_medium=social&utm_campaign=t4-NN-<subiect>`.
- Subiectele marcate ⚠ în `NOTES.md` nu se explică public până nu sunt
  confirmate (azi: plafonul lunar al diurnei).

## Rezultate

Se completează vinerea, pentru postările vechi de 7 zile. Postările se compară
între ele, nu cu medii din industrie.

| #   | Data | Afișări | Reacții | Coment. | Redistr. | Salvări | Clicuri | Vizite UTM | Mesaje | Pilot |
| --- | ---- | ------- | ------- | ------- | -------- | ------- | ------- | ---------- | ------ | ----- |
| 1   |      |         |         |         |          |         |         |            |        |       |

**Urmăritori pe pagină**, săptămânal:

| Data | Urmăritori |
| ---- | ---------- |
|      |            |
