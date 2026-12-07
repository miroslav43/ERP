import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { RO } from "@/content/landing/ro";

import { BandaCeFace } from "./benzi/acasa";
import { InMana } from "./in-mana";
import { PrinGeam } from "./prin-geam";

/**
 * Nicio captură nu se preîncarcă din fereastra de mărire.
 *
 * ── DE CE EXISTĂ ───────────────────────────────────────────────────────────
 * Măsurat pe 7 oct 2026, Chromium headless cu rețea mobilă lentă și procesor ×4:
 * pe `/`, imaginea eroului (38 KB, `fetchpriority="high"`) era cerută la 0,37 s
 * și termina la 3,2 s — LCP 3,2 s. Concura cu trei capturi de 1920 px (270 KB)
 * care stau mai jos în pagină și au `loading="lazy"`.
 *
 * Nu ele se descărcau, ci DUBLURA lor din `popover`-ul de mărire: un `<img>`
 * fără `loading`, pentru care React 19 emite singur `<link rel="preload"
 * as="image">` în `<head>`. Aceeași indicație intră și în payload-ul RSC, așa că
 * orice pagină care preia în avans legătura spre `/` (sigla din antet) descărca
 * și ea cele trei capturi, plus eroul — ~300 KB pe fiecare vizită de pe telefon.
 *
 * Un `popover` închis e `display: none`; o imagine leneșă din el se cere abia
 * când fereastra se deschide.
 */
describe("preîncărcările paginilor publice", () => {
  const faraCapturi = (html: string) =>
    expect(html.match(/<link[^>]*rel="preload"[^>]*capturi\/[^>]*>/g) ?? []).toEqual([]);

  it("banda „Ce face” de pe pagina de start nu preîncarcă nicio captură", () => {
    // Din 21 oct 2026 capturile pagina de start stau în carduri, sub pliu și
    // leneșe. Singura captură prioritară e cea din erou, care E elementul LCP.
    faraCapturi(renderToString(<BandaCeFace text={RO} />));
  });

  it("banda cu o captură preîncarcă doar captura vizibilă, nu dublura din fereastra de mărire", () => {
    /*
     * Pe paginile de modul, captura vizibilă E elementul LCP — auditul din 7 oct
     * 2026 a măsurat LCP-ul peste 2,5 s pe telefon tocmai fiindcă pleca leneșă,
     * cu prioritate mică. Ea se preîncarcă, cu `fetchPriority="high"`, prin
     * `srcset`. Dublura de 1920 px din popover — un `href` simplu — nu.
     * `PrinGeam` nu apare pe pagina de start, deci eroul de acolo nu concurează.
     */
    const html = renderToString(<PrinGeam cheie="leave" titlu="Concedii" />);
    const preincarcari = html.match(/<link[^>]*rel="preload"[^>]*capturi\/[^>]*>/g) ?? [];
    expect(preincarcari).toHaveLength(1);
    expect(preincarcari[0]).toMatch(/imageSrcSet=/);
    expect(preincarcari[0]).toMatch(/fetchPriority="high"/);
    expect(preincarcari[0]).not.toMatch(/\bhref=/);
  });

  it("banda de capturi înalte nu le preîncarcă din fereastra de mărire", () => {
    faraCapturi(
      renderToString(
        <InMana supratitlu="S" titlu="T" chei={["portal-pontare", "portal-scanare"]} />,
      ),
    );
  });
});
