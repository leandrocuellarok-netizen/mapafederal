"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const agua = catalog.opportunities.find(item => item.id === "catamarca-agua-rica-minera-agua-rica-rigi-2026");
assert.ok(agua, "Debe incorporarse Agua Rica una sola vez.");
assert.equal(catalog.opportunities.filter(item => item.id === agua.id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === agua.sourceUrl).length, 1);
assert.equal(catalog.schemaVersion, 2);
assert.equal(catalog.updatedAt, "2026-11-30");
assert.equal(catalog.opportunities.length, 182);

const ids = catalog.opportunities.map(item => item.id);
assert.equal(new Set(ids).size, ids.length, "El catálogo no debe duplicar IDs.");

assert.equal(agua.recordType, "investment_project");
assert.equal(agua.scope, "provincial");
assert.equal(agua.jurisdiction, "Catamarca");
assert.equal(agua.stage, "approved");
assert.equal(agua.stageLabel, "Aprobado por RIGI · construcción prevista desde 2027");
assert.equal(agua.opportunityStatus, "unknown", "La aprobación RIGI no acredita convocatoria, capital abierto ni compras disponibles.");
assert.deepEqual(agua.amount, {
  value: 3310574165,
  currency: "USD",
  basis: "Inversión total en activos computables declarada en la Resolución 1854/2026. La misma resolución informa una inversión total declarada de USD 6.393.631.995. Ninguna cifra equivale a desembolsos ejecutados ni a capital abierto a terceros."
});
assert.equal(agua.sourceName, "Boletín Oficial de la República Argentina — Ministerio de Economía, Resolución 1854/2026 (Primera Sección)");
assert.equal(agua.sourceUrl, "https://www.boletinoficial.gob.ar/detalleAviso/primera/349616/20261027");
assert.equal(agua.sourcePublishedAt, "2026-10-27");
assert.equal(agua.validFrom, "2026-10-27");
assert.equal(agua.validUntil, null);
assert.equal(agua.verification.status, "verified");
assert.equal(agua.verification.checkedAt, "2026-11-30");
assert.match(agua.period, /01\/11\/2027/);
assert.match(agua.period, /01\/10\/2031/);
assert.match(agua.description, /USD 3\.310\.574\.165/);
assert.match(agua.description, /USD 6\.393\.631\.995/);
assert.match(agua.description, /54%/);
assert.match(agua.description, /no acredita FID, desembolsos, avance físico/);
assert.match(agua.verification.scope, /no se verificaron decisión final de inversión, desembolsos, avance de obra/i);

const bajo = catalog.opportunities.find(item => item.id === "neuquen-bajo-del-choique-la-invernada-pluspetrol-gyp-rigi-2026");
assert.ok(bajo, "Debe conservarse el registro Bajo del Choique.");
assert.equal(bajo.stage, "approved", "La Resolución 1808/2026 aprobó la adhesión al RIGI.");
assert.equal(bajo.stageLabel, "Aprobado por RIGI (PEELP)");
assert.equal(bajo.opportunityStatus, "unknown");
assert.equal(bajo.verification.checkedAt, "2026-11-30");

const stageStart = page.indexOf("function investmentStageLabel(stage){");
const stageEnd = page.indexOf("\nfunction investmentStatusLabel", stageStart);
assert.ok(stageStart >= 0 && stageEnd > stageStart, "Debe existir el mapeo de etapas del panel federal.");
const stageLabel = vm.runInNewContext("(" + page.slice(stageStart, stageEnd) + ")");
assert.equal(stageLabel("approved"), "Aprobado por RIGI / PEELP");

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const approved = filter(catalog.opportunities, { query: "Agua Rica", scope: "all", sector: "all", jurisdiction: "all", stage: "approved", status: "all" });
assert.deepEqual(Array.from(approved).map(item => item.id), [agua.id]);

const table = toExportTable([agua], catalog);
const col = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][col("Tipo de registro")], "investment_project");
assert.equal(table.rows[0][col("Alcance")], "provincial");
assert.equal(table.rows[0][col("Jurisdicción")], "Catamarca");
assert.equal(table.rows[0][col("Etapa")], "approved");
assert.equal(table.rows[0][col("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][col("Monto publicado")], 3310574165);
assert.equal(table.rows[0][col("Moneda")], "USD");
assert.equal(table.rows[0][col("URL de la fuente")], agua.sourceUrl);
assert.equal(table.rows[0][col("Fecha de publicación de la fuente")], "2026-10-27");
assert.equal(table.rows[0][col("Fecha de verificación")], "2026-11-30");

console.log("Agua Rica: aprobación RIGI, inversión declarada, cronograma futuro, proveedores locales, etapa normativa, filtro y exportación trazable validados.");
