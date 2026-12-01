const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const master = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "general-alvarado-licitacion-6-2026-puesta-en-valor-frente-maritimo-miramar";
const municipalUrl = "https://mga.gov.ar/2o-llamado-a-licitacion-publica-no-06-2026/";
const bulletinUrl = "https://boletinoficial.gba.gob.ar/secciones/14523/descargar#page=79";
const record = catalog.opportunities.find(item => item.id === id);

assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(catalog.opportunities.length, 150);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);
assert.ok(record, "Falta la LP 6/2026 (segundo llamado) de General Alvarado.");
assert.equal(master.opportunities.filter(item => item.id === id).length, 1, "El proceso debe conservar un único ID en el catálogo maestro.");

assert.equal(record.recordType, "tender");
assert.equal(record.scope, "municipal");
assert.equal(record.stage, "announced");
assert.equal(record.opportunityStatus, "open");
assert.equal(record.validFrom, "2026-11-20");
assert.equal(record.validUntil, "2026-12-03");
assert.equal(record.sourcePublishedAt, "2026-11-20");
assert.equal(record.sourceUrl, bulletinUrl);
assert.match(record.sourceName, /edición 30366.*página 79/i);
assert.equal(record.amount.value, 386017911.12);
assert.equal(record.amount.currency, "ARS");
assert.match(record.amount.basis, /no equivale al monto adjudicado ni al gasto ejecutado/i);
assert.match(record.period, /26\/11\/2026 al 02\/12\/2026/);
assert.match(record.period, /03\/12\/2026 a las 09:45/);
assert.match(record.period, /03\/12\/2026 a las 10:00/);
assert.match(record.description, /no se infiere adjudicación ni ejecución/i);
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-12-01");
assert.match(record.verification.scope, /aviso oficial de la Municipalidad de General Alvarado/i);
assert.match(record.verification.scope, /Decreto 2267\/2026/);
assert.match(record.verification.scope, /No se revisó el pliego técnico completo ni se verificaron oferentes, acta de apertura, adjudicación, contrato o ejecución/i);

assert.equal(record.territorialClassification.province, "Buenos Aires");
assert.equal(record.territorialClassification.level, "municipal");
assert.deepEqual(record.territorialClassification.sections, ["Quinta"]);
assert.deepEqual(record.territorialClassification.municipalities, ["General Alvarado"]);
assert.deepEqual(record.territorialClassification.sectionNumbers, [5]);
const generalAlvarado = territories.sections
  .flatMap(section => section.municipalities.map(municipality => ({ ...municipality, section: section.name, sectionNumber: section.number })))
  .find(municipality => municipality.name === "General Alvarado");
assert.ok(generalAlvarado, "Falta General Alvarado en el padrón territorial.");
assert.equal(generalAlvarado.districtCode, "039");
assert.equal(generalAlvarado.section, "Quinta");
assert.equal(generalAlvarado.sectionNumber, 5);

assert.ok(Array.isArray(record.relatedSources));
assert.equal(record.relatedSources.length, 1);
assert.equal(record.relatedSources[0].url, municipalUrl);
assert.equal(record.relatedSources[0].sourceName, "Municipalidad de General Alvarado");
assert.equal(record.relatedSources[0].verification.checkedAt, "2026-12-01");
const urls = [record.sourceUrl, ...record.relatedSources.map(source => source.url)];
assert.equal(new Set(urls).size, urls.length, "Las URLs de la ficha deben ser únicas.");
for (const value of urls) {
  const url = new URL(value);
  assert.equal(url.protocol, "https:");
  assert.equal(url.username, "");
  assert.equal(url.password, "");
}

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
for (const filters of [
  { ...base, municipality: "General Alvarado" },
  { ...base, section: "Quinta" },
  { ...base, status: "open" },
  { ...base, query: "baños públicos" },
  { ...base, query: "2267/2026" }
]) {
  const matches = filter([record], filters);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].id, id);
}
assert.equal(filter([record], { ...base, section: "Primera" }).length, 0);
assert.equal(filter([record], { ...base, municipality: "Miramar" }).length, 0);

const table = toExportTable([record], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.ok(column("URL de la fuente") >= 0);
assert.ok(column("Fecha de verificación") >= 0);
assert.ok(column("Fuentes complementarias") >= 0);
assert.equal(table.rows[0][column("URL de la fuente")], bulletinUrl);
assert.equal(table.rows[0][column("Fecha de verificación")], "2026-12-01");
assert.ok(table.rows[0][column("Fuentes complementarias")].includes(municipalUrl));
assert.ok(html.includes("investment-related-sources"), "La ficha debe mostrar fuentes complementarias.");

console.log("IA Finder General Alvarado LP 6/2026: fuentes municipales y BOPBA, cronograma, monto, sección Quinta, filtros, exportación y no adjudicación verificados.");
