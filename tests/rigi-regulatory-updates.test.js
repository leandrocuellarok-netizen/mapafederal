"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const catalog = require("../data/rigi-regulatory-updates.json");
const page = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const translations = fs.readFileSync("assets/i18n.js", "utf8");

const expectedIds = [
  "decreto-748-2026-infraestructura-ferroviaria-rigi",
  "decreto-1366-2026-proveedores-locales-rigi",
  "bcra-comunicacion-a-8512-2026-rigi-divisas"
];

assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-11-30");
assert.equal(catalog.records.length, 3);
assert.ok(/^https:\/\//.test(catalog.sourceUrl));
assert.ok(catalog.note.includes("No es un listado de proyectos"));

const ids = new Set();
const urls = new Set();
const isoDate = value => {
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(value + "T00:00:00Z").toISOString().slice(0, 10), value);
};

for (const record of catalog.records) {
  assert.ok(expectedIds.includes(record.id), "ID normativo inesperado: " + record.id);
  assert.ok(!ids.has(record.id), "ID normativo duplicado: " + record.id);
  ids.add(record.id);
  assert.ok(record.type && record.category && record.title && record.summary && record.businessReading);
  assert.equal(record.scope, "national");
  assert.equal(record.status, "in_force");
  assert.equal(record.verification.status, "verified");
  assert.equal(record.verification.checkedAt, catalog.updatedAt);
  for (const date of [record.issuedAt, record.publishedAt, record.effectiveAt, record.verification.checkedAt]) isoDate(date);
  assert.ok(record.issuedAt <= record.publishedAt);
  assert.ok(record.effectiveAt <= catalog.updatedAt);
  assert.match(record.sourceUrl, /^https:\/\//);
  assert.ok(!urls.has(record.sourceUrl), "URL principal duplicada: " + record.sourceUrl);
  urls.add(record.sourceUrl);
  for (const source of record.relatedSources || []) {
    assert.match(source.url, /^https:\/\//);
    assert.ok(source.label);
  }
  assert.ok(record.verification.scope.length > 50);
}

assert.deepEqual(Array.from(ids).sort(), expectedIds.slice().sort());
const railway = catalog.records.find(record => record.id === expectedIds[0]);
assert.equal(railway.publishedAt, "2026-08-18");
assert.ok(railway.summary.includes("infraestructura ferroviaria"));
assert.ok(railway.businessReading.includes("mantenimiento ordinario"));
const suppliers = catalog.records.find(record => record.id === expectedIds[1]);
assert.equal(suppliers.effectiveAt, "2026-11-16");
assert.ok(suppliers.summary.includes("composición de su capital"));
assert.equal(suppliers.relatedSources, undefined);
const bcra = catalog.records.find(record => record.id === expectedIds[2]);
assert.equal(bcra.issuedAt, "2026-11-26");
assert.equal(bcra.effectiveAt, "2026-11-27");
assert.equal(bcra.publishedAt, "2026-11-30");
assert.ok(bcra.summary.includes("accionistas directos o indirectos"));
assert.ok(bcra.businessReading.includes("cinco días hábiles"));
assert.ok(bcra.businessReading.includes("23/04/2026"));
assert.ok(bcra.businessReading.includes("19/11/2026"));

for (const marker of [
  'id="rigi-regulatory"',
  'id="rigi-regulatory-grid"',
  'id="rigi-regulatory-note"',
  "async function loadRigiRegulatoryUpdates(){",
  'fetch("../data/rigi-regulatory-updates.json"',
  "loadRigiRegulatoryUpdates();",
  "rigi-regulatory-card",
  "escapeHtml(record.businessReading)",
  "safeUrl(record.sourceUrl)"
]) assert.ok(page.includes(marker), "Falta integración del radar normativo: " + marker);

for (const phrase of [
  "Marco normativo · RIGI · Corte verificado al 30/11/2026",
  "Reglas que inciden en inversión, proveedores y logística",
  "Lectura empresarial",
  "Consultar texto oficial ↗",
  "Infraestructura ferroviaria: alcance de las inversiones comprendidas",
  "Proveedores locales: constitución y domicilio en Argentina",
  "Comunicación A 8512: trazabilidad de divisas para los VPU"
]) assert.ok(translations.includes(JSON.stringify(phrase) + ":"), "Falta traducción al inglés: " + phrase);

const inlineScripts = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
assert.ok(inlineScripts.length > 0, "No se encontraron scripts inline de Invertí en Argentina");
for (const code of inlineScripts) new Function(code);

console.log("Radar normativo RIGI: 3 normas, fechas de emisión/publicación/vigencia, fuentes HTTPS, alcance, trazabilidad, traducciones e integración JavaScript verificados.");
