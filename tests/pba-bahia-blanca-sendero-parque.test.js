const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const master = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("data/ai-modules.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "bahia-blanca-licitacion-416r-6190-2026-sendero-parque-independencia";
const sourceUrl = "https://www.bahia.gob.ar/compras/data/sum/2026/6190/";
const record = catalog.opportunities.find(item => item.id === id);

assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunityCount, 151);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);
assert.ok(record, "Falta la LP 416R-6190-2026 de Bahía Blanca.");
assert.equal(catalog.opportunities.filter(item => item.id === id).length, 1);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === sourceUrl).length, 1);
assert.ok(!master.opportunities.some(item => item.id === id || JSON.stringify(item).includes("416R-6190-2026")), "El proceso ya existe en el catálogo maestro.");

assert.equal(record.recordType, "tender");
assert.equal(record.scope, "municipal");
assert.equal(record.stage, "announced");
assert.equal(record.opportunityStatus, "open");
assert.equal(record.validFrom, "2026-11-24");
assert.equal(record.validUntil, null);
assert.equal(record.sourcePublishedAt, "2026-11-25");
assert.equal(record.sourceUrl, sourceUrl);
assert.equal(record.amount.value, 151434000);
assert.equal(record.amount.currency, "ARS");
assert.match(record.amount.basis, /no equivale al monto adjudicado ni al gasto ejecutado/i);
assert.match(record.period, /10\/12\/2026 a las 09:30/);
assert.match(record.period, /45 días corridos/);
assert.match(record.period, /20%/);
assert.match(record.period, /283\.938\.750/);
assert.match(record.period, /no informa una fecha límite de recepción de ofertas separada/i);
assert.match(record.period, /carecen de validez legal/i);
assert.match(record.description, /no se afirma adjudicación ni ejecución/i);
assert.match(record.territorialRelevance, /283\.938\.750/);
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-12-01");
assert.match(record.verification.scope, /no se publica una fecha separada de recepción de ofertas/i);

assert.equal(record.territorialClassification.province, "Buenos Aires");
assert.equal(record.territorialClassification.level, "municipal");
assert.deepEqual(record.territorialClassification.sections, ["Sexta"]);
assert.deepEqual(record.territorialClassification.municipalities, ["Bahía Blanca"]);
assert.deepEqual(record.territorialClassification.sectionNumbers, [6]);
const bahia = territories.sections
  .flatMap(section => section.municipalities.map(item => ({ ...item, section: section.name, sectionNumber: section.number })))
  .find(item => item.name === "Bahía Blanca");
assert.ok(bahia, "Bahía Blanca debe existir en el padrón territorial.");
assert.equal(bahia.districtCode, "007");
assert.equal(bahia.section, "Sexta");
assert.equal(bahia.sectionNumber, 6);

const expectedSources = [
  "https://boletinoficial.gba.gob.ar/secciones/14528/descargar#page=40",
  "https://www.bahia.gob.ar/compras1/a_realizar.php?opc=L",
  "https://www.juntaelectoral.gba.gov.ar/escrutinio-definitivo-2025/concejales_distri/2025007.pdf#page=1"
];
assert.equal(record.relatedSources.length, 3);
const sourceUrls = [record.sourceUrl, ...record.relatedSources.map(source => source.url)];
assert.deepEqual(sourceUrls.slice(1), expectedSources);
assert.equal(new Set(sourceUrls).size, sourceUrls.length, "La ficha debe mantener URLs únicas entre fuente principal y complementarias.");
for (const url of sourceUrls) {
  const parsed = new URL(url);
  assert.equal(parsed.protocol, "https:");
  assert.equal(parsed.username, "");
  assert.equal(parsed.password, "");
}
assert.match(record.relatedSources[2].verification.scope, /distrito 007.*Sección Sexta/i);

const filterStart = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = html.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Falta el filtro reutilizable de IA Finder.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(filterStart, filterEnd) + ")", { normalizeText });
const base = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
assert.deepEqual(Array.from(filter([record], { ...base, municipality: "Bahía Blanca" }), item => item.id), [id]);
assert.deepEqual(Array.from(filter([record], { ...base, section: "Sexta" }), item => item.id), [id]);
assert.deepEqual(Array.from(filter([record], { ...base, scope: "municipal" }), item => item.id), [id]);
assert.deepEqual(Array.from(filter([record], { ...base, status: "open" }), item => item.id), [id]);
assert.deepEqual(Array.from(filter([record], { ...base, query: "416R-6190-2026" }), item => item.id), [id]);
assert.equal(filter([record], { ...base, section: "Tercera" }).length, 0);

const table = toExportTable([record], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.ok(column("URL de la fuente") >= 0);
assert.ok(column("Fecha de verificación") >= 0);
assert.ok(column("Fuentes complementarias") >= 0);
assert.equal(table.rows[0][column("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][column("Fecha de verificación")], "2026-12-01");
for (const url of expectedSources) assert.ok(table.rows[0][column("Fuentes complementarias")].includes(url));

const finderModule = manifest.modules.find(item => item.id === "investment-finder");
assert.ok(finderModule.currentCapability.includes("416R-6190-2026"));
assert.ok(finderModule.nextStep.includes("Bahía Blanca"));
console.log("IA Finder Bahía Blanca LP 416R-6190-2026: fuentes municipales y provinciales, cronograma, capacidad mínima, clasificación Sexta, filtros y exportación verificados.");
