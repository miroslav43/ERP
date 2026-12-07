// src/app/(app)/reges/anunt-transmitere.tsx
import { Callout } from "@/components/ui/callout";

/**
 * Anunțul „transmiterea nu e activată" (0234), același pe toate ecranele REGES.
 *
 * Un singur text, ca omul să citească aceeași explicație oriunde ar intra:
 * registru, cheile API, propuneri. Spune trei lucruri, în ordinea în care îl
 * interesează: nimic nu pleacă la ITM de aici, declarațiile se fac în
 * continuare pe calea obișnuită, iar deschiderea o face echipa Administrativo.
 */
export function AnuntTransmitereNeactivata() {
  return (
    <Callout fel="atentie" titlu="Transmiterea către REGES este blocată pentru firma dumneavoastră">
      Din aplicație nu pleacă nimic la Inspecția Muncii, chiar dacă modulul e pornit și cheile API
      sunt completate. Registrul se ține în continuare aici: evenimentele se înregistrează și
      termenele se calculează. Declarațiile se fac pe calea obișnuită (portalul REGES-Online sau
      contabilul), iar evenimentele declarate astfel le puteți marca drept transmise. Transmiterea
      directă o activează echipa Administrativo, la cererea firmei.
    </Callout>
  );
}
