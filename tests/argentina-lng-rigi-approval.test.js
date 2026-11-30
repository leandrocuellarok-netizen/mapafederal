"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const record = catalog.opportunities.find(item => item.id === "argentina-lng-ypf-eni-xrg-rigi-2026");

assert.ok(record, "Debe conservarse el registro existente de Argentina LNG, sin duplicarlo.");
assert.equal(catalog.opportunities.filter(item => item.id === record.id).length, 1);
assert.equal(record.recordType, "investment_project");
assert.equal(record.scope, "national");
assert.equal(record.jurisdiction, null);
assert.equal(record.stage, "approved");
assert.equal(record.stageLabel, "Aprobado por RIGI (PEELP) · FID aprobada");
assert.equal(record.opportunityStatus, "unknown", "La aprobación RIGI no abre capital ni compras a terceros.");
assert.deepEqual(record.amount, {
  value: 50750000000,
  currency: "USD",
  basis: "Monto total en activos computables declarado por los VPU y consignado en la Resolución 2027/2026; no equivale a desembolsos ejecutados ni a capital abierto a terceros."
});
assert.equal(record.sourceName, "Boletín Oficial de la República Argentina - Resolución 2027/2026 (Primera Sección, edición 36.040)");
assert.equal(record.sourceUrl, "https://www.boletinoficial.gob.ar/detalleAviso/primera/350818/20261126");
assert.equal(record.sourcePublishedAt, "2026-11-26");
assert.equal(record.validFrom, "2026-11-26");
assert.equal(record.validUntil, null);
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-11-30");
assert.match(record.period, /30\/06\/2030/);
assert.match(record.period, /30\/06\/2031/);
assert.match(record.description, /1\.416 pozos/);
assert.match(record.description, /524 km cada uno/);
assert.match(record.description, /45% de los bienes y obras/);
assert.match(record.description, /FID el 27\/11\/2026/);
assert.match(record.description, /no acredita por sí sola inicio físico de obras/);
assert.match(record.verification.scope, /no se verificaron inicio físico de obras, desembolsos, contratos o adjudicaciones/i);
assert.ok(record.relatedSources.some(source => source.url === "https://www.eni.com/en-IT/media/press-release/2026/08/argentina-lng-submits-application-for-rigi-approval.html"));
assert.ok(record.relatedSources.some(source => source.url === "https://www.sec.gov/Archives/edgar/data/904851/000155485526002449/MainDocument.htm"));
assert.ok(record.relatedSources.some(source => source.url === "https://www.eni.com/en-IT/media/press-release/2026/11/pr-eni-ypf-xrg-announce-investment-argentina-lng.html"));
assert.equal(record.milestones.length, 1);
assert.equal(record.milestones[0].date, "2026-11-27");
assert.equal(record.milestones[0].reportedAt, "2026-11-30");
assert.equal(record.milestones[0].status, "fid_approved");
assert.match(record.milestones[0].description, /habilita la ejecución de las inversiones previstas/);
assert.equal(record.financing.status, "in_arrangement");
assert.equal(record.financing.expectedFinancialClose, "2027");
assert.equal(record.financing.uncoveredLongTermLettersOfConfidenceUsd, 4500000000);
assert.deepEqual(record.financing.bridgeFacilitySeekingUsd, { minimum: 4000000000, maximum: 5000000000 });
assert.match(record.financing.summary, /no equivale a crédito cerrado ni a fondos desembolsados/);
assert.ok(page.includes("const milestones=Array.isArray(opportunity.milestones)?opportunity.milestones:[];"));
assert.ok(page.includes("const financingBlock=opportunity.financing&&opportunity.financing.summary?"));
assert.ok(page.includes("const relatedSources=Array.isArray(opportunity.relatedSources)?relatedSources.filter(source=>source&&safeUrl(source.url)!==\"#\"):[];")===false);
assert.ok(page.includes("const relatedSources=Array.isArray(opportunity.relatedSources)?opportunity.relatedSources.filter(source=>source&&safeUrl(source.url)!==\"#\"):[];"));
assert.ok(page.includes("escapeHtml(milestone.title||\"Hito documentado\")"));
assert.ok(page.includes("investment-related-sources"));
assert.ok(page.includes("investment-financing"));

const stageStart = page.indexOf("function investmentStageLabel(stage){");
const stageEnd = page.indexOf("\nfunction investmentStatusLabel", stageStart);
assert.ok(stageStart >= 0 && stageEnd > stageStart, "Debe existir el mapeo de etapas del render federal.");
const stageLabel = vm.runInNewContext("(" + page.slice(stageStart, stageEnd) + ")");
assert.equal(stageLabel("approved"), "Aprobado por RIGI / PEELP");
assert.equal(stageLabel("under_evaluation"), "En evaluación");
assert.ok(page.includes("const stage=opportunity.stageLabel||investmentStageLabel(opportunity.stage);"));

const filterStart = page.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = page.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Debe existir el filtro federal de oportunidades.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + page.slice(filterStart, filterEnd) + ")", { normalizeText });
const filters = { query: "", scope: "all", sector: "all", jurisdiction: "all", stage: "approved", status: "all" };
assert.deepEqual(Array.from(filter([record], filters)).map(item => item.id), [record.id]);

const { toExportTable } = require("../assets/investment-export.js");
const table = toExportTable([record], catalog);
const col = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.equal(table.rows[0][col("Etapa")], "approved");
assert.equal(table.rows[0][col("Estado de oportunidad (código)")], "unknown");
assert.equal(table.rows[0][col("URL de la fuente")], record.sourceUrl);
assert.equal(table.rows[0][col("Fecha de publicación de la fuente")], "2026-11-26");
assert.equal(table.rows[0][col("Fecha de verificación")], "2026-11-29");

console.log("Argentina LNG: aprobación RIGI, cronograma, trazabilidad, filtros y exportación validados.");
