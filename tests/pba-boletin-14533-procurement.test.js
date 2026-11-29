const assert = require("node:assert/strict");
const catalog = require("../data/pba-investment-opportunities.json");
const territories = require("../data/pba-territories.json");

const source = "https://boletinoficial.gba.gob.ar/secciones/14533/ver";
const expected = {
  "opisu-licitacion-publica-1-2027-espacio-polideportivo-salliquelo": {
    scope: "provincial",
    jurisdiction: "Buenos Aires",
    municipality: "Salliqueló",
    section: "Sexta",
    status: "open",
    validUntil: "2026-12-14",
    amount: 802914181.03
  },
  "escobar-licitacion-70-2026-materiales-mantenimiento-alumbrado": {
    scope: "municipal",
    jurisdiction: "Partido de Escobar, Provincia de Buenos Aires",
    municipality: "Escobar",
    section: "Primera",
    status: "unknown",
    validUntil: null,
    amount: 976664912.36
  },
  "almirante-brown-licitacion-59-2026-mantenimiento-cctv-red-comunicaciones": {
    scope: "municipal",
    jurisdiction: "Partido de Almirante Brown, Provincia de Buenos Aires",
    municipality: "Almirante Brown",
    section: "Tercera",
    status: "unknown",
    validUntil: null,
    amount: 1161000000
  }
};

assert.equal(catalog.updatedAt, "2026-11-29");
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
const ids = catalog.opportunities.map(item => item.id);
assert.equal(new Set(ids).size, ids.length, "Hay IDs duplicados en el catálogo PBA");

for (const [id, fixture] of Object.entries(expected)) {
  const item = catalog.opportunities.find(record => record.id === id);
  assert.ok(item, "Falta el registro " + id);
  assert.equal(item.recordType, "tender");
  assert.equal(item.stage, "announced");
  assert.equal(item.scope, fixture.scope);
  assert.equal(item.jurisdiction, fixture.jurisdiction);
  assert.equal(item.opportunityStatus, fixture.status);
  assert.equal(item.validUntil, fixture.validUntil);
  assert.equal(item.amount.value, fixture.amount);
  assert.equal(item.amount.currency, "ARS");
  assert.equal(item.sourceUrl, source);
  assert.equal(new URL(item.sourceUrl).protocol, "https:");
  assert.equal(item.sourcePublishedAt, "2026-11-27");
  assert.equal(item.verification.status, "verified");
  assert.equal(item.verification.checkedAt, "2026-11-29");
  assert.ok(item.verification.scope.trim());
  assert.ok(item.period.trim());
  assert.ok(item.description.trim());
  assert.ok(item.territorialRelevance.trim());
  assert.equal(item.territorialClassification.province, "Buenos Aires");
  assert.deepEqual(item.territorialClassification.municipalities, [fixture.municipality]);
  assert.deepEqual(item.territorialClassification.sections, [fixture.section]);
  assert.ok(item.validUntil === null || item.validUntil >= item.validFrom);

  const section = territories.sections.find(candidate => candidate.name === fixture.section);
  assert.ok(section, "Sección electoral inexistente: " + fixture.section);
  assert.ok(section.municipalities.some(municipality => municipality.name === fixture.municipality),
    "La jurisdicción no coincide con el directorio territorial: " + fixture.municipality);
}
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === source).length, 3,
  "La edición oficial 30370 debe sostener exactamente los tres registros incorporados");
console.log("BOPBA 30370: tres oportunidades bonaerenses, trazabilidad, estados conservadores y clasificación territorial comprobados.");
