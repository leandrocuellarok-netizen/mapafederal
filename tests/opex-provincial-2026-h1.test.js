const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = JSON.parse(fs.readFileSync("data/opex-provincial-2026-h1.json", "utf8"));
const api = require("../assets/opex-provincial-2026.js");

assert.equal(api.validate(data), data);
assert.equal(data.jurisdictions.length, 24);
assert.equal(data.regions.length, 5);
assert.equal(data.period, "Primer semestre de 2026");
assert.equal(data.published, "2026-09-02");
assert.equal(data.checkedAt, "2026-11-30");
assert.equal(data.dataStatus, "provisional");
assert.equal(new Set(data.jurisdictions.map(item => item.id)).size, 24);
assert.equal(new Set(data.jurisdictions.map(item => item.province)).size, 24);

const summary = api.deriveSummary(data);
assert.equal(summary.provincialTotalUsdMillions, 47951);
assert.equal(summary.countryTotalUsdMillions, 49511);
assert.equal(summary.leadingExporter.province, "Buenos Aires");
assert.equal(summary.leadingExporter.exportsUsdMillions, 15965);
assert.equal(summary.fastestGrowth.province, "Catamarca");
assert.equal(summary.fastestGrowth.yearOnYearPct, 119.6);
assert.equal(summary.lowestGrowth.province, "Formosa");
assert.equal(summary.lowestGrowth.yearOnYearPct, -3.3);

const byRegion = Object.fromEntries(data.regions.map(region => [region.name, data.jurisdictions.filter(item => item.region === region.name).length]));
assert.deepEqual(byRegion, { Pampeana: 6, Patagonia: 5, NOA: 6, Cuyo: 3, NEA: 4 });
assert.equal(data.jurisdictions.reduce((sum, item) => sum + item.exportsUsdMillions, 0), 47951);
assert.equal(47951 + 919 + 641, 49511);

const csv = api.toCsv(data);
const lines = csv.trimEnd().split("\r\n");
assert.equal(lines.length, 25);
assert.ok(lines[0].includes("Exportaciones (millones de USD FOB)"));
assert.ok(lines[0].includes("URL") === false);
assert.ok(csv.includes("Primer semestre de 2026"));
assert.ok(csv.includes("https://biblioteca.indec.gob.ar/bases/minde/opex_09_26.pdf"));
assert.ok(csv.includes("2026-11-30"));
assert.equal(api.csvCell("=HYPERLINK(\"https://evil.example\")"), "\"'=HYPERLINK(\"\"https://evil.example\"\")\"");
assert.equal(api.csvCell(" +SUM(A1:A2)"), "\"' +SUM(A1:A2)\"");
assert.equal(api.csvCell("@SUM(1)"), "\"'@SUM(1)\"");
assert.equal(api.csvCell(-3.3), "\"-3.3\"");
assert.equal(api.csvCell(15965), "\"15965\"");

assert.throws(() => api.validate({ ...data, jurisdictions: data.jurisdictions.slice(0, 23) }), /24 jurisdicciones/);
assert.throws(() => api.validate({ ...data, jurisdictions: [{ ...data.jurisdictions[0] }, ...data.jurisdictions.slice(1).map((item, index) => index === 0 ? { ...item, id: data.jurisdictions[0].id } : item)] }), /duplicados/);
assert.throws(() => api.validate({ ...data, sourceUrl: "http://indec.gob.ar/file.pdf" }), /HTTPS/);
assert.throws(() => api.validate({ ...data, jurisdictions: data.jurisdictions.map((item, index) => index === 0 ? { ...item, region: "Región inventada" } : item) }), /región válida/);
assert.throws(() => api.validate({ ...data, reconciliation: { ...data.reconciliation, countryTotalUsdMillions: 1 } }), /conciliación/);
assert.throws(() => api.validate({ ...data, published: "2026-02-30" }), /Fechas/);

console.log("OPEX provincial H1 2026: 24 jurisdicciones, 5 regiones, fechas, estados, fuentes, conciliación, ranking y CSV seguro aprobados.");
