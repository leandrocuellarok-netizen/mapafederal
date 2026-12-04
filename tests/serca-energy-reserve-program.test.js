"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "serca-reserva-confiabilidad-adicional-2026";
const sourceUrl = "https://www.boletinoficial.gob.ar/detalleAviso/primera/350903/20261127";
const record = catalog.opportunities.find(item => item.id === id);

assert.ok(record, "Debe incorporarse el procedimiento SerCA como programa nacional.");
assert.equal(catalog.schemaVersion, 2);
assert.equal(catalog.updatedAt, "2026-12-04");
assert.equal(catalog.opportunities.length, 187);
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);

assert.equal(record.recordType, "public_program");
assert.equal(record.scope, "national");
assert.equal(record.jurisdiction, null);
assert.equal(record.stage, "announced");
assert.equal(record.stageLabel, "Procedimiento aprobado; convocatorias específicas pendientes");
assert.equal(record.opportunityStatus, "unknown", "El procedimiento no equivale a una convocatoria abierta.");
assert.equal(record.amount, null, "La referencia de remuneración por MW-mes no es un monto de inversión.");
assert.equal(record.validFrom, "2026-11-27");
assert.equal(record.validUntil, null);
assert.equal(record.sourceName, "Boletín Oficial de la República Argentina — Secretaría de Energía, Resolución 325/2026 (Primera Sección, edición 36.041)");
assert.equal(record.sourceUrl, sourceUrl);
assert.equal(record.sourcePublishedAt, "2026-11-27");
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-11-30");
assert.match(record.sector, /BESS/);
assert.match(record.period, /USD 9\.000\/MW-mes/);
assert.match(record.period, /hasta 15 años/);
assert.match(record.period, /no fija una fecha para la primera convocatoria/);
assert.match(record.period, /deleg[aá] la frecuencia a la autoridad convocante/i);
assert.match(record.description, /Resolución SE 325\/2026/);
assert.match(record.description, /habilitación comercial posterior al 01\/01\/2025/);
assert.match(record.description, /USD 9\.000 por MW-mes disponible/);
assert.match(record.description, /no se presenta como licitación abierta/);
assert.match(record.territorialRelevance, /nodos y regiones/);
assert.match(record.verification.scope, /27\/11\/2026/);
assert.match(record.verification.scope, /No se verificaron convocatoria abierta/);
assert.ok(record.relatedSources.some(source => source.url === "https://www.argentina.gob.ar/node/522651"));
assert.ok(record.relatedSources.some(source => source.url === "https://www.argentina.gob.ar/normativa/nacional/norma-432676/texto"));

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const filters = {
  query: "SerCA",
  scope: "national",
  sector: record.sector,
  jurisdiction: "Nacional",
  stage: "announced",
  status: "unknown"
};
assert.deepEqual(Array.from(filter([record], filters)).map(item => item.id), [id]);
assert.equal(filter([record], { ...filters, status: "open" }).length, 0);
assert.equal(filter([record], { ...filters, stage: "approved" }).length, 0);
assert.equal(filter([record], { ...filters, query: "BESS" }).length, 1);

const table = toExportTable([record], catalog);
const col = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][col("ID")], id);
assert.equal(table.rows[0][col("Tipo de registro")], "public_program");
assert.equal(table.rows[0][col("Alcance")], "national");
assert.equal(table.rows[0][col("Jurisdicción")], "Nacional");
assert.equal(table.rows[0][col("Etapa")], "announced");
assert.equal(table.rows[0][col("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][col("Monto publicado")], "");
assert.equal(table.rows[0][col("Fecha de publicación de la fuente")], "2026-11-27");
assert.equal(table.rows[0][col("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][col("Fecha de verificación")], "2026-11-30");

assert.ok(page.includes('id="investment-total-count">187</strong>'));
assert.ok(page.includes('document.getElementById("investment-total-count").textContent=investmentOpportunities.length'));
const inline = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);

console.log("SerCA: procedimiento oficial, tecnologías, remuneración de referencia, plazo, estado no abierto, filtros, exportación y trazabilidad validados.");
