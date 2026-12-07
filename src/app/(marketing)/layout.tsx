// src/app/(marketing)/layout.tsx
import type { Metadata, Viewport } from "next";
import { Fira_Mono, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";

import { ADRESA_SITE } from "@/content/landing/contact";
import { RO } from "@/content/landing/ro";

import { Analitice } from "./_componente/analitice";
import { DateStructurate } from "./_componente/date-structurate";
import { IMAGINE_DISTRIBUIRE, OG_COMUN } from "./_componente/metadate";

/**
 * Fonturile stratului de marketing.
 *
 * Se declară AICI, nu în layout-ul rădăcină: altfel cele douăzeci și trei de
 * ecrane ale aplicației ar preîncărca două familii pe care nu le folosesc.
 *
 * `latin-ext` e obligatoriu — fără el, browserul cade pe fontul de rezervă
 * exact pe ș și ț. Ambele familii au fost verificate empiric înainte de prima
 * linie de layout: U+0219 și U+021B au glife PROPRII, distincte de variantele
 * cu sedilă U+015F/U+0163, iar în Fira glifa se numește chiar `scommaaccent`.
 *
 * Titlurile sunt în Instrument Sans din 21 oct 2026 (înainte: Fira Sans
 * Condensed). Un grotesc lat, cu deschideri mari, care stă lângă Inter-ul
 * textului fără să se confunde cu el: Inter e pentru citit, Instrument pentru
 * titluri. Glifele ș/ț cu virgulă (U+0219/U+021B) au fost verificate în
 * randare înainte de livrare, la fel ca la Fira. Fira Mono rămâne DOAR pentru
 * cifrele tabelare din foaia de pontaj și din tabelul de prețuri.
 *
 * `preload` doar pe titlu: H1-ul e cel mai mare element de text al paginii,
 * deci elementul care decide LCP-ul.
 */
const instrument = Instrument_Sans({
  // O singură greutate: fiecare în plus înseamnă încă două fișiere preîncărcate
  // (latin + latin-ext), care concurează cu captura din erou pentru lățimea de
  // bandă a telefonului — măsurat pe 21 oct 2026, Slow 4G.
  weight: "600",
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
  display: "swap",
  preload: true,
});

const firaMono = Fira_Mono({
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-fira-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(ADRESA_SITE),
  title: { default: RO.meta.titlu, template: "%s · Administrativo" },
  description: RO.meta.descriere,
  applicationName: "Administrativo",
  // Rezerva, pentru o pagină care ar uita `metadatePagina` — testul din
  // `continut.test.ts` n-ar lăsa-o să ajungă pe main.
  openGraph: {
    ...OG_COMUN,
    locale: "ro_RO",
    alternateLocale: ["en_GB"],
    title: RO.meta.titlu,
    description: RO.meta.descriere,
    images: [IMAGINE_DISTRIBUIRE],
  },
  twitter: { card: "summary_large_image", images: [IMAGINE_DISTRIBUIRE.url] },
  /*
   * Dovada de proprietate pentru Search Console și Bing.
   *
   * Se citește din mediu la RANDARE, nu la build: nu e un `NEXT_PUBLIC_*`, deci
   * nu se coace în pachetul de client, iar schimbarea ei nu cere reconstrucție.
   * Absentă, câmpul lipsește complet din HTML — `undefined` nu emite nimic.
   *
   * E calea a doua, nu prima. Verificarea recomandată e pe DOMENIU, printr-un
   * TXT în DNS: acoperă dintr-o dată toate subdomeniile și amândouă protocoalele,
   * nu cere nicio livrare, și nu se pierde dacă cineva schimbă antetul paginii.
   * Eticheta din HTML rămâne pentru cazul în care DNS-ul nu e la îndemână.
   */
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : {},
  },
  // `max-image-preview: large`: fără el, Google nu arată imaginea mare în Discover și
  // în rezultatele cu imagine (auditul din 7 oct 2026).
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

/**
 * Rădăcina declară `themeColor: "#0F1E3D"`, navy-ul aplicației. Fără
 * suprascrierea de aici, prima imagine pe telefon ar fi o bară de browser navy
 * lipită de un antet alb.
 */
export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function LayoutMarketing({ children }: { children: ReactNode }) {
  return (
    <div className={`${instrument.variable} ${firaMono.variable} mk bg-mk-hartie text-mk-text`}>
      {/*
        Stă pe LAYOUT, nu pe pagina de start: identitatea firmei și a sitului sunt
        aceleași pe toate paginile publice, iar o pagină nouă le primește fără să
        și le declare. Nodurile specifice unei pagini (ofertă, articol) se adaugă
        în pagina lor, legate prin `@id` de nodurile de aici.
      */}
      <DateStructurate />
      {/*
        Măsurarea stă în grupul de MARKETING, nu în layoutul rădăcină: montată
        acolo, ar trimite la Google căile din interiorul aplicației — `/angajati`,
        `/salarizare`, `/concedii`. Într-un produs de HR, până și lista rutelor
        vizitate spune ceva despre oamenii unei firme.

        Stă ÎNAINTEA conținutului, deși bara de consimțământ se vede jos
        (`fixed`): ordinea din DOM e ordinea tastei Tab. După conținut, focusul
        trecea întâi prin butoanele de sub bară, ascunse de ea, pe telefon
        (auditul din 23 sept 2026).
      */}
      <Analitice />
      {children}
    </div>
  );
}
