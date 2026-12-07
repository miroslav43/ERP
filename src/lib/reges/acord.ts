// src/lib/reges/acord.ts
import "server-only";

import type { AdminSupabase } from "@/lib/supabase/admin";

/**
 * ACORDUL PLATFORMEI PENTRU TRANSMITEREA SPRE REGES (0234).
 *
 * Modulul pornit și cheile API puse nu mai ajung ca un mesaj să plece în
 * registrul oficial al Inspecției Muncii: trebuie ca platforma să fi deschis
 * transmiterea pentru firma respectivă, din Super-Admin
 * (`organizations.reges_transmitere_permisa`). Integrarea nu e încă probată
 * cap-coadă pe firme reale, iar un mesaj greșit acolo nu se anulează — se
 * corectează cu o operație care rămâne în istoricul ITM.
 *
 * DE CE UN TIP „MARCAT", ȘI NU UN BOOLEAN
 * `cheamaReges` refuză orice cerere care scrie în registru dacă nu primește un
 * `AcordTransmitere`. Singurul loc din cod care îl poate fabrica e funcția de
 * mai jos, după ce a citit coloana. Un drum nou de transmitere scris fără să
 * ceară acordul nu trece de compilare — nu doar de o revizuire atentă.
 *
 * Coloana o poate schimba doar o sesiune de serviciu sau de platformă: garda
 * `internal.guard_organizations` o readuce la valoarea veche pentru oricine
 * altcineva, deci org_admin-ul firmei nu și-o deschide singur.
 */
declare const marcaAcord: unique symbol;

export type AcordTransmitere = Readonly<{
  organizationId: string;
  readonly [marcaAcord]: true;
}>;

export const MESAJ_TRANSMITERE_NEAPROBATA =
  "Transmiterea către Inspecția Muncii nu este încă deschisă pentru firma dumneavoastră. Registrul se ține în continuare în aplicație; pentru deschiderea transmiterii, contactați echipa Administrativo.";

/**
 * Întoarce acordul dacă platforma a deschis transmiterea pentru firmă, altfel
 * `null`. Citirea se face prin clientul de serviciu, fiindcă îl folosesc și
 * ciclul de reconciliere (fără sesiune de utilizator), și acțiunile din
 * `actiuni-api.ts`, care oricum ocolesc RLS pentru tabelele REGES.
 *
 * O eroare de citire se aruncă: „nu știu" nu are voie să devină „da", și nici
 * un „nu" tăcut care ar ascunde o pană a bazei.
 */
export async function citesteAcordTransmitere(
  db: AdminSupabase,
  organizationId: string,
): Promise<AcordTransmitere | null> {
  const { data, error } = await db
    .from("organizations")
    .select("reges_transmitere_permisa")
    .eq("id", organizationId)
    .is("deleted_at", null)
    .maybeSingle();
  if (error !== null) throw error;
  if (data?.reges_transmitere_permisa !== true) return null;
  return { organizationId } as AcordTransmitere;
}
