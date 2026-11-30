const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const data = JSON.parse(fs.readFileSync("data/pba-rpie-intelligence.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");

assert.equal(data.schemaVersion, 1);
assert.equal(data.updatedAt, "2026-11-30");
assert.equal(data.jurisdiction, "Provincia de Buenos Aires");
assert.equal(data.program.id, "rpie");
assert.equal(data.program.minimumInvestmentUsd, 5000000);
assert.equal(data.program.submissionDeadline.value, "2027-11");
assert.equal(data.program.submissionDeadline.precision, "month");
assert.equal(data.program.projectStartLimitMonthsBeforeApplication, 6);
assert.equal(data.program.verification.checkedAt, data.updatedAt);
assert.match(data.program.municipalityAdhesionNote, /invita a los municipios a adherir/i);

assert.ok(data.eligibleApplicants.includes("Personas jurídicas"));
assert.ok(data.eligibleSectors.includes("Industria manufacturera"));
assert.ok(data.eligibleSectors.some(item => /minería, energía, petróleo y gas/i.test(item)));
assert.equal(data.projectTypes.length, 3);
assert.ok(data.projectTypes.find(item => item.id === "expansion").condition.includes("30%"));
assert.ok(data.projectTypes.find(item => item.id === "new-process").condition.includes("30%"));

assert.equal(data.investmentExecutionRules.length, 2);
assert.deepEqual(
  data.investmentExecutionRules.map(item => [item.committedInvestmentMinimumPct, item.deadlineYearsFromAdhesion]),
  [[40, 3], [40, 2]]
);
assert.equal(data.baseBenefitTiers.length, 3);
assert.deepEqual(
  data.baseBenefitTiers.map(item => [item.baseExemptionPct, item.baseTermYears, item.maximumApplicableExemptionPct, item.maximumApplicableTermYears]),
  [[30, 5, 65, 15], [25, 4, 60, 14], [20, 3, 55, 13]]
);
assert.equal(data.baseBenefitTiers[2].extendedFiscalStabilityRequestYears, 30);
assert.ok(data.boundaryWarnings.some(item => item.valueUsd === 50000000 && /dos rangos/i.test(item.message)));

assert.equal(data.additionalBenefits.length, 2);
assert.deepEqual(data.additionalBenefits.map(item => [item.exemptionIncrementPct, item.termIncrementYears]), [[10, 2], [5, 1]]);
assert.equal(data.supplierDevelopment.requiredForInvestmentAboveUsd, 50000000);
assert.equal(data.supplierDevelopment.minimumShareOfSupplierPaymentsPct, 50);
assert.match(data.supplierDevelopment.denominatorNote, /no sobre el monto total de inversión/i);
assert.deepEqual(data.supplierDevelopment.stages.map(item => [item.sharePct, item.deadlineMonths]), [[30, 24], [20, 36]]);
assert.ok(data.supplierDevelopment.registryRequiredDocuments.length >= 5);
assert.match(data.supplierDevelopment.registryNote, /no garantiza/i);
assert.equal(data.monitoring.submissionDeadlineBusinessDays, 30);
assert.equal(data.monitoring.informationPeriodAfterOperationsStartYears, 3);
assert.equal(data.applicationProcess.length, 4);

const sourceIds = data.sources.map(item => item.id);
const sourceUrls = data.sources.map(item => item.url);
assert.equal(new Set(sourceIds).size, sourceIds.length, "IDs de fuentes duplicados");
assert.equal(new Set(sourceUrls).size, sourceUrls.length, "URLs de fuentes duplicadas");
const sourceById = new Map(data.sources.map(item => [item.id, item]));
for (const source of data.sources) {
  assert.ok(source.name && source.name.trim());
  assert.equal(new URL(source.url).protocol, "https:");
  assert.match(source.checkedAt, /^\\d{4}-\\d{2}-\\d{2}$/);
  assert.ok(source.checkedAt <= data.updatedAt);
  if (source.publishedAt) assert.match(source.publishedAt, /^\\d{4}-\\d{2}-\\d{2}$/);
}
for (const id of data.program.sourceIds) assert.ok(sourceById.has(id), "Fuente del programa sin correspondencia: " + id);
for (const id of data.supplierDevelopment.sourceIds) assert.ok(sourceById.has(id), "Fuente de proveedores sin correspondencia: " + id);
assert.ok(sourceById.has(data.monitoring.sourceId));
assert.equal(sourceById.get("ley-15510").publishedAt, "2024-11-27");
assert.equal(sourceById.get("decreto-2731-2025").publishedAt, "2025-11-03");
assert.equal(sourceById.get("resolucion-36-2026").publishedAt, "2026-02-13");
assert.equal(sourceById.get("resolucion-1-2026-proveedores").publishedAt, "2026-03-31");
assert.equal(sourceById.get("arba-rn-9-2026").publishedAt, "2026-02-19");
assert.equal(sourceById.get("rpie-brochure-2026-06-01").documentVersion, "2026-06-01");

for (const id of [
  "rpie-dossier", "rpie-dossier-title", "rpie-deadline", "rpie-checked", "rpie-kpis",
  "rpie-applicants", "rpie-sectors", "rpie-project-types", "rpie-start-limit",
  "rpie-amount", "rpie-evaluate", "rpie-result", "rpie-execution-rules",
  "rpie-supplier-summary", "rpie-supplier-stages", "rpie-registry-link",
  "rpie-registry-note", "rpie-registry-benefits", "rpie-supplier-docs",
  "rpie-additional", "rpie-process", "rpie-monitoring", "rpie-sources", "rpie-caveats"
]) {
  assert.ok(html.includes('id="' + id + '"'), "Falta el elemento RPIE: " + id);
}
assert.ok(html.includes('fetch("../data/pba-rpie-intelligence.json"'));
assert.ok(html.includes("loadPbaRpieIntelligence();"));
assert.ok(html.includes("classifyPbaRpieInvestment(amount,data)"));
assert.ok(html.includes("role=\"status\" aria-live=\"polite\""));
assert.ok(html.includes("Los adicionales no se suman automáticamente"));
assert.ok(!html.includes("puntos porcentuales"));

const start = html.indexOf("function classifyPbaRpieInvestment(");
const end = html.indexOf("\nasync function loadPbaRpieIntelligence", start);
assert.ok(start >= 0 && end > start, "Falta el clasificador puro del simulador.");
const classify = vm.runInNewContext("(" + html.slice(start, end) + ")");
assert.equal(classify(NaN, data).status, "invalid");
assert.equal(classify(0, data).status, "invalid");
assert.equal(classify(4999999, data).status, "below-minimum");
assert.equal(classify(5000000, data).tier.id, "tier-5-50");
assert.equal(classify(49999999, data).tier.id, "tier-5-50");
assert.equal(classify(50000000, data).status, "boundary");
assert.equal(classify(50000001, data).tier.id, "tier-50-200");
assert.equal(classify(200000000, data).tier.id, "tier-50-200");
assert.equal(classify(200000001, data).tier.id, "tier-over-200");
assert.equal(classify(200000001, data).extendedStabilityRequestYears, 30);

const inline = [...html.matchAll(/<script([^>]*)>([\\s\\S]*?)<\\/script>/gi)]
  .filter(match => !/application\\/ld\\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);

console.log("IA Finder RPIE: fuentes normativas, elegibilidad, ejecución, proveedores, trazabilidad y límites del simulador validados.");
