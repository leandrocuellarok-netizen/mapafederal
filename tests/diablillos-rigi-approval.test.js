"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "diablillos-pacific-rim-gold-silver-rigi-2026";
const sourceUrl = "https://www.boletinoficial.gob.ar/detalleAviso/primera/341756/20260511";
const record = catalog.opportunities.find(item => item.id === id);

assert.ok(record, "Debe incorporarse Diablillos como proyecto RIGI interprovincial.");
assert.equal(catalog.schemaVersion, 2);
assert.equal(catalog.updatedAt, "2026-12-04");
assert.equal(catalog.opportunities.length, 187);
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, 187);
assert.equal(record.recordType, "investment_project");
assert.equal(record.scope, "national");
assert.equal(record.jurisdiction, null, "El proyecto no debe atribuirse a una sola provincia.");
assert.equal(record.jurisdictionLabel, "Salta · Catamarca");
assert.equal(record.stage, "approved", "La Resolución 562/2026 aprueba la adhesión; no acredita avance físico.");
assert.match(record.stageLabel, /avance físico no verificado/i);
assert.equal(record.opportunityStatus, "unknown", "La aprobación RIGI no es una convocatoria comercial.");
assert.deepEqual(record.amount, {
  value: 481700000,
  currency: "USD",
  basis: "Inversión total en activos computables declarada en el plan aprobado por la Resolución 562/2026; no equivale a desembolsos ejecutados ni a capital abierto a terceros."
});
assert.equal(record.sourceName, "Boletín Oficial de la República Argentina — Ministerio de Economía, Resolución 562/2026 (Primera Sección)");
assert.equal(record.sourceUrl, sourceUrl);
assert.equal(record.sourcePublishedAt, "2026-05-11");
assert.equal(record.validFrom, "2026-05-11");
assert.equal(record.validUntil, null);
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-12-01");
assert.match(record.period, /26\/02\/2026/);
assert.match(record.period, /07\/05\/2026/);
assert.match(record.period, /481\.700\.000/);
assert.match(record.period, /98\.500\.000/);
assert.match(record.period, /253\.900\.000/);
assert.match(record.period, /352\.400\.000/);
assert.match(record.period, /55%/);
assert.match(record.period, /30\/11\/2027/);
assert.match(record.description, /15 concesiones mineras/);
assert.match(record.description, /3\.150\.000 toneladas por año/);
assert.match(record.description, /55% no acredita compras, contratos ni adjudicaciones/);
assert.match(record.description, /no se verificó avance físico/);
assert.match(record.territorialRelevance, /Los Andes \(Salta\)/);
assert.match(record.territorialRelevance, /Antofagasta de la Sierra \(Catamarca\)/);
assert.match(record.territorialRelevance, /ni constituye una convocatoria vigente/);
assert.match(record.verification.scope, /No se verificaron inicio físico de obras, desembolsos/);
assert.match(record.verification.scope, /no a ejecución física ni a disponibilidad comercial/);

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const filters = {
  query: "Diablillos",
  scope: "national",
  sector: record.sector,
  jurisdiction: "Salta · Catamarca",
  stage: "approved",
  status: "unknown"
};
assert.deepEqual(Array.from(filter([record], filters)).map(item => item.id), [id]);
assert.equal(filter([record], { ...filters, jurisdiction: "Nacional" }).length, 0);
assert.equal(filter([record], { ...filters, status: "open" }).length, 0);
assert.equal(filter([record], { ...filters, stage: "under_construction" }).length, 0);
assert.equal(filter([record], { ...filters, query: "3.150.000 toneladas" }).length, 1);

const table = toExportTable([record], catalog);
const col = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][col("ID")], id);
assert.equal(table.rows[0][col("Tipo de registro")], "investment_project");
assert.equal(table.rows[0][col("Alcance")], "national");
assert.equal(table.rows[0][col("Jurisdicción")], "Nacional");
assert.equal(table.rows[0][col("Etapa")], "approved");
assert.equal(table.rows[0][col("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][col("Monto publicado")], 481700000);
assert.equal(table.rows[0][col("Moneda")], "USD");
assert.equal(table.rows[0][col("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][col("Fecha de publicación de la fuente")], "2026-05-11");
assert.equal(table.rows[0][col("Fecha de verificación")], "2026-12-01");

const inline = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);

assert.ok(page.includes('id="investment-total-count">187</strong>'));
assert.ok(page.includes('document.getElementById("investment-total-count").textContent=investmentOpportunities.length'));

console.log("Diablillos: aprobación RIGI, inversión declarada, jurisdicción interprovincial, cronograma, proveedores locales, filtros y exportación trazable validados.");
