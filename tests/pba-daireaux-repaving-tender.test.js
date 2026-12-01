const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const master = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("data/ai-modules.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "daireaux-licitacion-03-2026-repavimentacion-avenida-julio-argentino-roca";
const sourceUrl = "https://daireaux.gob.ar/wp-content/uploads/2026/11/REPAVIMENTACION-AVENIDA-JULIO-ARGENTINO-ROCA.pdf";
const bopaUrl = "https://boletinoficial.gba.gob.ar/secciones/14530/ver#page=135";
const electoralUrl = "https://www.juntaelectoral.gba.gov.ar/escrutinio-definitivo-2025/concejales_distri/2025032.pdf#page=1";
const item = catalog.opportunities.find(record => record.id === id);

assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunityCount, 154);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(record => record.id)).size, catalog.opportunities.length);
assert.ok(item, "Falta la Licitación Pública 03/2026 de Daireaux.");
assert.equal(catalog.opportunities.filter(record => record.id === id).length, 1);
assert.equal(catalog.opportunities.filter(record => record.sourceUrl === sourceUrl).length, 1);
assert.ok(!master.opportunities.some(record => record.id === id || JSON.stringify(record).includes("4022-18.255/2026")), "El proceso ya existe en el catálogo maestro.");

assert.equal(item.recordType, "tender");
assert.equal(item.scope, "municipal");
assert.equal(item.stage, "announced");
assert.equal(item.opportunityStatus, "open");
assert.equal(item.validFrom, "2026-11-24");
assert.equal(item.validUntil, "2026-12-16");
assert.equal(item.sourcePublishedAt, "2026-11-26");
assert.equal(item.sourceUrl, sourceUrl);
assert.equal(item.amount.value, 412117600);
assert.equal(item.amount.currency, "ARS");
assert.match(item.amount.basis, /no equivale al monto adjudicado ni al gasto ejecutado/i);
assert.match(item.period, /16\/12\/2026 a las 11:00/);
assert.match(item.period, /Pliego sin costo/);
assert.match(item.period, /Levalle 150/);
assert.match(item.description, /Expediente 4022-18\.255\/2026/);
assert.match(item.description, /no se afirma adjudicación ni ejecución/i);
assert.match(item.territorialRelevance, /no se infieren lotes, subcontratos/i);
assert.equal(item.verification.status, "verified");
assert.equal(item.verification.checkedAt, "2026-12-01");
assert.match(item.verification.scope, /no se revisaron pliegos completos, oferentes, adjudicación, contrato ni ejecución/i);

assert.equal(item.territorialClassification.province, "Buenos Aires");
assert.equal(item.territorialClassification.level, "municipal");
assert.deepEqual(item.territorialClassification.sections, ["Sexta"]);
assert.deepEqual(item.territorialClassification.municipalities, ["Daireaux"]);
assert.deepEqual(item.territorialClassification.sectionNumbers, [6]);

const daireaux = territories.sections
  .flatMap(section => section.municipalities.map(municipality => ({ ...municipality, section: section.name, sectionNumber: section.number })))
  .find(municipality => municipality.name === "Daireaux");
assert.ok(daireaux, "Daireaux debe existir en el universo de 135 municipios.");
assert.equal(daireaux.districtCode, "032");
assert.equal(daireaux.section, "Sexta");
assert.equal(daireaux.sectionNumber, 6);

const related = item.relatedSources || [];
assert.equal(related.length, 2);
const urls = [item.sourceUrl, ...related.map(source => source.url)];
assert.equal(new Set(urls).size, urls.length, "La ficha debe mantener URLs únicas entre fuente principal y complementarias.");
assert.ok(urls.includes(bopaUrl));
assert.ok(urls.includes(electoralUrl));
for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.protocol, "https:");
  assert.equal(parsed.username, "");
  assert.equal(parsed.password, "");
}

const filterStart = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = html.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart, "Falta el filtro reutilizable de IA Finder.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(filterStart, filterEnd) + ")", { normalizeText });
const base = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
for (const filters of [
  { municipality: "Daireaux" },
  { section: "Sexta" },
  { scope: "municipal" },
  { status: "open" },
  { stage: "announced" },
  { query: "Licitación Pública 03/2026" },
  { query: "avenida Julio Argentino Roca" }
]) assert.deepEqual(Array.from(filter([item], { ...base, ...filters }), record => record.id), [id]);
assert.equal(filter([item], { ...base, section: "Primera" }).length, 0);

const table = toExportTable([item], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.ok(column("URL de la fuente") >= 0);
assert.ok(column("Fecha de verificación") >= 0);
assert.ok(column("Fuentes complementarias") >= 0);
assert.equal(table.rows[0][column("URL de la fuente")], sourceUrl);
assert.equal(table.rows[0][column("Fecha de verificación")], "2026-12-01");
assert.ok(table.rows[0][column("Fuentes complementarias")].includes(bopaUrl));
assert.ok(table.rows[0][column("Fuentes complementarias")].includes(electoralUrl));

const finderModule = manifest.modules.find(module => module.id === "investment-finder");
assert.ok(finderModule.currentCapability.includes("Daireaux"));
assert.ok(finderModule.currentCapability.includes("412.117.600"));
assert.ok(finderModule.nextStep.includes("LP 03/2026 de Daireaux"));
console.log("IA Finder Daireaux LP 03/2026: fuente municipal, Boletín Oficial, presupuesto, cronograma, distrito 032/Sección Sexta, filtros y exportación verificados.");
