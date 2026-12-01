const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const master = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("data/ai-modules.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const fixtures = [
  {
    id: "bahia-blanca-licitacion-416r-6190-2026-sendero-parque-independencia",
    process: "416R-6190-2026",
    sourceUrl: "https://www.bahia.gob.ar/compras/data/sum/2026/6190/",
    amount: 151434000,
    opening: "10/12/2026 a las 09:30",
    duration: "45 días corridos",
    capacity: "283.938.750",
    bopaUrl: "https://boletinoficial.gba.gob.ar/secciones/14528/descargar#page=40"
  },
  {
    id: "bahia-blanca-licitacion-417r-5346-2026-repavimentacion-17-mayo-carlos-gardel",
    process: "417R-5346-2026",
    sourceUrl: "https://www.bahia.gob.ar/compras/data/sum/2026/5346/",
    amount: 877402184.70,
    opening: "10/12/2026 a las 10:00",
    duration: "150 días corridos",
    capacity: "1.389.220.125,78",
    bopaUrl: "https://boletinoficial.gba.gob.ar/secciones/14528/descargar#page=40"
  },
  {
    id: "bahia-blanca-licitacion-417r-5541-2026-reductores-velocidad-etapa-2",
    process: "417R-5541-2026",
    sourceUrl: "https://www.bahia.gob.ar/compras/data/sum/2026/5541/",
    amount: 184786545.66,
    opening: "10/12/2026 a las 10:30",
    duration: "60 días corridos",
    capacity: "338.775.333,71",
    bopaUrl: "https://boletinoficial.gba.gob.ar/secciones/14528/descargar#page=41"
  }
];
const records = fixtures.map(item => catalog.opportunities.find(record => record.id === item.id));
assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunityCount, 154);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);
assert.ok(records.every(Boolean), "Deben existir las tres licitaciones municipales de Bahía Blanca.");
assert.equal(new Set(records.map(item => item.id)).size, 3);
assert.equal(new Set(records.map(item => item.sourceUrl)).size, 3);
assert.ok(!master.opportunities.some(item => fixtures.some(fixture => item.id === fixture.id || JSON.stringify(item).includes(fixture.process))), "Un proceso ya existe en el catálogo maestro.");

const bahia = territories.sections
  .flatMap(section => section.municipalities.map(item => ({ ...item, section: section.name, sectionNumber: section.number })))
  .find(item => item.name === "Bahía Blanca");
assert.ok(bahia, "Bahía Blanca debe existir en el padrón territorial.");
assert.equal(bahia.districtCode, "007");
assert.equal(bahia.section, "Sexta");
assert.equal(bahia.sectionNumber, 6);

for (const [index, fixture] of fixtures.entries()) {
  const record = records[index];
  assert.equal(record.recordType, "tender");
  assert.equal(record.scope, "municipal");
  assert.equal(record.stage, "announced");
  assert.equal(record.opportunityStatus, "open");
  assert.equal(record.validFrom, "2026-11-24");
  assert.equal(record.validUntil, null);
  assert.equal(record.sourcePublishedAt, "2026-11-25");
  assert.equal(record.sourceUrl, fixture.sourceUrl);
  assert.equal(record.amount.value, fixture.amount);
  assert.equal(record.amount.currency, "ARS");
  assert.match(record.amount.basis, /no equivale al monto adjudicado ni al gasto ejecutado/i);
  assert.ok(record.period.includes(fixture.opening));
  assert.ok(record.period.includes(fixture.duration));
  assert.ok(record.period.includes(fixture.capacity));
  assert.match(record.period, /no informa una fecha límite de recepción de ofertas separada/i);
  assert.match(record.period, /carecen de validez legal/i);
  assert.match(record.description, /no se afirma adjudicación ni ejecución/i);
  assert.equal(record.verification.status, "verified");
  assert.equal(record.verification.checkedAt, "2026-12-01");
  assert.match(record.verification.scope, /no se publica una fecha separada de recepción de ofertas/i);
  assert.equal(record.territorialClassification.province, "Buenos Aires");
  assert.equal(record.territorialClassification.level, "municipal");
  assert.deepEqual(record.territorialClassification.sections, ["Sexta"]);
  assert.deepEqual(record.territorialClassification.municipalities, ["Bahía Blanca"]);
  assert.deepEqual(record.territorialClassification.sectionNumbers, [6]);
  const urls = [record.sourceUrl, ...record.relatedSources.map(source => source.url)];
  assert.equal(new Set(urls).size, urls.length, "La ficha debe mantener URLs distintas entre fuente principal y complementarias.");
  assert.ok(record.relatedSources.some(source => source.url === fixture.bopaUrl));
  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.username, "");
    assert.equal(parsed.password, "");
  }
}

const filterStart = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = html.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Falta el filtro reutilizable de IA Finder.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(filterStart, filterEnd) + ")", { normalizeText });
const base = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
assert.equal(filter(records, { ...base, municipality: "Bahía Blanca" }).length, 3);
assert.equal(filter(records, { ...base, section: "Sexta" }).length, 3);
assert.equal(filter(records, { ...base, scope: "municipal" }).length, 3);
assert.equal(filter(records, { ...base, status: "open" }).length, 3);
assert.equal(filter(records, { ...base, section: "Tercera" }).length, 0);
for (const fixture of fixtures) {
  assert.equal(filter(records, { ...base, query: fixture.process }).length, 1, "El buscador debe localizar el proceso " + fixture.process);
}

const table = toExportTable(records, catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 3);
assert.ok(column("URL de la fuente") >= 0);
assert.ok(column("Fecha de verificación") >= 0);
assert.ok(column("Fuentes complementarias") >= 0);
for (const [index, fixture] of fixtures.entries()) {
  assert.equal(table.rows[index][column("URL de la fuente")], fixture.sourceUrl);
  assert.equal(table.rows[index][column("Fecha de verificación")], "2026-12-01");
  assert.ok(table.rows[index][column("Fuentes complementarias")].includes(fixture.bopaUrl));
}

const finderModule = manifest.modules.find(item => item.id === "investment-finder");
for (const fixture of fixtures) assert.ok(finderModule.currentCapability.includes(fixture.process));
assert.ok(finderModule.nextStep.includes("417R-5346-2026"));
assert.ok(finderModule.nextStep.includes("417R-5541-2026"));
console.log("IA Finder Bahía Blanca: tres licitaciones municipales, fuentes oficiales, capacidad exigida, Sección Sexta, filtros y exportación verificados.");
