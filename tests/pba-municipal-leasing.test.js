const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = JSON.parse(fs.readFileSync("data/pba-municipal-leasing-2026.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const script = fs.readFileSync("assets/pba-municipal-leasing.js", "utf8");
const opportunities = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("data/ai-modules.json", "utf8"));
const api = require("../assets/pba-municipal-leasing.js");

const summary = api.validateDataset(data, territories);
assert.deepEqual(summary, {
  recordCount: 13,
  representedSectionCount: 7,
  aggregateAmountArs: 7855000000
});
assert.equal(data.program.announcementDate, "2026-09-28");
assert.equal(data.program.status, "agreements_signed");
assert.equal(data.program.implementationStatus, "not_verified");
assert.equal(data.program.aggregateAmount.displayLabel, "ARS 7.855 millones");
assert.equal(data.coverage.municipalityUniverse, 135);
assert.equal(data.coverage.namedMunicipalityCount, 13);
assert.deepEqual(data.coverage.representedElectoralSections, [1,2,3,4,5,6,7]);

const expected = new Map([
  ["Adolfo Gonzales Chaves", [6,"Sexta"]],
  ["Alberti", [4,"Cuarta"]],
  ["Bolívar", [7,"Séptima"]],
  ["Coronel Pringles", [6,"Sexta"]],
  ["Las Flores", [5,"Quinta"]],
  ["Malvinas Argentinas", [1,"Primera"]],
  ["Magdalena", [3,"Tercera"]],
  ["Marcos Paz", [1,"Primera"]],
  ["Monte Hermoso", [6,"Sexta"]],
  ["Pergamino", [2,"Segunda"]],
  ["Roque Pérez", [7,"Séptima"]],
  ["Tres Arroyos", [6,"Sexta"]],
  ["Villarino", [6,"Sexta"]]
]);
assert.deepEqual(new Set(data.records.map(record => record.municipality)), new Set(expected.keys()));
for (const record of data.records) {
  assert.deepEqual([record.electoralSection.number, record.electoralSection.name], expected.get(record.municipality));
  assert.equal(record.agreementStatus, "signed");
  assert.equal(record.implementationStatus, "not_verified");
  assert.equal(record.individualAmountArs, null);
  assert.equal(record.equipmentDetail, null);
  assert.equal(record.verification.status, "verified");
  assert.ok(record.sourceIds.includes("provincia-leasing-municipios-2026"));
}
assert.equal(new Set(data.records.map(record => record.id)).size, 13);
assert.equal(new Set(data.records.map(record => record.municipality)).size, 13);
assert.equal(new Set(data.sources.map(source => source.id)).size, 3);
assert.equal(new Set(data.sources.map(source => source.url)).size, 3);
assert.equal(data.sources[0].publishedAt, "2026-09-28");
assert.match(data.scope.aggregateAmount, /no se distribuye entre los 13 municipios/i);
assert.match(data.scope.execution, /no acredita por sí sola pagos/i);
assert.match(data.scope.microcredits, /seis municipios/i);
assert.ok(data.program.purposeCategories.includes("Maquinaria"));
assert.ok(data.program.purposeCategories.includes("Bienes para obra pública"));

const sixth = api.filterRecords(data.records, { section: "6" });
assert.equal(sixth.length, 5);
assert.ok(sixth.every(record => record.electoralSection.number === 6));
const searched = api.filterRecords(data.records, { query: "gonzales chaves" });
assert.equal(searched.length, 1);
assert.equal(searched[0].municipality, "Adolfo Gonzales Chaves");
assert.equal(api.filterRecords(data.records, { section: "8" }).length, 0);

const table = api.toExportTable([searched[0]], data);
assert.equal(table.rows.length, 1);
assert.ok(table.headers.includes("Importe individual (ARS)"));
assert.ok(table.headers.includes("Fuentes oficiales"));
assert.equal(table.rows[0][7], "");
assert.match(table.rows[0][9], /gba\.gob\.ar/);
assert.match(api.toCsv([searched[0]], data), /Adolfo Gonzales Chaves/);
assert.equal(api.safeCsvCell("=HYPERLINK(\"https://example.org\")"), "\"'=HYPERLINK(\"\"https://example.org\"\")\"");
assert.equal(api.safeCsvCell("Municipio"), "\"Municipio\"");

const duplicate = structuredClone(data);
duplicate.records[1].municipality = duplicate.records[0].municipality;
assert.throws(() => api.validateDataset(duplicate, territories), /Municipio duplicado/);
const badSection = structuredClone(data);
badSection.records[0].electoralSection.number = 8;
assert.throws(() => api.validateDataset(badSection, territories), /Sección electoral inconsistente/);
const inventedAmount = structuredClone(data);
inventedAmount.records[0].individualAmountArs = 1000000;
assert.throws(() => api.validateDataset(inventedAmount, territories), /No se permiten importes/);
const falseExecution = structuredClone(data);
falseExecution.records[0].implementationStatus = "operational";
assert.throws(() => api.validateDataset(falseExecution, territories), /No debe confundirse/);
const duplicateUrl = structuredClone(data);
duplicateUrl.sources[1].url = duplicateUrl.sources[0].url;
assert.throws(() => api.validateDataset(duplicateUrl, territories), /URL de fuente duplicada/);
const insecure = structuredClone(data);
insecure.sources[0].url = "http://example.org/source";
assert.throws(() => api.validateDataset(insecure, territories), /HTTPS/);

for (const id of [
  "pba-municipal-leasing",
  "pba-leasing-total",
  "pba-leasing-sections",
  "pba-leasing-amount",
  "pba-leasing-search",
  "pba-leasing-section",
  "pba-leasing-table",
  "pba-leasing-rows",
  "pba-leasing-count",
  "pba-leasing-export",
  "pba-leasing-export-status",
  "pba-leasing-sources",
  "pba-leasing-status"
]) assert.ok(html.includes('id="' + id + '"'), "Falta el componente: " + id);
const htmlIds = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(htmlIds).size, htmlIds.length, "La página IA Finder no debe contener IDs HTML duplicados.");
assert.ok(html.includes("../assets/pba-municipal-leasing.js"));
assert.ok(script.includes("../data/pba-municipal-leasing-2026.json"));
assert.ok(html.includes("No publica importes por distrito ni el detalle de bienes."));
assert.ok(!opportunities.opportunities.some(item => item.id.startsWith("leasing-2026-")));
assert.ok(manifest.modules.find(item => item.id === "investment-finder").currentCapability.includes("Línea Municipios 2026 de Provincia Leasing"));

console.log("IA Finder: 13 convenios de leasing municipal, secciones electorales, montos agregados, límites de ejecución y CSV trazable validados.");
