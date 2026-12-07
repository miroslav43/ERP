// src/app/(marketing)/_componente/imagine-distribuire.tsx
import { ImageResponse } from "next/og";

import { SIGLA_CALE, SIGLA_CULOARE, SIGLA_RAPORT, SIGLA_VIEWBOX } from "@/components/sigla";

import { IMAGINE_DISTRIBUIRE } from "./metadate";

const size = { width: IMAGINE_DISTRIBUIRE.width, height: IMAGINE_DISTRIBUIRE.height };

/**
 * Imaginea de distribuire, servită de `imagine-distribuire.png/route.ts`.
 *
 * Până pe 2 oct 2026 stătea în `opengraph-image.tsx`; de ce s-a mutat, în
 * comentariul lui `IMAGINE_DISTRIBUIRE` din `metadate.ts`.
 *
 * Fontul se aduce explicit, nu se lasă pe seama celui implicit al generatorului:
 * textul conține ș și ț cu virgulă dedesubt, iar dacă familia de rezervă nu le
 * are, în locul lor apar pătrate — exact în singurul artefact al proiectului pe
 * care îl vede cineva înainte să deschidă site-ul.
 *
 * Google servește TTF simplu doar către agenți foarte vechi; către unul modern
 * ar da woff2, pe care generatorul nu îl citește. De aici agentul de mai jos.
 * Dacă aducerea eșuează (integrare continuă fără rețea), imaginea se randează
 * cu fontul implicit în loc să cadă build-ul.
 */
const UA_TTF = "Mozilla/5.0 (Linux; U; Android 2.2; en-us)";
// Fontul titlurilor sitului din 21 oct 2026 (vezi `layout.tsx`).
const CSS_FONT =
  "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@600&display=swap&subset=latin-ext";

async function adaFontul(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(CSS_FONT, { headers: { "User-Agent": UA_TTF } }).then((r) => r.text());
    const url = /url\((https:[^)]+)\)/.exec(css)?.[1];
    if (url === undefined) return null;
    const raspuns = await fetch(url);
    if (!raspuns.ok) return null;
    return await raspuns.arrayBuffer();
  } catch {
    return null;
  }
}

// Paleta din `globals.css` (21 oct 2026): albul paginii, cerneala de pin și
// accentul butonului principal.
const HARTIE = "#FFFFFF";
const CERNEALA = "#0F2620";
const ACCENT = "#1D6B4F";

export async function deseneazaImagineDistribuire(): Promise<ImageResponse> {
  const font = await adaFontul();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: HARTIE,
        color: CERNEALA,
        fontFamily: font === null ? "sans-serif" : "Instrument Sans",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          padding: "64px 72px 0 72px",
        }}
      >
        {/*
          Sigla din `docs/comercial/sigla/`, aceeași ca în antetul sitului (7 oct
          2026). Lățimea se calculează din raportul siglei, ca literele să nu se
          deformeze.
        */}
        <svg width={Math.round(35 * SIGLA_RAPORT)} height={35} viewBox={SIGLA_VIEWBOX}>
          <path d={SIGLA_CALE} fill={SIGLA_CULOARE} />
        </svg>

        <div
          style={{
            display: "flex",
            fontSize: 78,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            marginTop: 64,
            // Titlul paginii de start, pe trei rânduri.
            maxWidth: 900,
          }}
        >
          Pontajul, concediile și REGES-ul, fără Excel și fără WhatsApp.
        </div>

        <div style={{ display: "flex", fontSize: 27, color: ACCENT, marginTop: 34 }}>
          Program de pontaj și HR pentru firme cu 10–150 de angajați
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 28,
          backgroundColor: CERNEALA,
          color: HARTIE,
          padding: "30px 72px",
          fontSize: 25,
        }}
      >
        <span style={{ fontSize: 22, color: "#9FD9BC" }}>Module</span>
        <span>Pontaj · Concedii · REGES-ONLINE · Salarizare · SSM și PSI · Parc auto</span>
      </div>
    </div>,
    // `exactOptionalPropertyTypes` e activ: cheia `fonts` nu are voie să existe
    // cu valoarea `undefined`, deci se adaugă doar când chiar avem fontul.
    font === null
      ? { ...size }
      : {
          ...size,
          fonts: [
            {
              name: "Instrument Sans",
              data: font,
              weight: 600 as const,
              style: "normal" as const,
            },
          ],
        },
  );
}
