const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const master = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("data/ai-modules.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");

const id = "san-isidro-licitacion-46-2026-hormigon-elaborado";
const item = catalog.opportunities.find(record => record.id === id);
assert.ok(item, "Falta la Licitación Pública 46/2026 de San Isidro.");
assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-11-30");
assert.equal(catalog.opportunityCount, 131);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(record => record.id)).size, catalog.opportunities.length);
assert.ok(!(master.opportunities || []).some(record => record.id === id), "El registro ya existe en el catálogo maestro.");

assert.equal(item.recordType, "tender");
assert.equal(item.scope, "municipal");
assert.equal(item.stage, "announced");
assert.equal(item.opportunityStatus, "open");
assert.equal(item.validFrom, "2026-11-18");
assert.equal(item.validUntil, "2026-12-21");
assert.equal(item.sourcePublishedAt, "2026-11-18");
assert.equal(item.sourceUrl, "https://boletinoficial.gba.gob.ar/secciones/14517/ver");
assert.equal(item.amount.value, 254000810);
assert.equal(item.amount.currency, "ARS");
assert.match(item.period, /21\/12\/2026 a las 10:00/);
assert.match(item.period, /90 días corridos/);
assert.match(item.period, /18 meses/);
assert.match(item.period, /24 horas/);
assert.match(item.description, /H38, H17, H21 y RDC 330/);
assert.match(item.description, /60 m³\/h/);
assert.match(item.territorialRelevance, /10 años/);
assert.match(item.territorialRelevance, /60 km/);
assert.match(item.territorialRelevance, /no es una oportunidad abierta a cualquier pyme/i);
assert.equal(item.verification.status, "verified");
assert.equal(item.verification.checkedAt, "2026-11-30");
assert.match(item.verification.scope, /No se verificaron oferentes, adjudicación, orden de compra/);
assert.equal(item.territorialClassification.province, "Buenos Aires");
assert.equal(item.territorialClassification.level, "municipal");
assert.deepEqual(item.territorialClassification.sections, ["Primera"]);
assert.deepEqual(item.territorialClassification.municipalities, ["San Isidro"]);
assert.deepEqual(item.territorialClassification.sectionNumbers, [1]);
const section = territories.sections.find(section => section.municipalities.some(municipality => municipality.name === "San Isidro"));
assert.equal(section.name, "Primera");
assert.equal(section.number, 1);

const related = item.relatedSources || [];
assert.equal(related.length, 3);
const urls = [item.sourceUrl, ...related.map(source => source.url)];
assert.equal(new Set(urls).size, urls.length, "Las URLs de la ficha deben ser únicas.");
for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.protocol, "https:");
  assert.equal(parsed.username, "");
  assert.equal(parsed.password, "");
}
assert.ok(related.some(source => source.url === "https://www.sanisidro.gob.ar/gobierno/gestion-municipal/compras/licitacion-publica-no-46"));
assert.ok(related.some(source => source.url.endsWith("licitacion_publica_no_46_de_2026-pliego_de_condiciones_particulares.pdf")));
assert.ok(related.some(source => source.url.endsWith("licitacion_publica_no_46_de_2026-pliego_de_especificaciones_tecnicas.pdf")));

const start = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const end = html.indexOf("\nfunction investmentStageLabel", start);
assert.ok(start >= 0 && end > start, "No se encontró el filtro real de IA Finder.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(start, end) + ")", { normalizeText });
const base = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
for (const filters of [
  { municipality: "San Isidro" },
  { section: "Primera" },
  { scope: "municipal" },
  { status: "open" },
  { query: "H38" },
  { query: "Licitación Pública 46/2026" }
]) assert.deepEqual(Array.from(filter([item], { ...base, ...filters }), record => record.id), [id]);
assert.equal(filter([item], { ...base, section: "Tercera" }).length, 0);

const { toExportTable } = require("../assets/investment-export.js");
const table = toExportTable([item], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.ok(column("URL de la fuente") >= 0);
assert.ok(column("Período") >= 0);
assert.equal(table.rows[0][column("URL de la fuente")], item.sourceUrl);
assert.equal(table.rows[0][column("Período")], item.period);

const finderModule = manifest.modules.find(module => module.id === "investment-finder");
assert.ok(finderModule.currentCapability.includes("Licitación Pública municipal 46/2026"));
assert.ok(finderModule.nextStep.includes("LP 46/2026"));
console.log("IA Finder San Isidro: licitación, requisitos de planta, clasificación territorial, filtros, exportación y trazabilidad validados.");
