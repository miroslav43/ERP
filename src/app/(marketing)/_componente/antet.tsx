import Link from "next/link";

import { RUTA_AUTENTIFICARE } from "@/config/routes";
import type { ContinutLanding } from "@/content/landing/tipuri";

import { Sigla } from "@/components/sigla";

/**
 * Antetul, pe toate paginile publice.
 *
 * Din 21 oct 2026: alb, cu un singur buton plin — „Creează cont”, în culoarea
 * accentului, aceeași ca pe toate celelalte butoane principale ale sitului.
 * „Autentificare” e o legătură simplă: cine are cont știe unde să caute, iar
 * două butoane pline unul lângă altul se luau la întrecere. Butonul principal
 * se vede și pe telefon — până acum acolo rămânea doar „Meniu”.
 *
 * Meniul de pe ecran mic e un `<details>` nativ: se deschide fără JavaScript, e
 * navigabil de la tastatură din construcție și nu cere nicio stare de client.
 */
export function Antet({ text, acasa }: { text: ContinutLanding; acasa: string }) {
  const navigare = text.antet.navigare;

  return (
    <header
      data-tipar="ascunde"
      className="border-mk-liniatura bg-mk-hartie/90 sticky top-0 z-40 border-b backdrop-blur-md"
    >
      <div className="max-w-mk mx-auto flex h-16 w-full items-center justify-between gap-4 px-[clamp(1rem,4vw,2.5rem)] lg:h-[4.5rem]">
        <Link
          href={acasa}
          className="flex min-h-11 items-center"
          aria-label={`Administrativo — ${text.limba === "ro" ? "pagina principală" : "home"}`}
        >
          {/*
            Sigla din `docs/comercial/sigla/`, aceeași ca pe materialele tipărite.
            `aria-label`-ul e pe legătură, deci sigla nu-l mai repetă.
          */}
          <Sigla clasa="text-mk-sigla h-[15px] w-auto sm:h-[18.5px]" />
        </Link>

        <nav
          aria-label={text.limba === "ro" ? "Navigare principală" : "Main navigation"}
          className="hidden items-center gap-1 lg:flex"
        >
          {navigare.map((legatura) => (
            <a
              key={legatura.href}
              href={legatura.href}
              className="text-mk-text-slab hover:bg-mk-suprafata hover:text-mk-text rounded-lg px-3 py-2 text-[0.9375rem] font-medium transition-colors"
            >
              {legatura.eticheta}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href={text.cealaltaLimba.href}
            className="text-mk-text-slab hover:text-mk-text hidden min-h-11 items-center px-2 text-[0.875rem] font-medium transition-colors sm:inline-flex"
          >
            {text.cealaltaLimba.eticheta}
          </Link>
          {/*
            `<a>`, nu `<Link>`: intrarea în aplicație trebuie să fie o navigare
            HARD. Cu una soft, documentul rămâne același, iar `gtag.js` încărcat
            pe pagina publică continuă să raporteze la Google rutele din
            interior — `/angajati/<uuid>`, `/salarizare/…`, `?q=<nume>`.
            Măsurat pe 21 sept 2026; vezi `OpresteAnaliticele`, plasa de sub.
          */}
          <a
            href={RUTA_AUTENTIFICARE}
            className="text-mk-text hover:bg-mk-suprafata hidden min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium transition-colors md:inline-flex"
          >
            {text.antet.autentificare}
          </a>
          <Link
            href={text.hero.ctaPrimar.href}
            data-umami-event="cta-antet"
            className="bg-mk-accent hover:bg-mk-accent-apasat inline-flex h-11 items-center rounded-lg px-4 text-[0.9375rem] font-semibold whitespace-nowrap text-white transition-colors"
          >
            {text.antet.demo}
          </Link>

          <details className="group relative lg:hidden">
            <summary className="hover:bg-mk-suprafata flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg [&::-webkit-details-marker]:hidden">
              <span className="sr-only">{text.antet.meniu}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                <path
                  className="group-open:hidden"
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  className="hidden group-open:block"
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <div className="border-mk-liniatura bg-mk-hartie mk-ridicat fixed inset-x-3 top-[4.25rem] z-50 rounded-2xl border p-3 sm:absolute sm:inset-x-auto sm:top-14 sm:right-0 sm:w-72">
              <nav aria-label={text.antet.meniu}>
                {/*
                  Fiecare legătură are cel puțin 44 px înălțime: spațiul dintre
                  rânduri nu se poate atinge (auditul din 23 sept 2026).
                */}
                <ul>
                  {navigare.map((legatura) => (
                    <li key={legatura.href}>
                      <a
                        href={legatura.href}
                        className="hover:bg-mk-suprafata flex min-h-11 items-center rounded-lg px-3 text-[1rem] font-medium"
                      >
                        {legatura.eticheta}
                      </a>
                    </li>
                  ))}
                  <li className="border-mk-liniatura mt-2 border-t pt-2">
                    <a
                      href={RUTA_AUTENTIFICARE}
                      className="hover:bg-mk-suprafata flex min-h-11 items-center rounded-lg px-3 text-[1rem] font-medium"
                    >
                      {text.antet.autentificare}
                    </a>
                  </li>
                  <li>
                    <Link
                      href={text.cealaltaLimba.href}
                      className="text-mk-text-slab hover:bg-mk-suprafata flex min-h-11 items-center rounded-lg px-3 text-[1rem]"
                    >
                      {text.limba === "ro" ? "English" : "Română"}
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
