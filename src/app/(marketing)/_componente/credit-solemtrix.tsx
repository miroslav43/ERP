import type { ContinutLanding } from "@/content/landing/tipuri";

import stiluri from "./credit-solemtrix.module.css";

/** Pagina studioului care a construit Administrativo. */
const ADRESA_SOLEMTRIX = "https://solemtrix.ro/";

/** Studiul de caz al proiectului, pe situl studioului. */
const ADRESA_STUDIU_DE_CAZ = "https://solemtrix.ro/work/administrativo";

const TEXT = {
  ro: { realizatDe: "Realizat de", studiuDeCaz: "Studiul de caz" },
  en: { realizatDe: "Built by", studiuDeCaz: "Case study" },
} as const satisfies Record<ContinutLanding["limba"], Record<string, string>>;

/**
 * Bara „Realizat de Solemtrix”: ultimul element al fiecărei pagini publice,
 * imediat SUB subsol, nu în el. Subsolul rămâne al sitului; bara e a studioului.
 *
 * Cerută de proprietar (Solemtrix e studioul lui, care a construit
 * Administrativo): o legătură vizibilă spre solemtrix.ro, plus una spre studiul
 * de caz. Amândouă sunt legături simple — fără `rel="nofollow"`, `ugc` sau
 * `sponsored`, fără `target="_blank"` — și pleacă în HTML-ul trimis de server:
 * Bing și crawlerele de AI deseori nu rulează JavaScript. De aceea e o
 * componentă de server, fără `"use client"`.
 *
 * Nu se tipărește (`data-tipar="ascunde"`), ca antetul și subsolul.
 */
export function CreditSolemtrix({ limba }: { limba: ContinutLanding["limba"] }) {
  const text = TEXT[limba];
  return (
    <div data-tipar="ascunde" data-credit="solemtrix" className={stiluri.credit}>
      <div className={stiluri.rand}>
        <a className={stiluri.marca} href={ADRESA_SOLEMTRIX}>
          <svg viewBox="0 0 100 100" width="16" height="16" aria-hidden="true" focusable="false">
            <path d="M0 0 H78 V22 H100 V30 H32 V46 H100 V100 H0 V70 H68 V54 H0 Z" fill="#EDEDEA" />
            <rect x="84" y="0" width="16" height="16" fill="#C9A54C" />
          </svg>
          {/* Un `<span>` în jurul textului, aici și la studiul de caz: direct în
              containerul flex, spațiul dintre cuvinte ar dispărea. */}
          <span>
            <span className={stiluri.de}>{text.realizatDe}</span>{" "}
            <span className={stiluri.nume}>Solemtrix</span>
          </span>
        </a>
        <a className={stiluri.caz} href={ADRESA_STUDIU_DE_CAZ}>
          <span>
            {text.studiuDeCaz} <span aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </div>
  );
}
