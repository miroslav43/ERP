import type { ContinutLanding } from "@/content/landing/tipuri";

import {
  BandaCeFace,
  BandaDurere,
  BandaErou,
  BandaFlux,
  BandaIncredere,
  BandaPentruCine,
  BandaPret,
  BandaUnelte,
} from "./benzi/acasa";

/**
 * Pagina de start: opt benzi, refăcută pe 21 oct 2026.
 *
 * ── DE CE MAI PUȚIN ────────────────────────────────────────────────────────
 * Refacerea din 6 oct a făcut textul mai cinstit, dar a adăugat fără să taie:
 * douăsprezece benzi, 16.000 px pe birou, peste 3.000 de cuvinte. Patronul
 * vrea să afle trei lucruri — ce scap de pe cap, cât costă, cât de greu e să
 * încep — iar fiecare bandă de aici răspunde la unul, cu un titlu scurt și cel
 * mult două fraze. Ce a ieșit s-a mutat pe pagina lui (raportul, §8):
 * foaia pe `/comparatie/excel`, prețurile complete și pașii pe `/preturi`,
 * siguranța pe `/incredere`, catalogul pe `/module`, întrebările pe `/intrebari`.
 *
 * ── ORDINEA ────────────────────────────────────────────────────────────────
 *   1. eroul           rezultatul, butoanele, ce NU riști, produsul real
 *   2. durerea         „Luni dimineața”, în trei scene scurte
 *   3. cum se leagă    cerere → pontaj → salariu → REGES: diferența, arătată
 *   4. ce face         cinci rezultate, fiecare cu ecranul lui
 *   5. pentru cine     patron, birou, contabil, angajat
 *   6. unelte          motorul de trafic; calculatorul primul
 *   7. prețul          o cifră, ce include, nu pe angajat
 *   8. încredere       cine suntem, promisiuni, UE, întrebări, butonul final
 *
 * Componenta nu conține niciun text: tot ce se citește vine din `text`, adică
 * din `ro.ts` sau `en.ts`. De aceea aceeași funcție randează ambele limbi.
 */
export function PaginaLanding({ text }: { text: ContinutLanding }) {
  return (
    <>
      <BandaErou text={text} />
      <BandaDurere text={text} />
      <BandaFlux text={text} />
      <BandaCeFace text={text} />
      <BandaPentruCine text={text} />
      <BandaUnelte text={text} />
      <BandaPret text={text} />
      <BandaIncredere text={text} />
    </>
  );
}
