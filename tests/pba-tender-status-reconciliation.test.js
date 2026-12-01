const assert = require("node:assert/strict");
const fs = require("node:fs");

const pba = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const national = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const routeId = "buenos-aires-direccion-vialidad-lpi-1-2026-bid-autovia-ruta-11-mar-de-ajo-pinamar";
const malvinasId = "malvinas-argentinas-licitacion-50-2026-porticos-metalicos";
const presidenteId = "presidente-peron-licitacion-14-2026-recoleccion-residuos";

function unique(records, id, label) {
  const matches = records.filter(item => item.id === id);
  assert.equal(matches.length, 1, label + ": debe existir exactamente un registro " + id);
  return matches[0];
}

assert.equal(pba.opportunityCount, pba.opportunities.length);
assert.equal(new Set(pba.opportunities.map(item => item.id)).size, pba.opportunities.length);
assert.equal(new Set(national.opportunities.map(item => item.id)).size, national.opportunities.length);

const routePba = unique(pba.opportunities, routeId, "IA Finder");
const routeNational = unique(national.opportunities, routeId, "Invertí");
for (const route of [routePba, routeNational]) {
  assert.equal(route.opportunityStatus, "closed", "La recepción de ofertas ya no está abierta.");
  assert.equal(route.stage, "announced", "El cierre de recepción no acredita adjudicación ni ejecución.");
  assert.equal(route.validUntil, "2026-12-01");
  assert.equal(route.sourceUrl, "https://boletinoficial.gba.gob.ar/secciones/14533/ver");
  assert.equal(route.sourcePublishedAt, "2026-11-27");
  assert.equal(route.verification.status, "verified");
  assert.equal(route.verification.checkedAt, "2026-12-01");
  assert.match(route.period, /hasta el 01\/12\/2026 a las 10:00/i);
  assert.match(route.period, /apertura programada a las 10:30/i);
  assert.match(route.verification.scope, /el plazo de presentación ya transcurrió/i);
  assert.match(route.verification.scope, /no se verificaron acta de apertura, oferentes, adjudicación, contrato ni ejecución/i);
  const sourceUrls = [route.sourceUrl, ...(route.relatedSources || []).map(source => source.url)];
  assert.equal(new Set(sourceUrls).size, sourceUrls.length, "Fuentes relacionadas duplicadas en Ruta 11.");
}

const malvinas = unique(pba.opportunities, malvinasId, "IA Finder");
assert.equal(malvinas.opportunityStatus, "closed");
assert.equal(malvinas.validUntil, "2026-11-30");
assert.equal(malvinas.verification.status, "verified");
assert.equal(malvinas.verification.checkedAt, "2026-12-01");
assert.match(malvinas.verification.scope, /recepción de ofertas ya venció/i);
assert.match(malvinas.verification.scope, /no se obtuvo el acta de apertura/i);

const presidente = unique(pba.opportunities, presidenteId, "IA Finder");
assert.equal(presidente.opportunityStatus, "unknown");
assert.equal(presidente.validUntil, "2026-11-26");
assert.equal(presidente.verification.status, "outdated");
assert.equal(presidente.verification.checkedAt, "2026-12-01");
assert.match(presidente.verification.scope, /no se verificó prórroga, acta de apertura, ofertas ni adjudicación/i);

const staleOpen = pba.opportunities.filter(item =>
  item.opportunityStatus === "open" && item.validUntil && item.validUntil < "2026-12-01"
);
assert.deepEqual(staleOpen.map(item => item.id), [], "No debe quedar una oportunidad vencida presentada como abierta.");

console.log("IA Finder: cierres de recepción reconciliados, resultados no inferidos, IDs únicos y catálogos PBA/nacional consistentes.");
