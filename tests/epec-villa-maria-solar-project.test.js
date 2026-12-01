"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "epec-psfv-villa-maria-arroyo-cabral-3mw-2026";
const sourceUrl = "https://www.argentina.gob.ar/sites/default/files/2026/11/996.-_rs-2026-114860887-apn-directorio_enrege.pdf";
const articleUrl = "https://www.argentina.gob.ar/noticias/resolucion-enrege-no-9962026-solicitud-de-acceso-la-capacidad-de-transporte-de-energia";
const record = catalog.opportunities.find(item => item.id === id);

assert.ok(record, "Debe incorporarse el PSFV Villa María de EPEC con su relocalización y estado de acceso.");
assert.equal(catalog.schemaVersion, 2);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunities.length, 187);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, 187);
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1);
assert.equal(record.recordType, "investment_project");
assert.equal(record.scope, "provincial");
assert.equal(record.jurisdiction, "Córdoba");
assert.equal(record.jurisdictionLabel, "Córdoba · General San Martín");
assert.match(record.location, /Arroyo Cabral/);
assert.match(record.location, /33 kV/);
assert.equal(record.stage, "under_evaluation");
assert.match(record.stageLabel, /plazo de oposición pendiente/i);
assert.equal(record.opportunityStatus, "unknown");
assert.equal(record.amount, null);
assert.equal(record.validFrom, null);
assert.equal(record.validUntil, null);
assert.equal(record.sourceUrl, sourceUrl);
assert.equal(record.sourcePublishedAt, "2026-11-30");
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-12-01");
assert.match(record.description, /3 MW/);
assert.match(record.description, /28 km/);
assert.match(record.description, /no concede inmediatamente el acceso/i);
assert.match(record.verification.scope, /No se verificaron la última publicación/i);
assert.equal(record.relatedSources.length, 1);
assert.equal(record.relatedSources[0].url, articleUrl);
assert.deepEqual(record.milestones.map(item => item.date), ["2023-08-23", "2026-01-14", "2026-08-11", "2026-11-30"]);

const ids = new Set(catalog.opportunities.map(item => item.id));
assert.equal(ids.size, catalog.opportunities.length, "El catálogo federal no debe duplicar IDs.");
for (const url of [record.sourceUrl, ...record.relatedSources.map(item => item.url), ...record.milestones.map(item => item.sourceUrl)]) {
  assert.match(url, /^https:\/\//);
}

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const filtered = filter(catalog.opportunities, {
  query: "Villa María Arroyo Cabral",
  scope: "provincial",
  sector: record.sector,
  jurisdiction: "Córdoba · General San Martín",
  stage: "under_evaluation",
  status: "unknown"
});
assert.deepEqual(Array.from(filtered).map(item => item.id), [id]);

const table = toExportTable([record], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][column("ID")], id);
assert.equal(table.rows[0][column("Etapa")], "under_evaluation");
assert.equal(table.rows[0][column("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][column("Monto publicado")], "");
assert.equal(table.rows[0][column("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][column("Fecha de publicación de la fuente")], "2026-11-30");
assert.equal(table.rows[0][column("Fecha de verificación")], "2026-12-01");
assert.ok(table.rows[0][column("Fuentes complementarias")].includes(articleUrl));
assert.ok(page.includes('id="investment-total-count">187</strong>'));

const inlineScripts = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inlineScripts) new Function(code);

console.log("EPEC Villa María: 3 MW, relocalización, etapa de acceso en evaluación, filtros, CSV y trazabilidad verificados.");
