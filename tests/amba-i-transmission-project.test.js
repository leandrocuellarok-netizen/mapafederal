"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "amba-i-transmision-electrica-concesion-2026";
const sourceUrl = "https://www.boletinoficial.gob.ar/detalleAviso/primera/350615/20261120";
const normativeUrl = "https://www.argentina.gob.ar/normativa/nacional/norma-432434/texto";
const record = catalog.opportunities.find(item => item.id === id);

assert.ok(record, "Debe incorporarse AMBA I como proyecto de infraestructura de transmisión.");
assert.equal(catalog.schemaVersion, 2);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunities.length, 187);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, 187);
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1);
assert.equal(record.recordType, "investment_project");
assert.equal(record.scope, "national");
assert.equal(record.jurisdiction, null);
assert.equal(record.jurisdictionLabel, "Buenos Aires · AMBA");
assert.equal(record.stage, "announced", "La tarifa calculada y la prioridad declarada no acreditan adjudicación ni inicio de obra.");
assert.match(record.stageLabel, /audiencia pública convocada/i);
assert.match(record.stageLabel, /adjudicación no verificados/i);
assert.equal(record.opportunityStatus, "unknown", "La audiencia pública no es una convocatoria de proveedores.");
assert.deepEqual(record.amount, {
  value: 798653187,
  currency: "USD",
  basis: "CAPEX de referencia adoptado por ENReGE para calcular la Tarifa COP máxima; incluye supervisión de la transportista y excluye la adquisición anticipada de equipamientos y el aporte financiero adicional de USD 55.000.000. No es monto adjudicado, desembolsado ni costo total del proyecto; no debe confundirse con la Tarifa COP máxima."
});
assert.equal(record.sourceUrl, sourceUrl);
assert.equal(record.sourcePublishedAt, "2026-11-20");
assert.equal(record.validFrom, "2026-11-20");
assert.equal(record.validUntil, null);
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-12-01");
assert.ok(record.verification.scope.includes("no es una resolución de adhesión"));
assert.ok(record.description.includes("USD 1.666.783.563"));
assert.ok(record.description.includes("no el CAPEX"));
assert.ok(record.description.includes("ARS 33.727.151.987"));
assert.ok(record.description.includes("34-0003-LPU26"));
assert.ok(record.description.includes("no para proveedores"));
assert.match(record.period, /01\/12\/2026/);
assert.match(record.period, /13\/12\/2026/);
assert.match(record.period, /16\/12\/2026/);
assert.match(record.period, /01\/03\/2031/);
assert.match(record.period, /52 meses/);
assert.match(record.period, /84 meses por lote/);
assert.match(record.description, /84 meses por lote/);
assert.ok(record.territorialRelevance.includes("ET Plomer"));
assert.ok(record.territorialRelevance.includes("no una convocatoria ni una adjudicación"));
assert.equal(record.relatedSources.length, 1);
assert.equal(record.relatedSources[0].url, normativeUrl);
assert.equal(record.milestones.length, 2);
assert.equal(record.milestones[1].date, "2026-12-16");
assert.equal(record.milestones[1].reportedAt, "2026-12-01");
assert.ok(record.milestones[1].description.includes("no inscripción de proveedores"));

const ids = new Set(catalog.opportunities.map(item => item.id));
assert.equal(ids.size, catalog.opportunities.length, "No debe haber IDs duplicados.");
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1, "La fuente primaria de AMBA I debe ser única; otras oportunidades pueden compartir una misma edición oficial.");
for (const url of [record.sourceUrl, ...record.relatedSources.map(item => item.url), ...record.milestones.map(item => item.sourceUrl)]) {
  assert.match(url, /^https:\/\//);
}

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const filtered = filter(catalog.opportunities, {
  query: "AMBA I",
  scope: "national",
  sector: record.sector,
  jurisdiction: "Buenos Aires · AMBA",
  stage: "announced",
  status: "unknown"
});
assert.deepEqual(Array.from(filtered).map(item => item.id), [id]);
assert.equal(filter([record], { query: "AMBA I", scope: "national", sector: "all", jurisdiction: "Nacional", stage: "announced", status: "unknown" }).length, 0);

const table = toExportTable([record], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][column("ID")], id);
assert.equal(table.rows[0][column("Tipo de registro")], "investment_project");
assert.equal(table.rows[0][column("Alcance")], "national");
assert.equal(table.rows[0][column("Jurisdicción")], "Nacional");
assert.equal(table.rows[0][column("Ubicación")], record.location);
assert.equal(table.rows[0][column("Etapa")], "announced");
assert.equal(table.rows[0][column("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][column("Monto publicado")], 798653187);
assert.equal(table.rows[0][column("Moneda")], "USD");
assert.equal(table.rows[0][column("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][column("Fecha de publicación de la fuente")], "2026-11-20");
assert.equal(table.rows[0][column("Fecha de verificación")], "2026-12-01");
assert.ok(table.rows[0][column("Base del monto")].includes("no debe confundirse"));

const summaryStart = page.indexOf("function buildInvestmentExecutiveSummary(records,asOf){");
const summaryEnd = page.indexOf("\nfunction renderInvestmentExecutiveSummary", summaryStart);
assert.ok(summaryStart >= 0 && summaryEnd > summaryStart);
const buildSummary = vm.runInNewContext("(" + page.slice(summaryStart, summaryEnd) + ")");
const summary = buildSummary(catalog.opportunities, catalog.updatedAt);
assert.equal(summary.total, 187);
assert.equal(summary.stages.announced, 160);
assert.equal(summary.stages.approved, 5);
assert.equal(summary.availability.unknown, 64);
assert.equal(summary.availability.open, 112);
assert.equal(summary.availability.closed, 11);
assert.equal(summary.deadlineElapsed, 14);
assert.equal(summary.deadlineElapsedUnknown, 4);

assert.ok(page.includes('id="investment-total-count">187</strong>'));
assert.ok(page.includes('document.getElementById("investment-total-count").textContent=investmentOpportunities.length'));
const inlineScripts = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
assert.ok(inlineScripts.length > 0);
for (const code of inlineScripts) new Function(code);

console.log("AMBA I: CAPEX separado de tarifas, estado prelicitatorio, audiencia, jurisdicción, filtros, CSV, resumen ejecutivo y trazabilidad verificados.");
