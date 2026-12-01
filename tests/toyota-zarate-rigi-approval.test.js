"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const record = catalog.opportunities.find(item => item.id === "toyota-zarate-planta-vehiculos-electrificados-2026");

assert.ok(record, "Debe conservarse el registro existente de Toyota Zárate, sin duplicarlo.");
assert.equal(catalog.opportunities.filter(item => item.id === record.id).length, 1);
assert.equal(record.recordType, "investment_project");
assert.equal(record.scope, "provincial");
assert.equal(record.jurisdiction, "Buenos Aires");
assert.equal(record.stage, "approved");
assert.equal(record.stageLabel, "Aprobado por RIGI; ejecución física no verificada");
assert.equal(record.opportunityStatus, "unknown", "La aprobación RIGI no acredita compras abiertas para terceros.");
assert.deepEqual(record.amount, {
  value: 1252926108,
  currency: "USD",
  basis: "Activos computables declarados en el plan aprobado por Resolución 1848/2026; no equivale al monto total anunciado por Presidencia (> USD 1.300 millones), a desembolsos ejecutados ni a capital disponible para terceros."
});
assert.equal(record.sourceName, "Boletín Oficial de la República Argentina — Ministerio de Economía, Resolución 1848/2026");
assert.equal(record.sourceUrl, "https://www.boletinoficial.gob.ar/detalleAviso/primera/349428/20261022");
assert.equal(record.sourcePublishedAt, "2026-10-22");
assert.equal(record.validFrom, "2026-10-22");
assert.equal(record.validUntil, null);
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-11-30");
assert.match(record.period, /29\/09\/2026/);
assert.match(record.period, /2030/);
assert.match(record.description, /1\.252\.926\.108/);
assert.match(record.description, /669\.584\.796/);
assert.match(record.description, /53%/);
assert.match(record.description, /30\/09\/2028/);
assert.match(record.description, /superior a USD 1\.300 millones/);
assert.match(record.description, /No se verificaron inicio físico de obra/);
assert.match(record.verification.scope, /no se verificaron inicio físico de obra, desembolsos, contratos, adjudicaciones/i);
assert.equal(record.milestones.length, 2);
assert.equal(record.milestones[0].date, "2026-10-22");
assert.equal(record.milestones[0].status, "rigi_approved");
assert.equal(record.milestones[1].date, "2026-11-16");
assert.equal(record.relatedSources.length, 2);
assert.ok(record.relatedSources.some(source => source.url === "https://www.argentina.gob.ar/normativa/nacional/norma-431504"));
assert.ok(record.relatedSources.some(source => source.url === "https://www.argentina.gob.ar/noticias/toyota-anuncio-una-inversion-de-mas-de-usd-1300-millones-para-construir-una-nueva-planta-en"));
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === record.sourceUrl).length, 1);
assert.ok(page.includes("const milestones=Array.isArray(opportunity.milestones)?opportunity.milestones:[];"));
assert.ok(page.includes("const relatedSources=Array.isArray(opportunity.relatedSources)?opportunity.relatedSources.filter(source=>source&&safeUrl(source.url)!==\"#\"):[];"));

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const baseFilters = { query: "", scope: "all", sector: "all", jurisdiction: "all", stage: "approved", status: "all" };
assert.deepEqual(Array.from(filter([record], baseFilters)).map(item => item.id), [record.id]);
assert.deepEqual(Array.from(filter([record], { ...baseFilters, status: "unknown" })).map(item => item.id), [record.id]);
assert.deepEqual(Array.from(filter([record], { ...baseFilters, query: "Zárate" })).map(item => item.id), [record.id]);

const { toExportTable } = require("../assets/investment-export.js");
const table = toExportTable([record], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][column("Etapa")], "approved");
assert.equal(table.rows[0][column("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][column("Monto publicado")], 1252926108);
assert.equal(table.rows[0][column("Moneda")], "USD");
assert.equal(table.rows[0][column("URL de la fuente")], record.sourceUrl);
assert.equal(table.rows[0][column("Fecha de publicación de la fuente")], "2026-10-22");
assert.equal(table.rows[0][column("Fecha de verificación")], "2026-11-30");
assert.match(table.rows[0][column("Fuentes complementarias")], /norma-431504/);

console.log("Toyota Zárate: aprobación RIGI, base de inversión, plan de proveedores, filtros, fuentes y CSV validados.");
