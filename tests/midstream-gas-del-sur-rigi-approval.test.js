"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const id = "midstream-gas-del-sur-polyduto-tratayen-bahia-blanca-rigi-2026";
const record = catalog.opportunities.find(item => item.id === id);

assert.ok(record, "Debe incorporarse el proyecto interprovincial de Midstream de Gas del Sur.");
assert.equal(catalog.opportunities.length, 182);
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === record.sourceUrl).length, 1);
assert.equal(record.recordType, "investment_project");
assert.equal(record.scope, "national");
assert.equal(record.jurisdiction, null, "Un corredor que cruza dos provincias no debe asignarse a una sola jurisdicción.");
assert.equal(record.jurisdictionLabel, "Neuquén · Buenos Aires");
assert.equal(record.stage, "under_construction");
assert.equal(record.stageLabel, "En construcción según cronograma declarado en el plan aprobado");
assert.equal(record.opportunityStatus, "unknown", "La adhesión al RIGI no es una convocatoria abierta para proveedores.");
assert.deepEqual(record.amount, {
  value: 1849581183.36,
  currency: "USD",
  basis: "Inversión total en activos computables declarada por Midstream de Gas del Sur S.A. en el plan aprobado por la Resolución 1976/2026; no equivale a desembolsos ejecutados."
});
assert.equal(record.sourceName, "Boletín Oficial de la República Argentina — Resolución 1976/2026 (Primera Sección, edición 36.032)");
assert.equal(record.sourceUrl, "https://www.boletinoficial.gob.ar/detalleAviso/primera/350287/20261113");
assert.equal(record.sourcePublishedAt, "2026-11-13");
assert.equal(record.validFrom, null);
assert.equal(record.validUntil, null, "El proyecto no debe recibir una ventana de convocatoria inventada.");
assert.match(record.period, /14\/10\/2026/);
assert.match(record.period, /inicio de construcción en mayo de 2026/);
assert.match(record.period, /no una inspección independiente/);
assert.equal(record.verification.checkedAt, "2026-11-30");
assert.match(record.period, /499\.351\.994/);
assert.match(record.period, /606\.974\.509/);
assert.match(record.period, /31\/07\/2027/);
assert.match(record.description, /577 km y 20 pulgadas/);
assert.match(record.description, /90\.000 barriles diarios/);
assert.match(record.description, /tres ductos de transferencia de 16 km/);
assert.match(record.description, /USD 1\.849\.581\.183,36/);
assert.match(record.description, /predominantemente para exportación/);
assert.match(record.territorialRelevance, /Neuquén/);
assert.match(record.territorialRelevance, /Bahía Blanca/);
assert.match(record.verification.scope, /no equivale a verificación física independiente/);
assert.match(record.verification.scope, /No se verificaron FID, desembolsos/);
assert.ok(record.relatedSources.some(source => source.url === "https://www.argentina.gob.ar/normativa/nacional/norma-432183"));

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const filters = {
  query: "",
  scope: "national",
  sector: "all",
  jurisdiction: "Neuquén · Buenos Aires",
  stage: "under_construction",
  status: "unknown"
};
assert.deepEqual(Array.from(filter([record], filters)).map(item => item.id), [id]);
assert.equal(filter([record], { ...filters, jurisdiction: "Nacional" }).length, 0);
assert.equal(filter([record], { ...filters, status: "open" }).length, 0);
assert.equal(filter([record], { ...filters, stage: "under_construction" }).length, 1);
assert.equal(filter([record], { ...filters, stage: "approved" }).length, 0);
assert.equal(filter([record], { ...filters, query: "Bahía Blanca" }).length, 1);

assert.ok(page.includes('id="investment-total-count">182</strong>'));
assert.ok(page.includes('const jurisdiction=opportunity.jurisdictionLabel||(opportunity.scope==="national"?"Nacional":(opportunity.jurisdiction||""));'));
assert.ok(page.includes('const jurisdictions=[...new Set(investmentOpportunities.map(item=>item.jurisdictionLabel||(item.scope==="national"?"Nacional":item.jurisdiction)).filter(Boolean))]'));
assert.ok(page.includes('<div><strong>Localización</strong><span>'));
assert.ok(page.includes("opportunity.territorialRelevance"));
assert.ok(page.includes('id="investment-territorial-context"'));

const stageStart = page.indexOf("function investmentStageLabel(stage){");
const stageEnd = page.indexOf("\nfunction investmentStatusLabel", stageStart);
assert.ok(stageStart >= 0 && stageEnd > stageStart, "Debe existir el mapeo de etapas.");
const stageLabel = vm.runInNewContext("(" + page.slice(stageStart, stageEnd) + ")");
assert.equal(stageLabel("approved"), "Aprobado por RIGI / PEELP");
assert.equal(stageLabel("under_construction"), "En construcción");

const inline = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);

console.log("Midstream de Gas del Sur: aprobación RIGI, corredor interprovincial, monto, cronograma, filtros y trazabilidad validados.");
