const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = JSON.parse(fs.readFileSync("data/pba-school-maintenance-allocations-2026.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const api = require("../assets/pba-school-allocations.js");

const summary = api.validateDataset(data, territories);
assert.equal(summary.recordCount, 64);
assert.equal(summary.allocationTotalArs, 1183468191);
assert.equal(summary.coveragePct, 47.4);
assert.equal(data.resolution.number, "RESOC-2026-4774-GDEBA-DGCYE");
assert.equal(data.resolution.promulgatedAt, "2026-09-16");
assert.equal(data.resolution.publishedAt, null);
assert.equal(data.resolution.lastUpdatedAt, "2026-10-23");
assert.equal(data.coverage.municipalityCount, 135);
assert.equal(data.coverage.municipalitiesWithAllocation, 64);
assert.match(data.coverage.notListedInterpretation, /no deben interpretarse como asignación cero/i);
assert.match(data.scope.allocationMeaning, /no acredita por sí sola transferencia efectivizada/i);
assert.match(data.scope.paymentCondition, /artículo 12/i);
assert.match(data.scope.priorInvoiceException, /efectivamente ejecutadas, documentadas y aún no abonadas/i);

assert.equal(new Set(data.records.map(record => record.id)).size, 64);
assert.equal(new Set(data.records.map(record => record.municipality)).size, 64);
assert.equal(data.records.find(record => record.municipality === "Brandsen").sourceDistrictLabel, "CORONEL BRANDSEN");
assert.equal(data.records.find(record => record.municipality === "Coronel de Marina Leonardo Rosales").sourceDistrictLabel, "CORONEL ROSALES");

const laMatanza = data.records.find(record => record.municipality === "La Matanza");
assert.equal(laMatanza.allocationArs, 191483579);
assert.equal(laMatanza.electoralSection.number, 3);
assert.equal(laMatanza.status, "authorized");
assert.equal(laMatanza.paymentStatus, "not_confirmed");

const firstSection = api.filterAllocations(data.records, { section: "1", sort: "amount-desc" });
assert.ok(firstSection.length > 0);
assert.ok(firstSection.every(record => record.electoralSection.number === 1));
const search = api.filterAllocations(data.records, { query: "coronel rosales" });
assert.equal(search.length, 1);
assert.equal(search[0].municipality, "Coronel de Marina Leonardo Rosales");
const sorted = api.filterAllocations(data.records, { sort: "amount-desc" });
assert.equal(sorted[0].municipality, "La Matanza");
assert.equal(sorted[0].allocationArs, 191483579);
const asc = api.filterAllocations(data.records, { sort: "amount-asc" });
assert.ok(asc[0].allocationArs <= asc[1].allocationArs);

const table = api.toExportTable([laMatanza], data);
assert.ok(table.headers.includes("Asignación autorizada (ARS)"));
assert.ok(table.headers.includes("Transferencia"));
assert.ok(table.headers.includes("Fuentes oficiales"));
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][0], "La Matanza");
assert.equal(table.rows[0][3], 191483579);
assert.match(table.rows[0][8], /normas\.gba\.gob\.ar/);

const brokenTotal = structuredClone(data);
brokenTotal.records[0].allocationArs += 1;
assert.throws(() => api.validateDataset(brokenTotal, territories), /no concilia/);
const duplicate = structuredClone(data);
duplicate.records[1].municipality = duplicate.records[0].municipality;
assert.throws(() => api.validateDataset(duplicate, territories), /duplicado/);
const badSection = structuredClone(data);
badSection.records[0].electoralSection.number = 8;
assert.throws(() => api.validateDataset(badSection, territories), /Sección electoral inconsistente/);
const badUrl = structuredClone(data);
badUrl.sources[0].url = "http://example.org/source";
assert.throws(() => api.validateDataset(badUrl, territories), /HTTPS/);

for (const id of [
  "pba-school-allocations",
  "pba-school-allocation-kpis",
  "pba-school-allocation-search",
  "pba-school-allocation-section",
  "pba-school-allocation-sort",
  "pba-school-allocation-table",
  "pba-school-allocation-count",
  "pba-school-allocation-export",
  "pba-school-allocation-export-status",
  "pba-school-allocation-sources"
]) assert.ok(html.includes('id="' + id + '"'), "Falta el componente: " + id);
assert.ok(html.includes('../assets/pba-school-allocations.js'));
assert.ok(html.includes("loadPbaSchoolAllocations();"));
assert.ok(html.includes("window.MapaFederalPbaSchoolAllocations"));
assert.ok(html.includes("api.validateDataset(data,territories)"));
assert.ok(html.includes("api.filterAllocations(data.records"));
assert.ok(html.includes("api.toExportTable(visible,data)"));
assert.ok(html.includes("no acredita que la transferencia se haya efectivizado"));

console.log("IA Finder: 64 asignaciones distritales, conciliación presupuestaria, correspondencia con 135 municipios, filtros y exportación trazable validados.");
