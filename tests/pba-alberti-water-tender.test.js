const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const master = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const id = "alberti-licitacion-57-2026-reacondicionamiento-agua-potable";
const record = catalog.opportunities.find(item => item.id === id);

assert.equal(catalog.schemaVersion, 1);
assert.equal(catalog.updatedAt, "2026-12-01");
assert.equal(catalog.opportunityCount, 150);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);
assert.ok(record, "Falta la Licitación Pública 57/2026 de Alberti.");
assert.ok(!(master.opportunities || []).some(item => item.id === id || JSON.stringify(item).includes("1003-0019-LPU26")), "El proceso ya existe en el catálogo maestro.");

assert.equal(record.recordType, "tender");
assert.equal(record.scope, "provincial");
assert.equal(record.stage, "announced");
assert.equal(record.stageLabel, "Llamado publicado");
assert.equal(record.opportunityStatus, "open");
assert.equal(record.validFrom, "2026-11-18");
assert.equal(record.validUntil, "2026-12-14");
assert.equal(record.sourcePublishedAt, "2026-11-18");
assert.equal(record.sourceUrl, "https://www.minfra.gba.gob.ar/licitacionesV2/bidding/show/1204/");
assert.equal(record.amount.value, 4668836455.90);
assert.equal(record.amount.currency, "ARS");
assert.match(record.amount.basis, /5\.322\.473\.559,73/);
assert.match(record.period, /30\/11\/2026 a las 11:00/);
assert.match(record.period, /02\/12\/2026 a las 16:00/);
assert.match(record.period, /14\/12\/2026 a las 16:00/);
assert.match(record.period, /15\/12\/2026 a las 12:00/);
assert.match(record.description, /200 m³\/h/);
assert.match(record.description, /no acredita adjudicación, contrato firmado ni ejecución física/i);
assert.equal(record.verification.status, "verified");
assert.equal(record.verification.checkedAt, "2026-12-01");
assert.match(record.verification.scope, /No se verificaron acta o asistentes de visita, consultas respondidas, oferentes, adjudicación, contrato ni avance físico/);
assert.equal(record.territorialClassification.province, "Buenos Aires");
assert.equal(record.territorialClassification.level, "municipal");
assert.deepEqual(record.territorialClassification.sections, ["Cuarta"]);
assert.deepEqual(record.territorialClassification.municipalities, ["Alberti"]);
assert.deepEqual(record.territorialClassification.sectionNumbers, [4]);

const section = territories.sections.find(item => item.municipalities.some(municipality => municipality.name === "Alberti"));
assert.equal(section.name, "Cuarta");
assert.equal(section.number, 4);

const related = record.relatedSources || [];
assert.equal(related.length, 2);
const urls = [record.sourceUrl, ...related.map(item => item.url)];
assert.equal(new Set(urls).size, urls.length, "Las URLs de la ficha deben ser únicas.");
for (const url of urls) assert.equal(new URL(url).protocol, "https:");
assert.ok(related.some(item => item.url === "https://boletinoficial.gba.gob.ar/secciones/14517/descargar#page=66"));
assert.ok(related.some(item => item.url === "https://normas.gba.gob.ar/ar-b/resolucion/2026/293/635674"));
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === record.sourceUrl).length, 1);

const start = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const end = html.indexOf("\nfunction investmentStageLabel", start);
assert.ok(start >= 0 && end > start, "Falta el filtro reutilizable de IA Finder.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(start, end) + ")", { normalizeText });
const base = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
for (const filters of [
  { municipality: "Alberti" },
  { section: "Cuarta" },
  { scope: "provincial" },
  { stage: "announced" },
  { status: "open" },
  { verification: "verified" },
  { query: "1003-0019-LPU26" },
  { locality: "Belgrano" }
]) assert.deepEqual(Array.from(filter([record], { ...base, ...filters }), item => item.id), [id]);
assert.equal(filter([record], { ...base, section: "Primera" }).length, 0);
assert.equal(filter([record], { ...base, municipality: "Escobar" }).length, 0);

const { toExportTable } = require("../assets/investment-export.js");
const table = toExportTable([record], catalog);
const column = name => table.headers.indexOf(name);
assert.equal(table.rows.length, 1);
assert.ok(column("URL de la fuente") >= 0);
assert.ok(column("Período") >= 0);
assert.equal(table.rows[0][column("URL de la fuente")], record.sourceUrl);
assert.equal(table.rows[0][column("Período")], record.period);
console.log("IA Finder Alberti: licitación, cronograma, sección Cuarta, filtros, exportación y trazabilidad comprobados.");
