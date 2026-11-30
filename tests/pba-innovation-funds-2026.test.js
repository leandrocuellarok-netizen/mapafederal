
const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = JSON.parse(fs.readFileSync("data/pba-innovation-funds-2026.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const api = require("../assets/pba-innovation-funds.js");

const summary = api.validateDataset(data);
assert.deepEqual(summary, { projectCount: 108, fundCount: 2, sourceCount: 3 });
assert.equal(data.jurisdiction, "Provincia de Buenos Aires");
assert.equal(data.announcement.publishedAt, "2026-11-16");
assert.equal(data.portfolio.announcedInvestment.value, 3800000000);
assert.equal(data.portfolio.universities, 30);
assert.equal(data.portfolio.researchers.minimum, 1000);
assert.equal(data.portfolio.researchers.qualifier, "more_than");
assert.equal(data.portfolio.pymes.minimum, 50);
assert.equal(data.portfolio.pymes.qualifier, "more_than");

const fitba = data.funds.find(item => item.id === "fitba-2026-fifth-edition");
const fonics = data.funds.find(item => item.id === "fonics-2026-first-edition");
assert.equal(fitba.projectCount, 76);
assert.equal(fitba.submittedProjects, 350);
assert.equal(fitba.stage, "announced");
assert.equal(fitba.budgetAnnouncement.value, 3500000000);
assert.equal(api.selectionRatioPct(fitba), 21.7);
assert.equal(fonics.projectCount, 32);
assert.equal(fonics.submittedProjects, 180);
assert.equal(fonics.stage, "awarded");
assert.equal(fonics.awardedAmount.value, 300000000);
assert.equal(fonics.beneficiaries.institutions, 20);
assert.equal(fonics.beneficiaries.municipalities, 14);
assert.equal(fonics.beneficiaries.publicAgencies, 9);
assert.equal(fonics.beneficiaries.businesses, 7);
assert.equal(api.selectionRatioPct(fonics), 17.8);
assert.equal(fonics.maximumPerProject.value, 10000000);
assert.equal(fonics.maximumDurationMonths, 6);
assert.equal(fonics.lineACounterpartMinPct, 20);

assert.equal(data.reconciliation.fitbaCallBudgetArs, 3500000000);
assert.equal(data.reconciliation.fonicsAwardedAmountArs, 300000000);
assert.equal(data.reconciliation.combinedPortfolioAmountArs, 3800000000);
assert.match(data.reconciliation.note, /no deben leerse como desembolsos ejecutados/i);
assert.equal(data.evidence.municipalityNamesPublished, false);
assert.match(data.evidenceLimits.join(" "), /No se publican.*nombres de los 14 municipios/i);

assert.equal(new Set(data.sources.map(item => item.id)).size, data.sources.length);
assert.equal(new Set(data.sources.map(item => item.url)).size, data.sources.length);
for (const source of data.sources) {
  assert.equal(new URL(source.url).protocol, "https:");
  assert.ok(source.checkedAt <= data.checkedAt);
}
assert.equal(data.sources.find(item => item.id === "gba-fitba-fonics-aggregate-2026").publishedAt, "2026-11-16");
assert.equal(data.sources.find(item => item.id === "gba-fitba-fifth-call-budget-2026").publishedAt, "2026-08-06");
assert.equal(data.sources.find(item => item.id === "gba-fonics-awards-2026").publishedAt, "2026-10-21");

for (const id of [
  "pba-innovation-funds", "pba-innovation-title", "pba-innovation-cut",
  "pba-innovation-kpis", "pba-innovation-fund-cards", "pba-innovation-evidence",
  "pba-innovation-note", "pba-innovation-sources", "pba-innovation-status"
]) assert.ok(html.includes('id="' + id + '"'), "Falta el elemento de innovación: " + id);
assert.ok(html.includes('fetch("../data/pba-innovation-funds-2026.json"'));
assert.ok(html.includes("loadPbaInnovationFunds();"));
assert.ok(html.includes("../assets/pba-innovation-funds.js"));
assert.ok(html.includes("No se imputan proyectos a municipios"));
assert.ok(html.includes("no equivale a desembolso ejecutado"));

const inline = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);

const brokenTotal = structuredClone(data);
brokenTotal.funds[0].projectCount += 1;
assert.throws(() => api.validateDataset(brokenTotal), /no concilia/);
const duplicateSource = structuredClone(data);
duplicateSource.sources[1].url = duplicateSource.sources[0].url;
assert.throws(() => api.validateDataset(duplicateSource), /duplicados/);
const insecureSource = structuredClone(data);
insecureSource.sources[0].url = "http://example.org/source";
assert.throws(() => api.validateDataset(insecureSource), /HTTPS/);

console.log("IA Finder innovación: FITBA/FONICS, etapas, montos, cobertura municipal, fuentes y ratios derivados validados.");
