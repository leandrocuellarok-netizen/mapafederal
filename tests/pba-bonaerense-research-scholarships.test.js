const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const { toExportTable } = require("../assets/investment-export.js");

const id = "cic-becas-bonaerenses-investigacion-bbi27-2026";
const item = catalog.opportunities.find(record => record.id === id);
assert.ok(item, "Falta la convocatoria BBI27.");
assert.equal(catalog.updatedAt, "2026-11-30");
assert.equal(catalog.opportunityCount, 129);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(record => record.id)).size, catalog.opportunities.length);
assert.equal(catalog.opportunities.filter(record => record.sourceUrl === item.sourceUrl).length, 1);

assert.equal(item.recordType, "public_program");
assert.equal(item.scope, "provincial");
assert.equal(item.stage, "announced");
assert.equal(item.stageLabel, "Convocatoria abierta");
assert.equal(item.opportunityStatus, "open");
assert.equal(item.amount, null);
assert.equal(item.validFrom, "2026-11-16");
assert.equal(item.validUntil, "2026-12-15");
assert.equal(item.sourcePublishedAt, "2026-11-16");
assert.equal(item.sourceUrl, "https://www.cic.gba.gob.ar/abre-una-nueva-convocatoria-de-becas-bonaerenses-de-investigacion/");
assert.match(item.period, /15\/12\/2026, hasta las 23:59/);
assert.match(item.period, /SIGEVA-CIC/);
assert.match(item.description, /24 becas doctorales/);
assert.match(item.description, /14 universidades bonaerenses/);
assert.match(item.description, /UNAB, UNAHUR, UNCPBA, UNGS, UNLu, UNLaM, UNSAM, UNAJ, UNMDP, UNM, UNLa, UNQ, UPSO y UPE/);
assert.match(item.description, /No es un subsidio a empresas/);
assert.equal(item.territorialClassification.province, "Buenos Aires");
assert.equal(item.territorialClassification.level, "province");
assert.deepEqual(item.territorialClassification.sections, []);
assert.deepEqual(item.territorialClassification.municipalities, []);
assert.deepEqual(item.territorialClassification.sectionNumbers, []);
assert.equal(item.verification.status, "verified");
assert.equal(item.verification.checkedAt, "2026-11-30");
assert.match(item.verification.scope, /No se incorpora monto de estipendio/);

assert.equal(item.relatedSources.length, 2);
const relatedUrls = item.relatedSources.map(source => source.url);
assert.equal(new Set(relatedUrls).size, relatedUrls.length);
assert.ok(relatedUrls.includes("https://www.cic.gba.gob.ar/convocatorias/becas-bonaerenses-de-investigacion-bbi27/"));
assert.ok(relatedUrls.includes("https://www.cic.gba.gob.ar/wp-content/uploads/2026/11/BBI27-Becas-Bonaerenses-Bases.docx-1.pdf"));
for (const source of item.relatedSources) {
  assert.ok(source.label && source.label.trim());
  const url = new URL(source.url);
  assert.equal(url.protocol, "https:");
  assert.equal(url.username, "");
  assert.equal(url.password, "");
}

const start = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const end = html.indexOf("\nfunction investmentStageLabel", start);
assert.ok(start >= 0 && end > start, "No se encontró el filtro real de IA Finder.");
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(start, end) + ")", { normalizeText });
const base = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
assert.equal(filter([item], { ...base, status: "open" }).length, 1);
assert.equal(filter([item], { ...base, query: "SIGEVA" }).length, 1);
assert.equal(filter([item], { ...base, query: "Bases y condiciones" }).length, 1);
assert.equal(filter([item], { ...base, query: "15/12/2026" }).length, 1);
assert.equal(filter([item], { ...base, query: "UNGS" }).length, 1);
assert.equal(filter([item], { ...base, section: "Sexta" }).length, 1);
assert.equal(filter([item], { ...base, municipality: "Escobar" }).length, 1);
assert.equal(filter([item], { ...base, status: "closed" }).length, 0);

const table = toExportTable(catalog.opportunities, catalog);
assert.equal(table.rows.length, 129);
const column = name => table.headers.indexOf(name);
assert.ok(column("Fuentes complementarias") >= 0);
const exported = table.rows.find(row => row[column("ID")] === id);
assert.ok(exported);
assert.equal(exported[column("Estado de oportunidad (código)")], "open");
assert.equal(exported[column("URL de la fuente")], item.sourceUrl);
assert.ok(exported[column("Fuentes complementarias")].includes(relatedUrls[0]));
assert.ok(exported[column("Fuentes complementarias")].includes(relatedUrls[1]));
assert.ok(html.includes("Fuentes complementarias"));
assert.ok(!html.includes("Expedientes ambientales complementarios"));

console.log("IA Finder BBI27: convocatoria, alcance provincial, vigencia, requisitos, fuentes secundarias, filtros y exportación trazable validados.");
