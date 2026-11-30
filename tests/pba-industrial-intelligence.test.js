const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = JSON.parse(fs.readFileSync("data/pba-industrial-intelligence.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
assert.equal(data.schemaVersion, 1);
assert.equal(data.updatedAt, "2026-11-29");
assert.equal(data.jurisdiction, "Provincia de Buenos Aires");
const c = data.industrialClusters;
assert.equal(c.reportedTotal, 202);
assert.equal(c.approvedByDecree, 95);
assert.equal(c.priorDisposition, 107);
assert.equal(c.approvedByDecree + c.priorDisposition, c.reportedTotal);
assert.equal(c.municipalityCount, 111);
assert.equal(c.interiorSharePct + c.ambaSharePct, 100);
assert.equal(c.publishedAt, null);
assert.equal(c.checkedAt, "2026-11-29");
const h = data.historicalComparison;
assert.equal(h.reportedAt, "2025-08-28");
assert.equal(h.reportedTotal, 204);
assert.equal(h.approvedByDecree, 100);
assert.equal(h.priorDisposition, 104);
assert.match(h.note, /No se infieren altas, bajas/i);
const catalog = data.openDataCatalog;
assert.equal(catalog.lastModifiedAt, "2026-05-20");
assert.equal(catalog.format, "CSV");
assert.equal(catalog.license, "Creative Commons Attribution 4.0");
assert.equal(catalog.previewStatus, "unavailable");
assert.match(catalog.note, /no se importaron registros individuales/i);
const p = data.program;
assert.equal(p.id, "arriba-parques");
assert.equal(p.scope, "provincial");
assert.equal(p.availabilityStatus, "unknown");
assert.equal(p.publishedAt, null);
assert.equal(p.validFrom, null);
assert.equal(p.validUntil, null);
assert.equal(p.checkedAt, "2026-11-29");
assert.equal(p.works.maxGrantAmount, 60000000);
assert.equal(p.works.currency, "ARS");
assert.equal(p.works.maxFundingSharePct, 90);
assert.equal(p.works.municipalCounterpartMinPct, 10);
assert.equal(p.technicalAssistance.maxFundingSharePct, 100);
assert.ok(p.works.eligibleUses.length >= 5);
assert.ok(p.technicalAssistance.eligibleStudies.length >= 5);
assert.ok(p.applicationRoute.length >= 3);
assert.match(p.availabilityNote, /no informa fecha de cierre/i);
assert.match(p.amountNote, /no se verificó una resolución posterior/i);
assert.match(p.scopeNote, /no se presenta como subsidio directo/i);
const ids = data.sources.map(x => x.id);
const urls = data.sources.map(x => x.url);
assert.equal(new Set(ids).size, ids.length);
assert.equal(new Set(urls).size, urls.length);
for (const source of data.sources) {
  assert.ok(source.name && source.name.trim());
  assert.equal(new URL(source.url).protocol, "https:");
  assert.equal(source.checkedAt, "2026-11-29");
}
assert.equal(data.sources.find(x => x.id === p.sourceId).url, "https://www.gba.gob.ar/produccion/programa_arriba_parques");
assert.equal(data.sources.find(x => x.id === h.sourceId).url, "https://www.gba.gob.ar/node/50806");
assert.equal(data.sources.find(x => x.id === catalog.sourceId).url, "https://catalogo.datos.gba.gob.ar/dataset/parques-industriales");
assert.equal(data.sources.find(x => x.id === p.mapSourceId).url, "https://widgets.scribblemaps.com/sm/?d=true&id=agrup-industriales-PBA&l=true&s=&z=true");
for (const id of ["pba-industrial-total","pba-industrial-label","pba-industrial-snapshot-copy","arriba-parques-program","arriba-parques-summary","arriba-parques-terms","arriba-parques-status","arriba-parques-program-link","arriba-parques-map-link","pba-industrial-history-link","pba-industrial-catalog-link"]) {
  assert.ok(html.includes('id="' + id + '"'), "Missing industrial intelligence element: " + id);
}
assert.ok(html.includes('fetch("../data/pba-industrial-intelligence.json"'));
assert.ok(html.includes("loadPbaIndustrialIntelligence();"));
assert.ok(!html.includes('<small>Base industrial</small><strong>203</strong>'));

const documentedCases = data.documentedCases;
assert.ok(Array.isArray(documentedCases), "Falta el catálogo de casos documentados.");
assert.equal(documentedCases.length, 1, "No se debe duplicar el caso municipal.");
const generalBelgrano = documentedCases.find(item => item.id === "arriba-parques-general-belgrano-completed-2026");
assert.ok(generalBelgrano, "Falta el caso de General Belgrano.");
assert.equal(generalBelgrano.programId, "arriba-parques");
assert.equal(generalBelgrano.municipality, "General Belgrano");
assert.equal(generalBelgrano.province, "Buenos Aires");
assert.equal(generalBelgrano.scope, "municipal");
assert.equal(generalBelgrano.status, "completed");
assert.equal(generalBelgrano.approvedGrant.value, 30000000);
assert.equal(generalBelgrano.approvedGrant.currency, "ARS");
assert.equal(generalBelgrano.approvedGrant.nominalYear, 2022);
assert.match(generalBelgrano.approvedGrant.note, /no está actualizado por inflación/i);
assert.ok(generalBelgrano.finalVerifiedWorks.includes("Construcción de un badén de hormigón"));
assert.ok(generalBelgrano.finalVerifiedWorks.includes("Tendido de alumbrado público en el agrupamiento industrial"));
assert.ok(generalBelgrano.milestones.some(item => item.date === "2026-07-14"));
assert.ok(generalBelgrano.milestones.some(item => item.date === "2026-09-18"));
assert.equal(generalBelgrano.verification.status, "verified");
assert.equal(generalBelgrano.verification.checkedAt, "2026-11-29");
assert.equal(generalBelgrano.sourceIds.length, 2);
for (const sourceId of generalBelgrano.sourceIds) {
  assert.ok(data.sources.some(item => item.id === sourceId), "Fuente del caso sin correspondencia: " + sourceId);
}
assert.equal(data.sources.find(item => item.id === "resolucion-general-belgrano-arriba-parques-361-2026").url, "https://normas.gba.gob.ar/ar-b/resolucion/2026/361/620310");
assert.equal(data.sources.find(item => item.id === "resolucion-general-belgrano-arriba-parques-361-2026-pdf").url, "https://normas.gba.gob.ar/documentos/VmJ9Natd.pdf");
assert.ok(data.sources.every(item => new URL(item.url).protocol === "https:"));
assert.equal(new Set(data.sources.map(item => item.id)).size, data.sources.length);
assert.equal(new Set(data.sources.map(item => item.url)).size, data.sources.length);
assert.ok(html.includes('id="arriba-parques-case"'), "Falta el contenedor del caso documentado.");
for (const token of ["documentedCases", "finalVerifiedWorks", "caseRoot.hidden=false", "industrial-case-facts", "industrial-case-body", "escapeHtml(item.detail)", "safeUrl(item.url)"]) {
  assert.ok(html.includes(token), "Falta el renderizado trazable del caso: " + token);
}
assert.ok(html.includes("@media(max-width:620px){.industrial-case"));

console.log("IA Finder industrial: cifras trazables, discrepancia histórica, Arriba Parques, vigencia desconocida y fuentes validadas.");
