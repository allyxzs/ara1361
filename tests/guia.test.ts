import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildRoute, demoStops, demoText, graficoSvg, parseStops } from "../src/core.ts";
import { paginaHtml } from "../src/pagina.ts";

test("demo route totals and seasonality", () => {
  const r = buildRoute(demoStops());
  assert.equal(r.chapters.length, 5);
  assert.equal(r.totalMinutes, 330);
  assert.equal(r.totalKm, 100.7);
  assert.equal(r.inSeasonCount, 4); // December reference; tacacá off season
  assert.equal(r.pace, "full-day tasting");
  assert.match(r.chapters[0].narration, /Chapter 1/);
});

test("parseStops validates and defaults", () => {
  const stops = parseStops('[{"dish":"X","place":"Y"}]');
  assert.equal(stops[0].minutes, 30);
  assert.throws(() => parseStops("[]"));
  assert.throws(() => parseStops('[{"dish":"X"}]'));
  const exemplo = readFileSync(new URL("../exemplo/roteiro.json", import.meta.url), "utf8");
  assert.equal(parseStops(exemplo).length, 5);
});

test("demo and chart deterministic", () => {
  assert.equal(demoText(), demoText());
  assert.match(demoText(), /Culinary Guide/);
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /ARA 1361/);
});

function keysOf(lang: string): Set<string> {
  const start = paginaHtml.indexOf(`${lang}:{`) + lang.length + 2;
  const rest = paginaHtml.slice(start);
  const block = rest.slice(0, rest.indexOf("\n}"));
  const keys = new Set<string>();
  for (const line of block.split("\n")) {
    const m = line.trim().match(/^"([^"]+)":/);
    if (m) keys.add(m[1]);
  }
  return keys;
}

test("page trilingual with equal keys", () => {
  for (const marker of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1361-lang"]) {
    assert.ok(paginaHtml.includes(marker), `missing ${marker}`);
  }
  const en = keysOf("en"), pt = keysOf("pt"), es = keysOf("es");
  assert.ok(en.size >= 12);
  assert.deepEqual([...en].sort(), [...pt].sort());
  assert.deepEqual([...en].sort(), [...es].sort());
});

test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(text.includes(link), `${f} missing ${link}`);
    }
  }
});
