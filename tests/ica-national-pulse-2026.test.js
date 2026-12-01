"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = JSON.parse(fs.readFileSync("data/ica-national-pulse-2026.json", "utf8"));
const html = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const translations = fs.readFileSync("assets/i18n.js", "utf8");
const isoDate = value => {
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(value + "T00:00:00Z").toISOString().slice(0, 10), value);
};

assert.equal(data.schemaVersion, 1);
assert.equal(data.title, "Pulso del comercio exterior argentino");
assert.equal(data.period, "Octubre de 2026");
assert.equal(data.published, "2026-11-19");
assert.equal(data.updatedAt, "2026-12-01");
assert.equal(data.publisher, "INDEC");
assert.equal(data.scope, "national");
assert.equal(data.dataStatus, "estimated");
assert.equal(data.unit, "millones de USD");
assert.equal(data.verification.status, "verified");
assert.equal(data.verification.checkedAt, data.updatedAt);
for (const value of [data.published, data.updatedAt, data.verification.checkedAt]) isoDate(value);

for (const key of ["sourceUrl", "interactiveUrl"]) {
  const url = new URL(data[key]);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "www.indec.gob.ar");
}
assert.deepEqual(data.sourcePages, [3, 4, 9]);
assert.equal(data.priceQuantity.sourceTable, "Cuadro 5");
assert.equal(data.priceQuantity.sourcePage, 9);
assert.ok(data.priceQuantity.basis.includes("no deben sumarse"));
assert.deepEqual(data.monthly, {
  period: "Octubre de 2026",
  exportsUsdMillions: 10061,
  exportsYearOnYearPct: 26.4,
  importsUsdMillions: 6668,
  importsYearOnYearPct: -6.7,
  tradeBalanceUsdMillions: 3394,
  tradeVolumeUsdMillions: 16729
});
assert.deepEqual(data.yearToDate, {
  period: "Enero-octubre de 2026",
  exportsUsdMillions: 87328,
  exportsYearOnYearPct: 22.1,
  importsUsdMillions: 62760,
  importsYearOnYearPct: -2.9,
  tradeBalanceUsdMillions: 24568,
  tradeVolumeUsdMillions: 150088
});

const unique = (items, label) => {
  const ids = items.map(item => item.id);
  assert.equal(new Set(ids).size, ids.length, label + " contiene IDs duplicados");
};
unique(data.exportRubros, "Rubros exportadores");
unique(data.importUses, "Usos de importación");
unique(data.partners, "Socios comerciales");
assert.equal(data.exportRubros.length, 4);
assert.equal(data.importUses.length, 7);
assert.equal(data.partners.length, 5);

const pq = data.priceQuantity;
assert.deepEqual(pq.periods.monthly.exports, { valuePct: 26.4, pricePct: 19.7, quantityPct: 5.6 });
assert.deepEqual(pq.periods.monthly.imports, { valuePct: -6.7, pricePct: 12.8, quantityPct: -17.3 });
assert.equal(pq.periods.monthly.termsOfTradePricePct, 6.1);
assert.deepEqual(pq.periods.yearToDate.exports, { valuePct: 22.1, pricePct: 12.2, quantityPct: 8.9 });
assert.deepEqual(pq.periods.yearToDate.imports, { valuePct: -2.9, pricePct: 8.6, quantityPct: -10.6 });
assert.equal(pq.periods.yearToDate.termsOfTradePricePct, 3.3);
assert.equal(pq.exportRubros.length, 4);
assert.equal(pq.importUses.length, 7);
for (const [items, base] of [[pq.exportRubros, data.exportRubros], [pq.importUses, data.importUses]]) {
  unique(items, "Descomposición de índices");
  assert.deepEqual(items.map(item => item.id), base.map(item => item.id));
  for (const item of items) {
    for (const period of ["monthly", "yearToDate"]) {
      assert.ok(Number.isFinite(item[period].valuePct));
      for (const key of ["pricePct", "quantityPct"]) {
        assert.ok(item[period][key] === null || Number.isFinite(item[period][key]));
      }
    }
  }
}
const rest = pq.importUses.find(item => item.id === "other");
assert.equal(rest.monthly.pricePct, null);
assert.equal(rest.monthly.quantityPct, null);
assert.equal(rest.yearToDate.pricePct, null);
assert.equal(rest.yearToDate.quantityPct, null);
assert.ok(pq.note.includes("No se imputan valores"));

for (const item of [...data.exportRubros, ...data.importUses]) {
  assert.ok(item.label && Number.isFinite(item.valueUsdMillions) && item.valueUsdMillions >= 0);
  assert.ok(Number.isFinite(item.sharePct) && item.sharePct >= 0 && item.sharePct <= 100);
  assert.ok(Number.isFinite(item.yearOnYearPct));
}
for (const item of data.partners) {
  for (const key of ["exportsUsdMillions", "importsUsdMillions", "balanceUsdMillions"]) {
    assert.ok(Number.isFinite(item[key]));
  }
}
for (const group of [data.monthly, data.yearToDate]) {
  for (const key of ["exportsUsdMillions", "importsUsdMillions", "tradeBalanceUsdMillions", "tradeVolumeUsdMillions", "exportsYearOnYearPct", "importsYearOnYearPct"]) {
    assert.ok(Number.isFinite(group[key]));
  }
}
const sum = (items, key) => items.reduce((total, item) => total + item[key], 0);
assert.ok(Math.abs(sum(data.exportRubros, "valueUsdMillions") - data.monthly.exportsUsdMillions) <= 1);
assert.ok(Math.abs(sum(data.importUses, "valueUsdMillions") - data.monthly.importsUsdMillions) <= 1);
assert.ok(Math.abs(sum(data.exportRubros, "sharePct") - 100) <= 0.2);
assert.ok(data.verification.scope.includes("no atribuye exportaciones a provincias"));

const markers = [
  "id=\"ica-pulse\"",
  "id=\"ica-kpis\"",
  "id=\"ica-rubros\"",
  "id=\"ica-partners\"",
  "id=\"ica-import-uses\"",
  "id=\"ica-pulse-note\"",
  "id=\"ica-price-quantity\"",
  "id=\"ica-pq-summary\"",
  "id=\"ica-pq-export-rows\"",
  "id=\"ica-pq-import-rows\"",
  "data-ica-pq-period=\"monthly\"",
  "data-ica-pq-period=\"yearToDate\"",
  "const renderPriceQuantity=key=>",
  "async function loadIcaNationalPulse(){",
  "fetch(\"../data/ica-national-pulse-2026.json\"",
  "loadIcaNationalPulse();",
  "safeUrl(data.sourceUrl)",
  "escapeHtml(item.label)"
];
for (const marker of markers) assert.ok(html.includes(marker), "Falta integración del pulso ICA: " + marker);

const phrases = [
  "Pulso del comercio exterior · octubre de 2026",
  "Valor, precios y cantidades",
  "Rubros exportadores",
  "Usos de importación",
  "Valor",
  "Precios",
  "Cantidades",
  "Términos del intercambio",
  "Variación del índice de precios",
  "No publicado",
  "Octubre",
  "Enero-octubre",
  "Exportaciones por grandes rubros",
  "Principales socios comerciales",
  "Importaciones por uso económico",
  "Manufacturas de origen agropecuario",
  "Productos primarios",
  "Manufacturas de origen industrial",
  "Combustibles y energía",
  "Bienes de capital",
  "Bienes intermedios",
  "Unión Europea",
  data.verification.scope
];
for (const phrase of phrases) {
  assert.ok(translations.includes(JSON.stringify(phrase) + ":"), "Falta traducción al inglés: " + phrase);
}

const inlineScripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
assert.ok(inlineScripts.length > 0);
for (const code of inlineScripts) new Function(code);
new Function(translations);

assert.ok(html.includes("priceQuantity.periods[key]"));
assert.ok(html.includes("priceQuantity.sourceTable"));
assert.ok(html.includes('priceQuantityRoot.setAttribute("aria-busy","false")'));
console.log("ICA octubre 2026: cifras nacionales, rubros, socios, índices de valor/precio/cantidad, nulos no imputados, trazabilidad, traducciones e integración verificados.");
