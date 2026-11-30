const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = JSON.parse(fs.readFileSync("data/pba-energy-mining-round-2026.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const api = require("../assets/pba-energy-mining-round.js");

const summary = api.validateDataset(data);
assert.deepEqual(summary, {
  eventCount: 1,
  sourceCount: 4,
  buyerSegmentCount: 4,
  namedBuyerExamples: 30,
  internationalBuyerExamples: 7
});
const event = data.events[0];
assert.equal(data.jurisdiction, "Provincia de Buenos Aires");
assert.equal(event.eventDate, "2026-12-01");
assert.equal(event.startAt, "2026-12-01T08:30:00-03:00");
assert.equal(event.venue, "Teatro Argentino");
assert.equal(event.city, "La Plata");
assert.equal(event.buyerCount.value, 50);
assert.equal(event.buyerCount.qualifier, "approximately");
assert.equal(event.registration.status, "closed");
assert.equal(event.registration.closedAt, "2026-11-13");
assert.equal(event.previousEdition.year, 2025);
assert.equal(event.previousEdition.buyerCompanies, 45);
assert.equal(event.previousEdition.supplierPymesMinimum, 200);
assert.match(event.registration.statusEvidence, /INSCRIPCIÓN CERRADA/i);
assert.match(event.registration.selectionRule, /dependía de que una empresa compradora seleccionara/i);
assert.match(event.verification.scope, /No se verificaron asistentes finales/i);
assert.ok(event.buyerSegments.some(item => item.companies.includes("YPF")));
assert.ok(event.buyerSegments.some(item => item.companies.includes("Transener")));
assert.ok(event.buyerSegments.some(item => item.companies.includes("Loma Negra")));
assert.ok(event.internationalBuyers.some(item => item.country === "Argelia"));
assert.ok(event.internationalBuyers.some(item => item.country === "Perú"));

const upcoming = api.temporalStatus(event, new Date("2026-11-30T09:02:00-03:00"));
assert.equal(upcoming.code, "upcoming");
const elapsed = api.temporalStatus(event, new Date("2026-12-02T09:00:00-03:00"));
assert.equal(elapsed.code, "elapsed_unverified");
assert.match(elapsed.note, /realización.*no están verificados/i);

assert.equal(new Set(data.sources.map(item => item.id)).size, data.sources.length);
assert.equal(new Set(data.sources.map(item => item.url)).size, data.sources.length);
for (const source of data.sources) {
  assert.equal(new URL(source.url).protocol, "https:");
  assert.ok(source.checkedAt <= data.checkedAt);
}
assert.ok(html.includes('id="pba-energy-mining-round"'));
assert.ok(html.includes("../assets/pba-energy-mining-round.js"));
assert.ok(!html.includes("Consultar información oficial ↗</a></div>\\n</div>"));
assert.ok(html.includes("loadPbaIndustrialIntelligence();"));

const duplicateUrl = structuredClone(data);
duplicateUrl.sources[1].url = duplicateUrl.sources[0].url;
assert.throws(() => api.validateDataset(duplicateUrl), /duplicados/);
const reopened = structuredClone(data);
reopened.events[0].registration.status = "open";
assert.throws(() => api.validateDataset(reopened), /cierre de inscripción/);
const unknownSource = structuredClone(data);
unknownSource.events[0].sourceIds.push("missing-source");
assert.throws(() => api.validateDataset(unknownSource), /fuentes inexistentes/);
const insecure = structuredClone(data);
insecure.sources[0].url = "http://example.org/source";
assert.throws(() => api.validateDataset(insecure), /HTTPS/);
const badDeadline = structuredClone(data);
badDeadline.events[0].registration.closedAt = "2026-12-02";
assert.throws(() => api.validateDataset(badDeadline), /fecha de cierre/);

console.log("IA Finder: agenda de negocios Energía y Minería, cierre de inscripción, compradores, cronología y fuentes oficiales validados.");