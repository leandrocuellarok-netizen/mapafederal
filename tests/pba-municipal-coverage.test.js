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
assert.equal(result.coveredMunicipalityCount, 37);
assert.equal(result.unrecordedMunicipalityCount, 98);
assert.equal(result.municipalRecordCount, 103);
assert.deepEqual(
  result.sections.map(item => [item.name, item.covered, item.total]),
  [
    ["Primera", 13, 24],
    ["Segunda", 3, 15],
    ["Tercera", 9, 19],
    ["Cuarta", 2, 19],
    ["Quinta", 4, 27],
    ["Sexta", 3, 22],
    ["Séptima", 2, 8],
    ["Octava / Capital", 1, 1]
  ]
);
assert.equal(result.sections.reduce((sum, item) => sum + item.covered, 0), 37);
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


const chivilcoyRecords = catalog.opportunities.filter(item => item.territorialClassification?.municipalities?.includes("Chivilcoy"));
assert.deepEqual(chivilcoyRecords.map(item => item.id).sort(), [
  "chivilcoy-licitacion-7-2026-plataforma-seguridad",
  "chivilcoy-licitacion-8-2026-residuos-patogenicos"
].sort());
assert.ok(chivilcoyRecords.every(item => item.scope === "municipal" && item.stage === "announced" && item.opportunityStatus === "open"));
assert.ok(chivilcoyRecords.every(item => item.verification.status === "verified" && item.verification.checkedAt === "2026-11-30"));
assert.ok(chivilcoyRecords.every(item => item.territorialClassification.sections[0] === "Cuarta" && item.territorialClassification.sectionNumbers[0] === 4));
assert.equal(chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-7-2026-plataforma-seguridad").amount.value, 241200000);
assert.equal(chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-8-2026-residuos-patogenicos").amount.value, 174000000);
const chivilcoyLp7 = chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-7-2026-plataforma-seguridad");
const chivilcoyLp8 = chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-8-2026-residuos-patogenicos");
assert.equal(chivilcoyLp7.sourcePublishedAt, "2026-11-10");
assert.equal(chivilcoyLp7.sourceUrl, "https://boletinoficial.gba.gob.ar/secciones/14500/descargar#page=90");
assert.equal(chivilcoyLp8.sourcePublishedAt, "2026-11-18");
assert.equal(chivilcoyLp8.sourceUrl, "https://boletinoficial.gba.gob.ar/secciones/14517/descargar#page=79");
assert.ok(chivilcoyLp7.relatedSources.some(source => source.url.endsWith("Pliego-Clausulas-Generales-y-Particulares-N7.pdf")));
assert.ok(chivilcoyLp8.relatedSources.some(source => source.url.endsWith("Pliegos-Clausulas-Generales-y-Particulares.pdf")));

for (const item of chivilcoyRecords) {
  const urls = [item.sourceUrl, ...(item.relatedSources || []).map(source => source.url)];
  assert.equal(new Set(urls).size, urls.length, "URLs duplicadas en " + item.id);
  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.username, "");
    assert.equal(parsed.password, "");
  }
}
const filterStart = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = html.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart);
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(filterStart, filterEnd) + ")", { normalizeText });
const baseFilters = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
assert.deepEqual(Array.from(filter(chivilcoyRecords, { ...baseFilters, municipality: "Chivilcoy" }), item => item.id).sort(), chivilcoyRecords.map(item => item.id).sort());
assert.deepEqual(Array.from(filter(chivilcoyRecords, { ...baseFilters, section: "Cuarta" }), item => item.id).sort(), chivilcoyRecords.map(item => item.id).sort());
assert.equal(filter(chivilcoyRecords, { ...baseFilters, section: "Primera" }).length, 0);
const { toExportTable } = require("../assets/investment-export.js");
const exported = toExportTable(chivilcoyRecords, catalog);
assert.equal(exported.rows.length, 2);
assert.ok(exported.headers.includes("URL de la fuente"));

console.log("IA Finder: cobertura municipal y nuevas licitaciones oficiales de Chivilcoy, filtros y exportación validados.");
