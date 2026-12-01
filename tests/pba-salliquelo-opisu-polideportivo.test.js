const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "opisu-licitacion-publica-1-2027-espacio-polideportivo-salliquelo";
const sourceUrl = "https://adquisiciones.opisu.gba.gob.ar/ver/183";
const record = catalog.opportunities.find(item => item.id === id);

assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunityCount, 150);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);
assert.ok(record, "Falta la ficha OPISU SDO 1/2027 de Salliqueló.");
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1);

assert.equal(record.recordType, "tender");
assert.equal(record.scope, "provincial");
assert.equal(record.stage, "announced");
assert.equal(record.opportunityStatus, "open");
assert.equal(record.validFrom, "2026-11-27");
assert.equal(record.validUntil, "2026-12-14");
assert.equal(record.sourcePublishedAt, "2026-11-27");
assert.equal(record.sourceUrl, sourceUrl);
assert.match(record.sourceName, /OPISU.*SDO 1\/2027.*BOPBA edición 30370/i);
assert.equal(record.amount.value, 802914181.03);
assert.equal(record.amount.currency, "ARS");
assert.match(record.amount.basis, /mes base julio de 2026/i);
assert.match(record.amount.basis, /no equivale al monto adjudicado ni al gasto ejecutado/i);

assert.match(record.period, /04\/12\/2026 inclusive/);
assert.match(record.period, /14\/12\/2026 a las 14:00/);
assert.match(record.period, /14\/12\/2026 a las 15:00/);
assert.match(record.period, /150 días corridos/);
assert.match(record.period, /90 días/);
assert.match(record.description, /75,2 m²/);
assert.match(record.description, /estructura y cubierta metálica/);
assert.match(record.description, /instalaciones eléctricas y sanitarias/);

assert.match(record.territorialRelevance, /1\.271\.280\.786,63/);
assert.match(record.territorialRelevance, /1\.260,16 m²/);
assert.match(record.territorialRelevance, /642\.331\.344,82/);
assert.match(record.territorialRelevance, /No es una convocatoria abierta a cualquier proveedor/);
assert.match(record.territorialRelevance, /No se publicaron lotes de subcontratación/);

assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-12-01");
assert.match(record.verification.scope, /ficha oficial OPISU \/ver\/183/i);
assert.match(record.verification.scope, /estado oficial «Con Fecha \(Apertura\)»/);
assert.match(record.verification.scope, /distrito 100, Sección Sexta/);
assert.match(record.verification.scope, /No se verificaron ofertas presentadas, acta de apertura, evaluación, adjudicación, contrato ni inicio de obra/);

assert.equal(record.territorialClassification.province, "Buenos Aires");
assert.equal(record.territorialClassification.level, "municipal");
assert.deepEqual(record.territorialClassification.sections, ["Sexta"]);
assert.deepEqual(record.territorialClassification.municipalities, ["Salliqueló"]);
assert.deepEqual(record.territorialClassification.sectionNumbers, [6]);

const municipality = territories.sections
  .flatMap(section => section.municipalities.map(item => ({ ...item, section: section.name, sectionNumber: section.number })))
  .find(item => item.name === "Salliqueló");
assert.ok(municipality, "Salliqueló debe existir en el padrón territorial.");
assert.equal(municipality.districtCode, "100");
assert.equal(municipality.section, "Sexta");
assert.equal(municipality.sectionNumber, 6);

assert.equal(record.relatedSources.length, 5);
const expectedSources = [
  "https://boletinoficial.gba.gob.ar/secciones/14533/ver",
  "https://adquisiciones.opisu.gba.gob.ar/files/RS-2026-42043026-GDEBA-DEOPISU.pdf",
  "https://adquisiciones.opisu.gba.gob.ar/files/PLIEG-2026-41601330-GDEBA-DPTYLLOPISU.pdf",
  "https://adquisiciones.opisu.gba.gob.ar/files/PLIEG-2026-41505062-GDEBA-DPTYLLOPISU.pdf",
  "https://www.juntaelectoral.gba.gov.ar/escrutinio-definitivo-2025/concejales_distri/2025100.pdf"
];
const sourceUrls = [record.sourceUrl, ...record.relatedSources.map(source => source.url)];
assert.deepEqual(sourceUrls.slice(1), expectedSources);
assert.equal(new Set(sourceUrls).size, sourceUrls.length, "La ficha debe mantener URLs únicas entre fuente principal y complementarias.");
for (const value of sourceUrls) {
  const url = new URL(value);
  assert.equal(url.protocol, "https:");
  assert.equal(url.username, "");
  assert.equal(url.password, "");
}
assert.match(record.relatedSources[2].verification.scope, /capacidad mínima de contratación ARS 1\.271\.280\.786,63/);
assert.match(record.relatedSources[3].verification.scope, /estructura metálica/);
assert.match(record.relatedSources[4].verification.scope, /distrito 100.*Sección Sexta/);

const filterStart = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = html.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Falta el filtro reutilizable de IA Finder.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(filterStart, filterEnd) + ")", { normalizeText });
const base = {
  query: "",
  sector: "all",
  scope: "all",
  section: "all",
  municipality: "all",
  locality: "all",
  stage: "all",
  status: "all",
  verification: "all"
};
assert.equal(filter([record], { ...base, municipality: "Salliqueló" }).length, 1);
assert.equal(filter([record], { ...base, section: "Sexta" }).length, 1);
assert.equal(filter([record], { ...base, section: "Primera" }).length, 0);
assert.equal(filter([record], { ...base, municipality: "Salliqueló", status: "open" }).length, 1);
assert.equal(filter([record], { ...base, query: "polideportivo" }).length, 1);

const table = toExportTable([record], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.ok(column("URL de la fuente") >= 0);
assert.ok(column("Fecha de verificación") >= 0);
assert.ok(column("Fuentes complementarias") >= 0);
assert.equal(table.rows[0][column("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][column("Fecha de verificación")], "2026-12-01");
for (const url of expectedSources) assert.ok(table.rows[0][column("Fuentes complementarias")].includes(url));
assert.ok(html.includes("investment-related-sources"));

console.log("IA Finder Salliqueló OPISU SDO 1/2027: estado, presupuesto, pliegos, requisitos de contratista, clasificación electoral, filtros, exportación y fuentes verificadas.");
