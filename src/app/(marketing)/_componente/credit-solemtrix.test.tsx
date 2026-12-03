import { render, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EN } from "@/content/landing/en";
import { RO } from "@/content/landing/ro";
import type { ContinutLanding } from "@/content/landing/tipuri";

import { Cadru } from "./cadru";

/**
 * Bara „Realizat de Solemtrix” (SEO P2, cerută de proprietar): o legătură
 * vizibilă spre solemtrix.ro sub subsolul fiecărei pagini publice. Contractul
 * e al barei, nu al stilului: unde stă, unde duc legăturile și că sunt
 * legături simple, pe care un motor de căutare le urmează.
 */
function randeaza(text: ContinutLanding) {
  const { container } = render(
    <Cadru text={text}>
      <p>conținutul</p>
    </Cadru>,
  );
  const bara = container.querySelector<HTMLElement>('[data-credit="solemtrix"]');
  if (bara === null) throw new Error("bara Solemtrix lipsește din cadru");
  return { container, bara };
}

describe("bara Solemtrix de sub subsol", () => {
  it("stă imediat sub subsol, în afara lui, și e ultimul element al cadrului", () => {
    const { container, bara } = randeaza(RO);
    const subsol = container.querySelector("footer");
    expect(subsol?.nextElementSibling).toBe(bara);
    expect(bara.nextElementSibling).toBeNull();
    expect(bara.closest("footer")).toBeNull();
  });

  it("are două legături: marca spre solemtrix.ro și studiul de caz", () => {
    const { bara } = randeaza(RO);
    const legaturi = within(bara).getAllByRole("link");
    expect(legaturi.map((a) => a.getAttribute("href"))).toEqual([
      "https://solemtrix.ro/",
      "https://solemtrix.ro/work/administrativo",
    ]);
    expect(within(bara).getByRole("link", { name: "Realizat de Solemtrix" })).toBe(legaturi[0]);
    expect(within(bara).getByRole("link", { name: "Studiul de caz" })).toBe(legaturi[1]);
  });

  it("legăturile sunt simple: fără rel, fără target", () => {
    const { bara } = randeaza(RO);
    for (const a of within(bara).getAllByRole("link")) {
      expect(a.hasAttribute("rel"), a.getAttribute("href") ?? "").toBe(false);
      expect(a.hasAttribute("target"), a.getAttribute("href") ?? "").toBe(false);
    }
  });

  it("sigla e decorativă: ascunsă cititoarelor de ecran și fără focus", () => {
    const { bara } = randeaza(RO);
    const sigla = bara.querySelector("svg");
    expect(sigla?.getAttribute("aria-hidden")).toBe("true");
    expect(sigla?.getAttribute("focusable")).toBe("false");
  });

  it("pe paginile engleze vorbește engleza, cu aceleași adrese", () => {
    const { bara } = randeaza(EN);
    expect(bara.closest("[lang]")?.getAttribute("lang")).toBe("en");
    expect(
      within(bara).getByRole("link", { name: "Built by Solemtrix" }).getAttribute("href"),
    ).toBe("https://solemtrix.ro/");
    expect(within(bara).getByRole("link", { name: "Case study" }).getAttribute("href")).toBe(
      "https://solemtrix.ro/work/administrativo",
    );
  });
});
