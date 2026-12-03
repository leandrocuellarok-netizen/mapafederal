"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = require("../data/investment-opportunities.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const translations = fs.readFileSync("assets/i18n.js", "utf8");

assert.equal(catalog.schemaVersion, 2);
assert.equal(catalog.updatedAt, "2026-12-03");
assert.equal(catalog.opportunities.length, 187);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, 187, "El resumen debe partir de IDs únicos.");

const buildStart = page.indexOf("function buildInvestmentExecutiveSummary(records,asOf){");
const buildEnd = page.indexOf("\nfunction renderInvestmentExecutiveSummary", buildStart);
assert.ok(buildStart >= 0 && buildEnd > buildStart, "Falta el cálculo del resumen ejecutivo.");
const build = vm.runInNewContext("(" + page.slice(buildStart, buildEnd) + ")");
const summary = build(catalog.opportunities, catalog.updatedAt);

assert.equal(summary.total, 187);
assert.equal(build([...catalog.opportunities, catalog.opportunities[0]], catalog.updatedAt).total, 187, "Un ID repetido no debe inflar el resumen.");
assert.equal(build([...catalog.opportunities, catalog.opportunities[0]], catalog.updatedAt).deadlineElapsed, 15, "Un ID repetido no debe inflar los plazos transcurridos.");
assert.deepEqual(JSON.parse(JSON.stringify(summary.stages)), {
  announced: 160,
  approved: 5,
  under_construction: 10,
  operational: 2
});
assert.equal(summary.otherStages, 10);
assert.equal(summary.deadlineElapsed, 15, "Las fechas límite de licitaciones anteriores al corte deben mostrarse por separado del estado.");
assert.equal(summary.deadlineElapsedUnknown, 4, "Cuatro licitaciones tienen plazo transcurrido y resultado posterior no confirmado.");
assert.equal(build(catalog.opportunities).deadlineElapsed, 0, "Sin fecha de corte explícita no se deben inferir vencimientos.");
const elapsedTenders = catalog.opportunities.filter(item => item.recordType === "tender" && item.validUntil && item.validUntil < catalog.updatedAt);
assert.equal(elapsedTenders.length, 15);
assert.equal(elapsedTenders.filter(item => item.opportunityStatus === "unknown").length, 4);
assert.deepEqual(JSON.parse(JSON.stringify(summary.availability)), {
  open: 111,
  unknown: 64,
  closed: 12,
  expired: 0
});
assert.equal(Object.values(summary.stages).reduce((sum, value) => sum + value, 0) + summary.otherStages, summary.total);
assert.equal(Object.values(summary.availability).reduce((sum, value) => sum + value, 0), summary.total);

const ids = ["investment-executive-summary", "investment-executive-title", "investment-executive-cut", "investment-executive-grid", "investment-executive-availability"];
for (const id of ids) assert.equal((page.match(new RegExp('id="' + id + '"', "g")) || []).length, 1, "ID duplicado o ausente: " + id);
for (const marker of [
  "investment-executive-grid",
  "investment-executive-availability",
  "renderInvestmentExecutiveSummary();",
  "aria-live=\"polite\"",
  "@media(max-width:850px){.investment-executive-head{display:block}",
  "@media(max-width:560px){.investment-executive{padding:13px}",
  ".investment-executive-grid{grid-template-columns:repeat(2,minmax(0,1fr))}"
]) assert.ok(page.includes(marker), "Falta integración responsive/accesible: " + marker);

const renderStart = page.indexOf("function renderInvestmentExecutiveSummary(){");
const renderEnd = page.indexOf("\nfunction renderInvestmentFinder", renderStart);
assert.ok(renderStart >= 0 && renderEnd > renderStart, "Falta el renderizador del resumen.");
const makeNode = () => ({ innerHTML: "", textContent: "", attributes: {}, setAttribute(name, value) { this.attributes[name] = value; } });
const nodes = new Map(ids.map(id => [id, makeNode()]));
const render = vm.runInNewContext("(" + page.slice(renderStart, renderEnd) + ")", {
  document: { getElementById: id => nodes.get(id) || null },
  buildInvestmentExecutiveSummary: build,
  investmentOpportunities: catalog.opportunities,
  investmentMetadata: catalog,
  investmentLoadError: false,
  escapeHtml: value => String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]),
  Intl
});
render();

const rendered = nodes.get("investment-executive-grid").innerHTML;
for (const fragment of [
  "Registros en catálogo", "187", "Anunciados", "160", "Aprobados", "5",
  "En construcción", "10", "En operación", "2", "Otras etapas", "10"
]) assert.ok(rendered.includes(fragment), "El resumen no muestra: " + fragment);
const availabilityHtml = nodes.get("investment-executive-availability").innerHTML;
for (const fragment of [
  "Disponibilidad de oportunidad, separada de la etapa del proyecto:",
  "112", "Abiertas según fuente", "64", "Disponibilidad no confirmada",
  "11", "Cerradas", "0", "Vencidas", "14", "Plazos de licitación transcurridos", "4", "sin estado posterior confirmado"
]) assert.ok(availabilityHtml.includes(fragment), "Falta la separación de disponibilidad y plazos: " + fragment);
assert.equal(nodes.get("investment-executive-cut").textContent, "2026-12-01");
assert.equal(nodes.get("investment-executive-cut").attributes.datetime, "2026-12-01");
assert.equal(nodes.get("investment-executive-grid").attributes["aria-busy"], "false");
assert.ok(page.includes("IDs únicos del catálogo; no representan montos invertidos ni contratos disponibles."));

const translationKeys = [
  "Lectura rápida · cartera documental", "Resumen ejecutivo de la cartera",
  "Distribución de registros por etapa y disponibilidad documental. Ambos ejes se muestran por separado.",
  "Corte del catálogo", "Registros en catálogo", "Anunciados", "Aprobados", "Otras etapas",
  "Registros únicos; no equivalen a montos ni a contratos disponibles.",
  "Anuncio documentado; no acredita aprobación ni ejecución.",
  "Aprobación normativa o decisión formal; no implica desembolso.",
  "Evidencia documental de obra; verificar fecha y alcance en cada ficha.",
  "Operación informada por la fuente.", "Preparación, factibilidad u otras etapas.",
  "Disponibilidad de oportunidad, separada de la etapa del proyecto:",
  "Abiertas según fuente", "Cerradas", "Vencidas", "Plazos de licitación transcurridos", "sin estado posterior confirmado",
  "Los totales se calculan desde IDs únicos del catálogo; no representan montos invertidos ni contratos disponibles."
];
for (const phrase of translationKeys) {
  if (phrase === "En construcción" || phrase === "En operación" || phrase === "Disponibilidad no confirmada") continue;
  assert.ok(translations.includes(JSON.stringify(phrase) + ":"), "Falta traducción al inglés: " + phrase);
}

const inlineScripts = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
assert.ok(inlineScripts.length > 0);
for (const code of inlineScripts) new Function(code);
new Function(translations);

console.log("Invertí en Argentina: resumen ejecutivo calculado desde 187 IDs únicos; etapas y disponibilidad separadas; fechas, accesibilidad, responsive, traducciones y JavaScript comprobados.");
