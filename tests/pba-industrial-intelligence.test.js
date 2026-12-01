const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const data = JSON.parse(fs.readFileSync("data/pba-industrial-intelligence.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
assert.equal(data.schemaVersion, 2);
assert.equal(data.updatedAt, "2026-12-01");
assert.equal(data.jurisdiction, "Provincia de Buenos Aires");
const c = data.industrialClusters;
assert.equal(c.reportedTotal, 202);
assert.equal(c.approvedByDecree, 95);
assert.equal(c.priorDisposition, 107);
assert.equal(c.approvedByDecree + c.priorDisposition, c.reportedTotal);
assert.equal(c.municipalityCount, 111);
assert.equal(c.interiorSharePct + c.ambaSharePct, 100);
assert.equal(c.publishedAt, null);
assert.equal(c.checkedAt, "2026-12-01");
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
assert.equal(catalog.checkedAt, "2026-12-01");
assert.match(catalog.note, /no se importaron registros individuales/i);
const p = data.program;
assert.equal(p.id, "arriba-parques");
assert.equal(p.scope, "provincial");
assert.equal(p.availabilityStatus, "unknown");
assert.equal(p.publishedAt, null);
assert.equal(p.validFrom, null);
assert.equal(p.validUntil, null);
assert.equal(p.checkedAt, "2026-12-01");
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
  assert.match(source.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(source.checkedAt <= data.updatedAt);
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
assert.equal(documentedCases.length, 3, "Se esperan tres casos municipales documentados, sin duplicados.");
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

const ayacucho = documentedCases.find(item => item.id === "arriba-parques-ayacucho-completed-2025");
assert.ok(ayacucho, "Falta el caso documentado de Ayacucho.");
assert.equal(ayacucho.programId, "arriba-parques");
assert.equal(ayacucho.municipality, "Ayacucho");
assert.equal(ayacucho.province, "Buenos Aires");
assert.equal(ayacucho.scope, "municipal");
assert.equal(ayacucho.status, "completed");
assert.equal(ayacucho.approvedGrant.value, 26903812.05);
assert.equal(ayacucho.approvedGrant.currency, "ARS");
assert.equal(ayacucho.approvedGrant.nominalYear, 2022);
assert.match(ayacucho.approvedGrant.note, /no está actualizado por inflación/i);
assert.ok(ayacucho.finalVerifiedWorks.includes("Construcción de cordón cuneta"));
assert.ok(ayacucho.finalVerifiedWorks.includes("Instalación de luminarias LED"));
assert.ok(ayacucho.finalVerifiedWorks.includes("Colocación de asfalto de alto tránsito en la entrada del agrupamiento industrial"));
assert.ok(ayacucho.milestones.some(item => item.date === "2024-10-15" && /finalización/i.test(item.detail)));
assert.ok(ayacucho.milestones.some(item => item.date === "2025-03-10" && /cumplidos/i.test(item.detail)));
assert.equal(ayacucho.verification.status, "verified");
assert.equal(ayacucho.verification.checkedAt, "2026-11-30");
assert.equal(ayacucho.sourceIds.length, 3);
for (const sourceId of ayacucho.sourceIds) assert.ok(data.sources.some(item => item.id === sourceId), "Fuente de Ayacucho sin correspondencia: " + sourceId);
assert.equal(data.sources.find(item => item.id === "arriba-parques-ayacucho-approval-746-2022").url, "https://normas.gba.gob.ar/ar-b/resolucion/2022/746/333061");
assert.equal(data.sources.find(item => item.id === "arriba-parques-ayacucho-closure-72-2025").url, "https://normas.gba.gob.ar/ar-b/resolucion/2025/72/497902");
assert.equal(data.sources.find(item => item.id === "arriba-parques-ayacucho-closure-72-2025-pdf").url, "https://normas.gba.gob.ar/documentos/0ZYG7yHq.pdf");

const miramar = documentedCases.find(item => item.id === "arriba-parques-miramar-second-installment-authorized-2024");
assert.ok(miramar, "Falta el caso documentado de Miramar.");
assert.equal(miramar.programId, "arriba-parques");
assert.equal(miramar.name, "Sector Industrial Planificado Miramar");
assert.equal(miramar.municipality, "General Alvarado");
assert.equal(miramar.province, "Buenos Aires");
assert.equal(miramar.scope, "municipal");
assert.equal(miramar.status, "second-installment-authorized");
assert.equal(miramar.approvedGrant.value, 20860000);
assert.equal(miramar.approvedGrant.currency, "ARS");
assert.equal(miramar.approvedGrant.nominalYear, 2022);
assert.equal(miramar.financialStages.length, 2);
assert.equal(miramar.financialStages[0].value, 14602000);
assert.equal(miramar.financialStages[0].status, "rendition-submitted");
assert.equal(miramar.financialStages[1].value, 6258000);
assert.equal(miramar.financialStages[1].status, "payment-authorized");
assert.match(miramar.financialStages[1].note, /no prueba que la transferencia bancaria se haya concretado/i);
assert.deepEqual(miramar.plannedWorks, ["Cerco perimetral", "Cordón perimetral", "Portón de acceso"]);
assert.deepEqual(miramar.finalVerifiedWorks, []);
assert.ok(miramar.milestones.some(item => item.date === "2022-11-03"));
assert.ok(miramar.milestones.some(item => item.date === "2024-09-04" && /segunda etapa autorizada/i.test(item.label)));
assert.equal(miramar.verification.status, "verified");
assert.equal(miramar.verification.checkedAt, "2026-11-30");
assert.equal(miramar.sourceIds.length, 2);
for (const sourceId of miramar.sourceIds) assert.ok(data.sources.some(item => item.id === sourceId), "Fuente de Miramar sin correspondencia: " + sourceId);
assert.equal(data.sources.find(item => item.id === "resolucion-general-alvarado-arriba-parques-343-2024").url, "https://normas.gba.gob.ar/ar-b/resolucion/2024/343/457638");
assert.equal(data.sources.find(item => item.id === "resolucion-general-alvarado-arriba-parques-343-2024-pdf").url, "https://normas.gba.gob.ar/documentos/BlWeevhY.pdf");
assert.ok(miramar.cautions.some(item => /no se verificó el acreditamiento bancario/i.test(item)));

assert.ok(html.includes("documentedCases.map(documentedCase=>"));
assert.ok(html.includes("industrial-case-entry"));
assert.ok(!html.includes('>14/07/2026</strong>'));
assert.ok(!html.includes('>18/09/2026</strong>'));

assert.ok(data.sources.every(item => new URL(item.url).protocol === "https:"));
assert.equal(new Set(data.sources.map(item => item.id)).size, data.sources.length);
assert.equal(new Set(data.sources.map(item => item.url)).size, data.sources.length);
assert.ok(html.includes('id="arriba-parques-case"'), "Falta el contenedor del caso documentado.");
for (const token of ["documentedCases", "finalVerifiedWorks", "financialStages", "plannedWorks", "factsHtml", "Alcance de obra informado", "caseRoot.hidden=false", "industrial-case-facts", "industrial-case-body", "escapeHtml(item.detail)", "safeUrl(item.url)"]) {
  assert.ok(html.includes(token), "Falta el renderizado trazable del caso: " + token);
}
assert.ok(html.includes("@media(max-width:620px){.industrial-case"));


const municipalEvidence = data.municipalEvidence;
assert.ok(Array.isArray(municipalEvidence), "Falta la evidencia industrial municipal.");
assert.equal(municipalEvidence.length, 2, "Se esperan dos registros municipales independientes del catálogo Arriba Parques.");
assert.equal(new Set(municipalEvidence.map(item => item.id)).size, municipalEvidence.length);
const municipalityIndex = new Map(territories.sections.flatMap(section => section.municipalities.map(item => [item.name, {districtCode:item.districtCode, section:section.name}])));
for (const record of municipalEvidence) {
  assert.ok(record.id && record.name && record.municipality);
  assert.ok(["operational","framework-approved"].includes(record.status));
  assert.equal(record.verification.status, "verified");
  assert.equal(record.verification.checkedAt, "2026-12-01");
  assert.match(record.documentDate, /^\\d{4}-\\d{2}-\\d{2}$/);
  assert.ok(record.documentDate <= data.updatedAt);
  assert.equal(record.availabilityStatus, "not-confirmed");
  assert.deepEqual(
    {districtCode:record.districtCode, section:record.electoralSection},
    municipalityIndex.get(record.municipality),
    "Código de distrito o sección no coincide con pba-territories.json para " + record.municipality
  );
  assert.ok(record.sourceIds.length > 0);
  for (const sourceId of record.sourceIds) assert.ok(data.sources.some(item => item.id === sourceId), "Fuente municipal sin correspondencia: " + sourceId);
}
const sanVicenteEvidence = municipalEvidence.find(item => item.id === "san-vicente-industrial-park-operating-2026");
assert.ok(sanVicenteEvidence);
assert.equal(sanVicenteEvidence.municipality, "San Vicente");
assert.equal(sanVicenteEvidence.districtCode, "109");
assert.equal(sanVicenteEvidence.electoralSection, "Tercera");
assert.equal(sanVicenteEvidence.status, "operational");
assert.equal(sanVicenteEvidence.promulgatedAt, "2026-04-20");
assert.match(sanVicenteEvidence.verification.scope, /no se verificaron ocupación actual/i);
assert.ok(sanVicenteEvidence.limitations.some(item => /no informa cantidad de empresas/i.test(item)));
assert.equal(data.sources.find(item => item.id === "sibom-san-vicente-ordenanza-5580-2026").url, "https://sibom.slyt.gba.gob.ar/bulletins/14967/contents/2387987");
const generalBelgranoEvidence = municipalEvidence.find(item => item.id === "general-belgrano-sipla-concession-framework-2026");
assert.ok(generalBelgranoEvidence);
assert.equal(generalBelgranoEvidence.municipality, "General Belgrano");
assert.equal(generalBelgranoEvidence.districtCode, "042");
assert.equal(generalBelgranoEvidence.electoralSection, "Quinta");
assert.equal(generalBelgranoEvidence.status, "framework-approved");
assert.match(generalBelgranoEvidence.summary, /convocatoria pública/i);
assert.match(generalBelgranoEvidence.verification.scope, /no como convocatoria abierta/i);
assert.ok(generalBelgranoEvidence.limitations.some(item => /no publica fecha de convocatoria/i.test(item)));
assert.equal(data.sources.find(item => item.id === "sibom-general-belgrano-ordenanza-64-2026").url, "https://sibom.slyt.gba.gob.ar/bulletins/16125/contents/2474459");
for (const id of ["pba-municipal-industrial-evidence","pba-municipal-industrial-evidence-title","pba-municipal-industrial-evidence-list"]) {
  assert.ok(html.includes('id="' + id + '"'), "Falta el panel de evidencia municipal: " + id);
}
assert.ok(html.includes("function renderPbaMunicipalIndustrialEvidence(data)"));
assert.ok(html.includes("renderPbaMunicipalIndustrialEvidence(data);"));
assert.ok(html.includes("escapeHtml(record.summary||"));
assert.ok(html.includes("safeUrl(source.url)"));

const rendererStart = html.indexOf("function renderPbaMunicipalIndustrialEvidence(data){");
const rendererEnd = html.indexOf("\nasync function loadPbaIndustrialIntelligence", rendererStart);
assert.ok(rendererStart >= 0 && rendererEnd > rendererStart, "Falta el renderizador de evidencia industrial municipal.");
const evidenceListRoot = {innerHTML:""};
const evidencePanel = {hidden:true};
const renderEvidence = vm.runInNewContext("(" + html.slice(rendererStart, rendererEnd) + ")", {
  document: {getElementById(id) => id === "pba-municipal-industrial-evidence" ? evidencePanel : id === "pba-municipal-industrial-evidence-list" ? evidenceListRoot : null},
  escapeHtml: value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]),
  safeUrl: value => { try { const url = new URL(value); return url.protocol === "https:" ? url.href : "#"; } catch { return "#"; } }
});
renderEvidence(data);
assert.equal(evidencePanel.hidden, false);
assert.ok(evidenceListRoot.innerHTML.includes("San Vicente"));
assert.ok(evidenceListRoot.innerHTML.includes("General Belgrano"));
assert.ok(evidenceListRoot.innerHTML.includes("Disponibilidad comercial de parcelas: no confirmada"));
const unsafeData = JSON.parse(JSON.stringify(data));
unsafeData.municipalEvidence[0].name = "<img src=x>";
unsafeData.municipalEvidence[0].summary = "<script>alert(1)</script>";
unsafeData.sources.find(item => item.id === "sibom-san-vicente-ordenanza-5580-2026").name = "<img src=x>";
unsafeData.sources.find(item => item.id === "sibom-san-vicente-ordenanza-5580-2026").url = "javascript:alert(1)";
renderEvidence(unsafeData);
assert.ok(!evidenceListRoot.innerHTML.includes("<img"));
assert.ok(!evidenceListRoot.innerHTML.includes("<script"));
assert.ok(!evidenceListRoot.innerHTML.includes("javascript:"));

console.log("IA Finder industrial: cifras trazables, discrepancia histórica, Arriba Parques, vigencia desconocida y fuentes validadas.");
