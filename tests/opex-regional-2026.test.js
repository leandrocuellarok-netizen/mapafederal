"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");

const data = JSON.parse(fs.readFileSync("data/opex-regional-2026.json", "utf8"));
const html = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const expected = [
  ["Pampeana", 15.2],
  ["Patagonia", 51.7],
  ["NOA", 68.2],
  ["Cuyo", 14.1],
  ["NEA", 14.6]
];

assert.equal(data.title, "Pulso regional de exportaciones de bienes");
assert.equal(data.period, "Primer semestre de 2026");
assert.equal(data.published, "2026-09-02");
assert.equal(data.publisher, "INDEC");
assert.equal(data.unit, "variación interanual porcentual");
const source = new URL(data.sourceUrl);
assert.equal(source.protocol, "https:");
assert.equal(source.hostname, "www.indec.gob.ar");
assert.equal(data.regions.length, 5);
assert.deepEqual(data.regions.map(item => [item.region, item.yearOnYearPct]), expected);
assert.equal(new Set(data.regions.map(item => item.id)).size, 5, "IDs regionales duplicados");
assert.equal(new Set(data.regions.map(item => item.region)).size, 5, "Regiones duplicadas");
for (const item of data.regions) {
  assert.match(item.id, /^[a-z]+$/);
  assert.ok(Number.isFinite(item.yearOnYearPct));
  assert.ok(item.yearOnYearPct > -100);
}
assert.equal(data.verification.status, "verified");
assert.equal(data.verification.checkedAt, "2026-11-29");
assert.ok(data.verification.scope.includes("no incorpora valores absolutos por provincia"));
assert.ok(html.includes('id="regional-opex"'));
assert.ok(html.includes('id="regional-opex-grid"'));
assert.ok(html.includes('id="regional-opex-source"'));
assert.ok(html.includes('fetch("../data/opex-regional-2026.json"'));
assert.ok(html.includes("function loadRegionalOpex()"));
assert.ok(html.includes("loadRegionalOpex();"));
assert.ok(html.includes("escapeHtml(item.region)"));
assert.ok(html.includes("safeUrl(data.sourceUrl)"));
assert.ok(html.includes("No reemplaza los 24 perfiles provinciales"));
console.log("OPEX regional 1S 2026: 5 regiones, valores, fuente, período, IDs, trazabilidad y renderizado verificados.");
