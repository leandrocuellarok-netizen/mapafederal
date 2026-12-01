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

const firstSection = territories.sections.find(section => section.name === "Primera");
const thirdSection = territories.sections.find(section => section.name === "Tercera");
const moreno = firstSection?.municipalities.find(item => item.name === "Moreno");
assert.ok(moreno, "Moreno debe estar clasificado en la Primera Sección Electoral.");
assert.equal(moreno.intendantName, null, "No completar intendencia sin fuente municipal verificada.");
assert.equal(moreno.politicalSign, null, "No completar signo político sin fuente municipal verificada.");
assert.ok(!thirdSection?.municipalities.some(item => item.name === "Moreno"), "Moreno no debe figurar en la Tercera Sección.");
assert.equal(new Set(territories.sections.flatMap(section => section.municipalities.map(item => item.name))).size, 135);
assert.equal(new Set(territories.sources.map(source => source.url)).size, territories.sources.length);
const idebaSource = territories.sources.find(source => source.url === "https://catalogo.datos.gba.gob.ar/dataset/secciones-electorales");
assert.ok(idebaSource, "Falta el recurso oficial de secciones electorales de IDEBA/IGN.");
assert.equal(idebaSource.publisher, "IDEBA / IGN");
assert.equal(idebaSource.resourceUpdatedAt, "2026-11-04");
assert.equal(idebaSource.checkedAt, "2026-11-30");
assert.match(idebaSource.verificationScope, /no se modificó la asignación nominal/i);
assert.ok(territories.sources.some(source => source.url === "https://www.juntaelectoral.gba.gov.ar/mapa-provincia-bsas.php"));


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
assert.ok(html.includes('id="pba-territory-provenance"'));
assert.ok(html.includes("renderPbaTerritoryProvenance(td);"));
const provenanceStart = html.indexOf("function renderPbaTerritoryProvenance(data){");
const provenanceEnd = html.indexOf("\nfunction renderPbaTerritories", provenanceStart);
assert.ok(provenanceStart >= 0 && provenanceEnd > provenanceStart, "Falta el renderizador de fuentes electorales.");
const provenanceRoot = { innerHTML: "" };
const renderProvenance = vm.runInNewContext("(" + html.slice(provenanceStart, provenanceEnd) + ")", {
  document: { getElementById: id => id === "pba-territory-provenance" ? provenanceRoot : null },
  safeUrl: value => { try { const url = new URL(value); return url.protocol === "https:" ? url.href : "#"; } catch { return "#"; } },
  escapeHtml: value => String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character])
});
renderProvenance(territories);
assert.ok(provenanceRoot.innerHTML.includes("Junta Electoral PBA"));
assert.ok(provenanceRoot.innerHTML.includes("IDEBA / IGN"));
assert.ok(provenanceRoot.innerHTML.includes("2026-11-04"));
assert.ok(provenanceRoot.innerHTML.includes('rel="noopener noreferrer"'));
renderProvenance({ sources: [{ name: "<img src=x>", url: "javascript:alert(1)", checkedAt: "2026-11-30" }] });
assert.ok(!provenanceRoot.innerHTML.includes("<img"));
assert.ok(!provenanceRoot.innerHTML.includes("javascript:"));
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
