const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));

assert.equal(territories.municipalityCount, 135);
assert.equal(territories.sections.length, 8);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);

const start = html.indexOf("function buildPbaMunicipalCoverage(");
const end = html.indexOf("\nfunction renderPbaCoverage", start);
assert.ok(start >= 0 && end > start, "Falta la función de cobertura municipal.");
const buildCoverage = vm.runInNewContext("(" + html.slice(start, end) + ")");
const result = buildCoverage(territories, catalog.opportunities);

assert.equal(result.municipalityCount, 135);
assert.equal(result.coveredMunicipalityCount, 36);
assert.equal(result.unrecordedMunicipalityCount, 99);
assert.equal(result.municipalRecordCount, 101);
assert.deepEqual(
  result.sections.map(item => [item.name, item.covered, item.total]),
  [
    ["Primera", 13, 24],
    ["Segunda", 3, 15],
    ["Tercera", 9, 19],
    ["Cuarta", 1, 19],
    ["Quinta", 4, 27],
    ["Sexta", 3, 22],
    ["Séptima", 2, 8],
    ["Octava / Capital", 1, 1]
  ]
);
assert.equal(result.sections.reduce((sum, item) => sum + item.covered, 0), 36);
assert.equal(result.sections.reduce((sum, item) => sum + item.total, 0), 135);

for (const id of ["pba-coverage", "pba-coverage-title", "pba-coverage-cut", "pba-coverage-kpis", "pba-coverage-grid", "pba-coverage-note"]) {
  assert.ok(html.includes('id="' + id + '"'), "Falta el elemento de cobertura: " + id);
}
assert.ok(html.includes("renderPbaCoverage();"));
assert.ok(html.includes("Los municipios sin registros deben leerse como brecha del catálogo"));
assert.ok(html.includes("https://catalogo.datos.gba.gob.ar/dataset/parques-industriales"));

const inline = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);

console.log("IA Finder: cobertura documental municipal y ocho secciones electorales validadas sin imputar registros provinciales.");
