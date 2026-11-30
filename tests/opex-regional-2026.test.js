"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");

const data = JSON.parse(fs.readFileSync("data/opex-regional-2026.json", "utf8"));
const html = fs.readFileSync("nodos-estrategicos/index.html", "utf8");
const expected = [
  ["Pampeana", 15.2],
  ["Patagonia", 51.7],
  ["NOA", 68.2],
  ["Cuyo", 14.1],
  ["NEA", 14.6]
];

assert.equal(data.title, "Pulso regional de exportaciones de bienes");
assert.equal(data.period, "Primer semestre de 2026");
assert.equal(data.published, "2026-09-02");
assert.equal(data.publisher, "INDEC");
assert.equal(data.unit, "variación interanual porcentual");
const source = new URL(data.sourceUrl);
assert.equal(source.protocol, "https:");
assert.equal(source.hostname, "www.indec.gob.ar");
assert.equal(data.regions.length, 5);
assert.deepEqual(data.regions.map(item => [item.region, item.yearOnYearPct]), expected);
assert.equal(new Set(data.regions.map(item => item.id)).size, 5, "IDs regionales duplicados");
assert.equal(new Set(data.regions.map(item => item.region)).size, 5, "Regiones duplicadas");
for (const item of data.regions) {
  assert.match(item.id, /^[a-z]+$/);
  assert.ok(Number.isFinite(item.yearOnYearPct));
  assert.ok(item.yearOnYearPct > -100);
}
assert.equal(data.verification.status, "verified");
assert.equal(data.verification.checkedAt, "2026-11-29");
assert.ok(data.verification.scope.includes("no incorpora valores absolutos por provincia"));
assert.ok(html.includes('id="regional-opex"'));
assert.ok(html.includes('id="regional-opex-grid"'));
assert.ok(html.includes('id="regional-opex-source"'));
assert.ok(html.includes('fetch("../data/opex-regional-2026.json"'));
assert.ok(html.includes("function loadRegionalOpex()"));
assert.ok(html.includes("loadRegionalOpex();"));
assert.ok(html.includes("escapeHtml(item.region)"));
assert.ok(html.includes("safeUrl(data.sourceUrl)"));
assert.ok(html.includes("la tabla provincial siguiente incorpora los 24 totales jurisdiccionales"));
assert.ok(html.includes('id="provincial-opex-2026"'));
assert.ok(html.includes('id="provincial-opex-content"'));
assert.ok(html.includes('../assets/opex-provincial-2026.js'));
console.log("OPEX regional 1S 2026: 5 regiones, valores, fuente, período, IDs, trazabilidad y renderizado verificados.");

const provincial = JSON.parse(fs.readFileSync("data/provincial-profiles.json", "utf8"));
const expectedRubros = {
  "Buenos Aires": {PP:6920,MOA:9867,MOI:11664,CyE:3233,page:6},
  "CABA": {PP:0,MOA:36,MOI:373,CyE:0,page:6},
  "Córdoba": {PP:5017,MOA:4280,MOI:1594,CyE:22,page:7},
  "Entre Ríos": {PP:1257,MOA:673,MOI:114,CyE:72,page:7},
  "La Pampa": {PP:669,MOA:221,MOI:9,CyE:40,page:8},
  "Santa Fe": {PP:2634,MOA:11919,MOI:1500,CyE:137,page:8},
  "Chubut": {PP:667,MOA:91,MOI:1073,CyE:2135,page:10},
  "Neuquén": {PP:61,MOA:23,MOI:68,CyE:4382,page:10},
  "Río Negro": {PP:326,MOA:117,MOI:7,CyE:221,page:11},
  "Santa Cruz": {PP:437,MOA:75,MOI:2094,CyE:347,page:11},
  "Tierra del Fuego": {PP:74,MOA:22,MOI:44,CyE:351,page:12},
  "Catamarca": {PP:24,MOA:12,MOI:366,CyE:0,page:14},
  "Jujuy": {PP:523,MOA:165,MOI:571,CyE:0,page:14},
  "La Rioja": {PP:7,MOA:115,MOI:41,CyE:0,page:15},
  "Salta": {PP:791,MOA:110,MOI:502,CyE:28,page:15},
  "Santiago del Estero": {PP:731,MOA:65,MOI:0,CyE:0,page:16},
  "Tucumán": {PP:257,MOA:373,MOI:335,CyE:2,page:16},
  "Mendoza": {PP:208,MOA:995,MOI:233,CyE:103,page:18},
  "San Juan": {PP:64,MOA:181,MOI:1857,CyE:0,page:18},
  "San Luis": {PP:370,MOA:179,MOI:138,CyE:0,page:19},
  "Chaco": {PP:152,MOA:79,MOI:4,CyE:0,page:21},
  "Corrientes": {PP:179,MOA:114,MOI:43,CyE:0,page:21},
  "Formosa": {PP:24,MOA:5,MOI:0,CyE:0,page:22},
  "Misiones": {PP:107,MOA:260,MOI:166,CyE:0,page:22}
};
assert.equal(provincial.profiles.length, 24);
assert.equal(new Set(provincial.profiles.map(profile => profile.province)).size, 24);
assert.equal(new Set(provincial.profiles.map(profile => profile.profileUrl)).size, 24);
assert.equal(provincial.verification.status, "verified");
assert.equal(provincial.verification.checkedAt, "2026-11-30");
assert.ok(provincial.verification.scope.includes("cuatro grandes rubros"));
for (const profile of provincial.profiles) {
  const expected = expectedRubros[profile.province];
  assert.ok(expected, "Jurisdicción inesperada: " + profile.province);
  assert.deepEqual(profile.rubrosUsdMillions, {PP:expected.PP,MOA:expected.MOA,MOI:expected.MOI,CyE:expected.CyE});
  assert.equal(profile.sourcePage, expected.page);
  assert.ok(Object.values(profile.rubrosUsdMillions).every(value => Number.isInteger(value) && value >= 0));
  const totalRubros = Object.values(profile.rubrosUsdMillions).reduce((sum, value) => sum + value, 0);
  assert.ok(Math.abs(totalRubros - profile.exportsUsdMillions) <= 1, "Diferencia superior al redondeo para " + profile.province);
}
assert.ok(html.includes('id="profile-sector"'));
assert.ok(html.includes("dominantExportRubro(profile)"));
assert.ok(html.includes("p.rubrosUsdMillions[code]"));
assert.ok(html.includes("profile-mix-legend"));
assert.ok(html.includes("Rubro líder:"));
const exportStart = html.indexOf("function exportVisibleProfiles(){");
const exportEnd = html.indexOf("\nfunction exportProvinceBrief(){", exportStart);
assert.ok(exportStart >= 0 && exportEnd > exportStart);
const profileExport = html.slice(exportStart, exportEnd);
for (const field of ["PP USD millones","MOA USD millones","MOI USD millones","CyE USD millones","Rubro líder","Página del cuadro provincial INDEC"]) {
  assert.ok(profileExport.includes(field), "Falta campo de exportación: " + field);
}
assert.ok(html.includes("Composición exportadora (millones de USD)"));
assert.ok(html.includes("Página del cuadro provincial INDEC:"));
console.log("OPEX provincial 2025: 24 perfiles, cuatro grandes rubros, páginas de fuente, filtro sectorial y exportaciones trazables verificados.");

