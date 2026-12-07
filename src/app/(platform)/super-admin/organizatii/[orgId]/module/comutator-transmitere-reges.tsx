// src/app/(platform)/super-admin/organizatii/[orgId]/module/comutator-transmitere-reges.tsx
"use client";

import { useId, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, ShieldAlert } from "lucide-react";

import { comutaTransmitereaReges } from "./actions";

type Proprietati = Readonly<{
  organizationId: string;
  permisaInitial: boolean;
}>;

/**
 * Al doilea comutator de pe rândul REGES: nu modulul, ci drumul spre registrul
 * oficial (0234). Stă separat ca să nu se confunde cu „modul pornit": o firmă
 * poate avea REGES în meniu ani de zile fără ca aplicația să trimită ceva.
 */
export function ComutatorTransmitereReges({ organizationId, permisaInitial }: Proprietati) {
  const [permisa, setPermisa] = useState(permisaInitial);
  const [servit, setServit] = useState(permisaInitial);
  const [mesaj, setMesaj] = useState<string | null>(null);
  const [eroare, setEroare] = useState<string | null>(null);
  const [inCurs, startTransition] = useTransition();
  const router = useRouter();
  const idStare = useId();

  // Serverul e sursa de adevăr: aceeași potrivire ca în `ComutatorModul`.
  if (servit !== permisaInitial) {
    setServit(permisaInitial);
    setPermisa(permisaInitial);
    setEroare(null);
  }

  function comuta(): void {
    const dorit = !permisa;
    setEroare(null);
    setMesaj(null);
    startTransition(async () => {
      const rezultat = await comutaTransmitereaReges({ organizationId, permisa: dorit });
      if (!rezultat.ok) {
        setEroare(rezultat.error.message);
        return;
      }
      setPermisa(rezultat.data.permisa);
      setMesaj(rezultat.data.mesaj);
      router.refresh();
    });
  }

  return (
    <div className="border-border bg-background mt-3 flex items-start gap-3 rounded-lg border p-3">
      <ShieldAlert aria-hidden="true" className="text-warning mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-foreground text-corp font-medium">Transmitere către Inspecția Muncii</p>
        <p className="text-muted-foreground text-nota mt-0.5">
          {permisa
            ? "Deschisă: firma poate trimite în registrul oficial, dacă are și cheile API puse."
            : "Închisă: registrul se ține doar în aplicație. Nimic nu pleacă la ITM, chiar dacă firma își pune cheile API."}
        </p>
        <p id={idStare} aria-live="polite" className="text-muted-foreground text-nota mt-1">
          {inCurs ? (
            <span className="inline-flex items-center gap-1">
              <Loader2 aria-hidden="true" className="h-3 w-3 animate-spin" />
              Se salvează…
            </span>
          ) : (
            mesaj
          )}
        </p>
        {eroare ? (
          <p role="alert" className="text-danger text-nota mt-1 inline-flex items-start gap-1">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0" />
            {eroare}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={permisa}
        aria-describedby={idStare}
        aria-label={`${permisa ? "Închide" : "Deschide"} transmiterea către Inspecția Muncii`}
        disabled={inCurs}
        onClick={comuta}
        className={`border-border disabled:border-border disabled:bg-surface disabled:text-muted-foreground relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors disabled:cursor-not-allowed ${
          permisa ? "bg-warning" : "bg-background"
        }`}
      >
        <span
          aria-hidden="true"
          className={`bg-surface inline-block h-4 w-4 transform rounded-full shadow transition-transform ${
            permisa ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
