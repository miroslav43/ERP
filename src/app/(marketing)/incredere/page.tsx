// src/app/(marketing)/incredere/page.tsx
import type { Metadata } from "next";

import { RO } from "@/content/landing/ro";

import { AntetSecundar } from "../_componente/antet-secundar";
import { BandaSiguranta } from "../_componente/benzi/comercial";
import { BandaConformitate, BandaIzolare } from "../_componente/benzi/incredere";
import { Cadru } from "../_componente/cadru";
import { metadatePagina } from "../_componente/metadate";

/**
 * Pagina de încredere: unde stă bariera dintre firme și ce reguli românești sunt
 * în produs.
 *
 * E întrebarea de la a treia vizită, nu de la prima — de aceea nu mai ocupă două
 * benzi pe pagina de start. Dar e și singura pagină care poate fi trimisă ca
 * răspuns când cineva întreabă „unde stau datele noastre?”, iar un link nu se
 * poate trimite către o ancoră dintr-o pagină de patru mii de cuvinte.
 */
export const metadata: Metadata = metadatePagina({
  titlu: "Securitatea datelor de personal între firme",
  descriere:
    "Cum ține Administrativo datele fiecărei firme separate, ca nimeni din altă firmă să nu le vadă, nici din greșeală. Plus cât se păstrează fiecare fel de dată.",
  cale: "/incredere",
});

export default function PaginaIncredere() {
  return (
    <Cadru text={RO}>
      <AntetSecundar
        text={RO.pagini.incredere}
        firimituri={[
          { eticheta: "Acasă", href: "/" },
          { eticheta: "Securitatea datelor", href: "/incredere" },
        ]}
      />
      {/* Varianta pe scurt, pentru patron, mutată de pe pagina de start pe
          21 oct 2026; dedesubt, varianta tehnică. */}
      <BandaSiguranta text={RO} />
      <BandaIzolare text={RO} />
      <BandaConformitate text={RO} />
    </Cadru>
  );
}
