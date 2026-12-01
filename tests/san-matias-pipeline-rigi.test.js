"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "san-matias-pipeline-gasoducto-tratayen-san-antonio-oeste-rigi-2026";
const sourceUrl = "https://www.boletinoficial.gob.ar/detalleAviso/primera/343613/20260626";
const record = catalog.opportunities.find(item => item.id === id);

assert.ok(record, "Debe incorporarse el gasoducto San Matías Pipeline como proyecto interprovincial.");
assert.equal(catalog.schemaVersion, 2);
assert.equal(catalog.updatedAt, "2026-11-30");
assert.equal(catalog.opportunities.length, 184);
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);

assert.equal(record.recordType, "investment_project");
assert.equal(record.scope, "national");
assert.equal(record.jurisdiction, null, "El corredor no debe asignarse a una sola provincia.");
assert.equal(record.jurisdictionLabel, "Neuquén · Río Negro");
assert.equal(record.stage, "under_construction");
assert.equal(record.stageLabel, "En construcción · soldaduras documentadas por el Gobierno de Río Negro (06/11/2026)");
assert.equal(record.opportunityStatus, "unknown", "El proyecto en obra no acredita una convocatoria abierta de proveedores.");
assert.deepEqual(record.amount, {
  value: 1300000000,
  currency: "USD",
  basis: "Inversión total declarada por San Matías Pipeline S.A. en el plan aprobado por la Resolución 873/2026; no equivale a desembolsos ejecutados, activos computables totales ni capital abierto a terceros."
});
assert.equal(record.validFrom, "2026-06-26");
assert.equal(record.validUntil, null);
assert.equal(record.sourceName, "Boletín Oficial de la República Argentina — Ministerio de Economía, Resolución 873/2026 (Primera Sección, edición 35.938)");
assert.equal(record.sourceUrl, sourceUrl);
assert.equal(record.sourcePublishedAt, "2026-06-26");
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-11-30");

assert.match(record.period, /adhesión al RIGI: 01\/06\/2026/);
assert.match(record.period, /30\/06\/2026/);
assert.match(record.period, /01\/05\/2028/);
assert.match(record.period, /USD 454 millones/);
assert.match(record.period, /USD 501 millones/);
assert.match(record.period, /31\/05\/2027/);
assert.match(record.period, /480 km y 27 millones/);
assert.match(record.period, /472 km/);
assert.match(record.period, /27,7 millones/);

assert.match(record.description, /USD 1\.300 millones/);
assert.match(record.description, /60\.000 HP/);
assert.match(record.description, /mínimo del 20%/);
assert.match(record.description, /170 trabajadores rionegrinos activos/);
assert.match(record.description, /92 empresas provinciales contratadas/);
assert.match(record.description, /no debe confundirse ni sumarse automáticamente/);
assert.match(record.territorialRelevance, /no una convocatoria vigente/);
assert.match(record.verification.scope, /No se verificaron desembolsos completos/);
assert.match(record.verification.scope, /convocatoria abierta/);

assert.ok(record.relatedSources.some(source => source.url === "https://gobierno.rionegro.gov.ar/articulo/62718/weretilneck-recorrio-con-sesa-el-frente-de-soldadura-del-gasoducto-san-matias-pipeline"));
assert.ok(record.relatedSources.some(source => source.url === "https://rionegro.gov.ar/articulo/61941/san-matias-pipeline-inicia-el-traslado-de-canos-y-las-excavaciones"));
assert.equal(new Set(record.relatedSources.map(source => source.url)).size, record.relatedSources.length);
for (const source of record.relatedSources) assert.match(source.url, /^https:\/\//);
assert.equal(record.milestones.length, 3);
assert.deepEqual(record.milestones.map(item => item.date), ["2026-06-26", "2026-10-05", "2026-11-06"]);
for (const milestone of record.milestones) {
  assert.match(milestone.sourceUrl, /^https:\/\//);
  assert.ok(milestone.title && milestone.description);
}

const argentinaLng = catalog.opportunities.find(item => item.id === "argentina-lng-ypf-eni-xrg-rigi-2026");
assert.ok(argentinaLng, "Debe conservarse el proyecto Argentina LNG.");
assert.notEqual(argentinaLng.sourceUrl, record.sourceUrl);
assert.notEqual(argentinaLng.id, record.id);
assert.match(record.description, /Resolución 2027\/2026/);

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const filters = {
  query: "San Matías",
  scope: "national",
  sector: record.sector,
  jurisdiction: "Neuquén · Río Negro",
  stage: "under_construction",
  status: "unknown"
};
assert.deepEqual(Array.from(filter([record], filters)).map(item => item.id), [id]);
assert.equal(filter([record], { ...filters, status: "open" }).length, 0);
assert.equal(filter([record], { ...filters, stage: "approved" }).length, 0);
assert.equal(filter([record], { ...filters, jurisdiction: "Nacional" }).length, 0);
assert.equal(filter([record], { ...filters, query: "92 empresas" }).length, 1);

const table = toExportTable([record], catalog);
const col = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][col("ID")], id);
assert.equal(table.rows[0][col("Tipo de registro")], "investment_project");
assert.equal(table.rows[0][col("Alcance")], "national");
assert.equal(table.rows[0][col("Jurisdicción")], "Nacional");
assert.equal(table.rows[0][col("Etapa")], "under_construction");
assert.equal(table.rows[0][col("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][col("Monto publicado")], 1300000000);
assert.equal(table.rows[0][col("Moneda")], "USD");
assert.equal(table.rows[0][col("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][col("Fecha de publicación de la fuente")], "2026-06-26");
assert.equal(table.rows[0][col("Fecha de verificación")], "2026-11-30");

assert.ok(page.includes('id="investment-total-count">184</strong>'));
assert.ok(page.includes('document.getElementById("investment-total-count").textContent=investmentOpportunities.length'));
assert.ok(page.includes("const jurisdiction=opportunity.jurisdictionLabel||(opportunity.scope===\"national\"?\"Nacional\":(opportunity.jurisdiction||\"No informada\"));"));
const inline = [...page.matchAll(/<script([^>]*)>([\\s\\S]*?)<\\/script>/gi)]
  .filter(match => !/application\\/ld\\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);

console.log("San Matías Pipeline: aprobación RIGI, obra documentada, empleo y proveedores reportados, trazabilidad interprovincial, filtros y exportación validados.");
