const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));

assert.equal(territories.municipalityCount, 135);
assert.equal(territories.sections.length, 8);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
assert.equal(new Set(catalog.opportunities.map(item => item.id)).size, catalog.opportunities.length);

const firstSection = territories.sections.find(section => section.name === "Primera");
const thirdSection = territories.sections.find(section => section.name === "Tercera");
const moreno = firstSection?.municipalities.find(item => item.name === "Moreno");
assert.ok(moreno, "Moreno debe estar clasificado en la Primera Sección Electoral.");
assert.equal(moreno.intendantName, null, "No completar intendencia sin fuente municipal verificada.");
assert.equal(moreno.politicalSign, null, "No completar signo político sin fuente municipal verificada.");
assert.ok(!thirdSection?.municipalities.some(item => item.name === "Moreno"), "Moreno no debe figurar en la Tercera Sección.");
assert.equal(new Set(territories.sections.flatMap(section => section.municipalities.map(item => item.name))).size, 135);

const expectedDistrictCodeRows = `
001|Adolfo Alsina
002|Alberti
003|Almirante Brown
004|Avellaneda
005|Ayacucho
006|Azul
007|Bahía Blanca
008|Balcarce
009|Baradero
010|Arrecifes
011|Berazategui
012|Berisso
013|Bolívar
014|Bragado
015|Brandsen
016|Campana
017|Cañuelas
018|Capitán Sarmiento
019|Carlos Casares
020|Carlos Tejedor
021|Carmen de Areco
022|Patagones
023|Castelli
024|Colón
025|Coronel Dorrego
026|Coronel Pringles
027|Coronel de Marina Leonardo Rosales
028|Coronel Suárez
029|Chacabuco
030|Chascomús
031|Chivilcoy
032|Daireaux
033|Dolores
034|Ensenada
035|Escobar
036|Esteban Echeverría
037|Exaltación de la Cruz
038|Florencio Varela
039|General Alvarado
040|General Alvear
041|General Arenales
042|General Belgrano
043|General Guido
044|General La Madrid
045|General Las Heras
046|General Lavalle
047|General Madariaga
048|General Paz
049|General Pinto
050|General Pueyrredón
051|General Rodríguez
052|General San Martín
053|San Miguel
054|General Viamonte
055|General Villegas
056|Adolfo Gonzales Chaves
057|Guaminí
058|Hipólito Yrigoyen
059|Benito Juárez
060|Junín
061|La Matanza
062|Lanús
063|La Plata
064|Laprida
065|Las Flores
066|Leandro N. Alem
067|Lincoln
068|Lobería
069|Lobos
070|Lomas de Zamora
071|Luján
072|Magdalena
073|Maipú
074|Mar Chiquita
075|Marcos Paz
076|Mercedes
077|Merlo
078|Monte
079|Moreno
080|Morón
081|Navarro
082|Necochea
083|Nueve de Julio
084|Olavarría
085|Pehuajó
086|Pellegrini
087|Pergamino
088|Pila
089|Pilar
090|Pinamar
091|Puan
092|Quilmes
093|Ramallo
094|Rauch
095|Rivadavia
096|Rojas
097|Roque Pérez
098|Saavedra
099|Saladillo
100|Salliqueló
101|Salto
102|San Andrés de Giles
103|San Antonio de Areco
104|San Cayetano
105|San Fernando
106|San Isidro
107|San Nicolás
108|San Pedro
109|San Vicente
110|Suipacha
111|Tandil
112|Tapalqué
113|Tigre
114|Tornquist
115|Trenque Lauquen
116|Tordillo
117|Tres Arroyos
118|Tres de Febrero
119|La Costa
120|Monte Hermoso
121|Veinticinco de Mayo
122|Vicente López
123|Villa Gesell
124|Villarino
125|Zárate
126|Tres Lomas
127|Florentino Ameghino
128|Presidente Perón
129|José C. Paz
130|Malvinas Argentinas
131|Punta Indio
132|Ezeiza
133|Ituzaingó
134|Hurlingham
135|Lezama
`;
const expectedDistrictCodes = new Map(expectedDistrictCodeRows.trim().split("\n").map(row => {
  const [code, name] = row.split("|");
  return [name, code];
}));
assert.equal(expectedDistrictCodes.size, 135);
assert.equal(new Set(expectedDistrictCodes.values()).size, 135);
const allTerritorialMunicipalities = territories.sections.flatMap(section => section.municipalities);
assert.equal(new Set(allTerritorialMunicipalities.map(item => item.districtCode)).size, 135);
for (const municipality of allTerritorialMunicipalities) {
  assert.equal(municipality.districtCode, expectedDistrictCodes.get(municipality.name), "Código de distrito incorrecto para " + municipality.name);
  assert.deepEqual(municipality.electoralSourceIds, ["bop-13404-secciones-electorales-2025", "junta-electoral-escrutinio-definitivo-2025"]);
  assert.match(municipality.districtCode, /^\d{3}$/);
}
const expectedCodesBySection = {
  "Primera": ["016","035","045","051","052","053","071","075","076","077","079","080","081","089","105","106","110","113","118","122","129","130","133","134"],
  "Segunda": ["009","010","018","021","024","037","087","093","096","101","102","103","107","108","125"],
  "Tercera": ["003","004","011","012","015","017","034","036","038","061","062","069","070","072","092","109","128","131","132"],
  "Cuarta": ["002","014","019","020","029","031","041","049","054","055","058","060","066","067","083","085","095","115","127"],
  "Quinta": ["005","008","023","030","033","039","042","043","046","047","048","050","065","068","073","074","078","082","088","090","094","104","111","116","119","123","135"],
  "Sexta": ["001","007","022","025","026","027","028","032","044","056","057","059","064","086","091","098","100","114","117","120","124","126"],
  "Séptima": ["006","013","040","084","097","099","112","121"],
  "Octava / Capital": ["063"]
};
for (const section of territories.sections) {
  assert.deepEqual(section.municipalities.map(item => item.districtCode).sort(), expectedCodesBySection[section.name].slice().sort(), "Códigos de distrito incorrectos en " + section.name);
}
assert.equal(moreno.districtCode, "079");
assert.equal(firstSection.municipalities.find(item => item.name === "Escobar").districtCode, "035");
assert.equal(territories.sections.find(section => section.name === "Octava / Capital").municipalities[0].districtCode, "063");

assert.equal(new Set(territories.sources.map(source => source.url)).size, territories.sources.length);
const idebaSource = territories.sources.find(source => source.url === "https://catalogo.datos.gba.gob.ar/dataset/secciones-electorales");
assert.ok(idebaSource, "Falta el recurso oficial de secciones electorales de IDEBA/IGN.");
assert.equal(idebaSource.publisher, "IDEBA / IGN");
assert.equal(idebaSource.resourceUpdatedAt, "2026-11-04");
assert.equal(idebaSource.checkedAt, "2026-12-01");
assert.match(idebaSource.verificationScope, /descarga del CSV no estuvo disponible para cotejo fila por fila/i);
const bopSectionSource = territories.sources.find(source => source.id === "bop-13404-secciones-electorales-2025");
const juntaResultsSource = territories.sources.find(source => source.id === "junta-electoral-escrutinio-definitivo-2025");
assert.ok(bopSectionSource, "Falta la tabla oficial del Boletín Oficial de 2025.");
assert.ok(juntaResultsSource, "Falta la resolución oficial del escrutinio definitivo 2025.");
assert.equal(bopSectionSource.publishedAt, "2025-04-07");
assert.equal(juntaResultsSource.publishedAt, "2025-09-26");
assert.equal(territories.electoralClassification.status, "verified");
assert.equal(territories.electoralClassification.checkedAt, "2026-12-01");
assert.deepEqual(territories.electoralClassification.sourceIds, [bopSectionSource.id, juntaResultsSource.id]);
assert.match(territories.electoralClassification.scope, /CSV IDEBA\/IGN.*no estuvo disponible/i);
assert.ok(territories.sources.some(source => source.url === "https://www.juntaelectoral.gba.gov.ar/mapa-provincia-bsas.php"));


const start = html.indexOf("function buildPbaMunicipalCoverage(");
const end = html.indexOf("\nfunction renderPbaCoverage", start);
assert.ok(start >= 0 && end > start, "Falta la función de cobertura municipal.");
const buildCoverage = vm.runInNewContext("(" + html.slice(start, end) + ")");
const result = buildCoverage(territories, catalog.opportunities);

assert.equal(result.municipalityCount, 135);
assert.equal(result.coveredMunicipalityCount, 43);
assert.equal(result.unrecordedMunicipalityCount, 92);
assert.equal(result.anyLocatedMunicipalityCount, 58);
assert.equal(result.provincialOnlyMunicipalityCount, 15);
assert.equal(result.unlocatedMunicipalityCount, 77);
assert.equal(result.municipalRecordCount, 119);
assert.deepEqual(
  result.sections.map(item => [item.name, item.covered, item.located, item.provincialOnly, item.total]),
  [
    ["Primera", 14, 17, 3, 24],
    ["Segunda", 3, 5, 2, 15],
    ["Tercera", 10, 12, 2, 19],
    ["Cuarta", 3, 6, 3, 19],
    ["Quinta", 5, 9, 4, 27],
    ["Sexta", 5, 6, 1, 22],
    ["Séptima", 2, 2, 0, 8],
    ["Octava / Capital", 1, 1, 0, 1]
  ]
);
assert.equal(result.sections.reduce((sum, item) => sum + item.covered, 0), 43);
assert.equal(result.sections.reduce((sum, item) => sum + item.located, 0), 58);
assert.equal(result.sections.reduce((sum, item) => sum + item.provincialOnly, 0), 15);
assert.equal(result.sections.reduce((sum, item) => sum + item.unlocated, 0), 77);
assert.equal(result.sections.reduce((sum, item) => sum + item.total, 0), 135);

for (const id of ["pba-coverage", "pba-coverage-title", "pba-coverage-cut", "pba-coverage-kpis", "pba-coverage-grid", "pba-coverage-note"]) {
  assert.ok(html.includes('id="' + id + '"'), "Falta el elemento de cobertura: " + id);
}
assert.ok(html.includes("renderPbaCoverage();"));
assert.ok(html.includes("Cobertura municipal y territorial de oportunidades"));
assert.ok(html.includes("Municipios con registros territorialmente localizados, de cualquier alcance"));
assert.ok(html.includes("Municipios adicionales con registros provinciales localizados"));
assert.ok(html.includes("grid-template-columns:repeat(4,minmax(0,1fr))"));
assert.ok(html.includes("@media(max-width:850px){.pba-coverage-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}"));

const coverageNodes = new Map([
  ["pba-coverage", {}],
  ["pba-coverage-kpis", { innerHTML: "" }],
  ["pba-coverage-grid", { innerHTML: "" }],
  ["pba-coverage-note", { innerHTML: "" }],
  ["pba-coverage-cut", { textContent: "" }]
]);
const renderStart = html.indexOf("function renderPbaCoverage(){");
const renderEnd = html.indexOf("\nfunction ", renderStart + 10);
assert.ok(renderStart >= 0 && renderEnd > renderStart, "Falta el renderizador de cobertura territorial.");
const renderCoverage = vm.runInNewContext("(" + html.slice(renderStart, renderEnd) + ")", {
  document: { getElementById: id => coverageNodes.get(id) || null },
  buildPbaMunicipalCoverage: buildCoverage,
  pbaTerritoryData: territories,
  investmentLoadError: false,
  investmentOpportunities: catalog.opportunities,
  investmentMetadata: catalog,
  escapeHtml: value => String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character])
});
renderCoverage();
assert.ok(coverageNodes.get("pba-coverage-kpis").innerHTML.includes("58 / 135"));
assert.ok(coverageNodes.get("pba-coverage-kpis").innerHTML.includes(">15</strong>"));
assert.ok(coverageNodes.get("pba-coverage-kpis").innerHTML.includes(">77</strong>"));
assert.ok(coverageNodes.get("pba-coverage-grid").innerHTML.includes("71% con ubicación total (17 / 24)"));
assert.ok(coverageNodes.get("pba-coverage-note").innerHTML.includes("15 municipios adicionales"));
assert.ok(coverageNodes.get("pba-coverage-note").innerHTML.includes("brecha documental"));
assert.ok(coverageNodes.get("pba-coverage-note").innerHTML.includes('rel="noopener noreferrer"'));

assert.ok(html.includes('id="pba-territory-provenance"'));
assert.ok(html.includes("renderPbaTerritoryProvenance(td);"));
const provenanceStart = html.indexOf("function renderPbaTerritoryProvenance(data){");
const provenanceEnd = html.indexOf("\nfunction renderPbaTerritories", provenanceStart);
assert.ok(provenanceStart >= 0 && provenanceEnd > provenanceStart, "Falta el renderizador de fuentes electorales.");
const provenanceRoot = { innerHTML: "" };
const renderProvenance = vm.runInNewContext("(" + html.slice(provenanceStart, provenanceEnd) + ")", {
  document: { getElementById: id => id === "pba-territory-provenance" ? provenanceRoot : null },
  safeUrl: value => { try { const url = new URL(value); return url.protocol === "https:" ? url.href : "#"; } catch { return "#"; } },
  escapeHtml: value => String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character])
});
renderProvenance(territories);
assert.ok(provenanceRoot.innerHTML.includes("Junta Electoral PBA"));
assert.ok(provenanceRoot.innerHTML.includes("IDEBA / IGN"));
assert.ok(provenanceRoot.innerHTML.includes("2026-11-04"));
assert.ok(provenanceRoot.innerHTML.includes("Publicación: 2025-09-26"));
assert.ok(provenanceRoot.innerHTML.includes("descarga del CSV no estuvo disponible para cotejo fila por fila"));
assert.ok(provenanceRoot.innerHTML.includes('rel="noopener noreferrer"'));
renderProvenance({ sources: [{ name: "<img src=x>", url: "javascript:alert(1)", checkedAt: "2026-11-30" }] });
assert.ok(!provenanceRoot.innerHTML.includes("<img"));
assert.ok(!provenanceRoot.innerHTML.includes("javascript:"));

const territoryRoot = { innerHTML: "" };
const territoryValues = { "investment-section": "Primera", "investment-municipality": "Moreno", "investment-locality": "all" };
const renderTerritoriesStart = html.indexOf("function renderPbaTerritories(){");
const renderTerritoriesEnd = html.indexOf("\nfunction ", renderTerritoriesStart + 1);
assert.ok(renderTerritoriesStart >= 0 && renderTerritoriesEnd > renderTerritoriesStart, "Falta el renderizador de fichas municipales.");
const renderTerritories = vm.runInNewContext("(" + html.slice(renderTerritoriesStart, renderTerritoriesEnd) + ")", {
  document: { getElementById: id => id === "pba-territory-list" ? territoryRoot : { value: territoryValues[id] } },
  pbaTerritoryData: territories,
  safeUrl: value => { try { const url = new URL(value); return url.protocol === "https:" ? url.href : "#"; } catch { return "#"; } },
  escapeHtml: value => String(value ?? "").replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character])
});
renderTerritories();
assert.ok(territoryRoot.innerHTML.includes("Código de distrito:</strong> 079"));
assert.ok(territoryRoot.innerHTML.includes("Boletín Oficial PBA"));
assert.ok(territoryRoot.innerHTML.includes("Junta Electoral PBA"));
assert.ok(territoryRoot.innerHTML.includes('rel="noopener noreferrer"'));
assert.ok(territoryRoot.innerHTML.includes("Pendiente de verificación"));

assert.ok(html.includes("La ausencia de registros es una brecha documental y no demuestra ausencia de actividad, licitaciones o inversión."));
assert.ok(html.includes("https://catalogo.datos.gba.gob.ar/dataset/parques-industriales"));

const inline = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/application\/ld\+json/.test(match[1]) && !/src=/.test(match[1]))
  .map(match => match[2]);
for (const code of inline) new Function(code);


const chivilcoyRecords = catalog.opportunities.filter(item => item.territorialClassification?.municipalities?.includes("Chivilcoy"));
assert.deepEqual(chivilcoyRecords.map(item => item.id).sort(), [
  "chivilcoy-licitacion-7-2026-plataforma-seguridad",
  "chivilcoy-licitacion-8-2026-residuos-patogenicos"
].sort());
assert.ok(chivilcoyRecords.every(item => item.scope === "municipal" && item.stage === "announced" && item.opportunityStatus === "open"));
assert.ok(chivilcoyRecords.every(item => item.verification.status === "verified" && item.verification.checkedAt === "2026-11-30"));
assert.ok(chivilcoyRecords.every(item => item.territorialClassification.sections[0] === "Cuarta" && item.territorialClassification.sectionNumbers[0] === 4));
assert.equal(chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-7-2026-plataforma-seguridad").amount.value, 241200000);
assert.equal(chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-8-2026-residuos-patogenicos").amount.value, 174000000);
const chivilcoyLp7 = chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-7-2026-plataforma-seguridad");
const chivilcoyLp8 = chivilcoyRecords.find(item => item.id === "chivilcoy-licitacion-8-2026-residuos-patogenicos");
assert.equal(chivilcoyLp7.sourcePublishedAt, "2026-11-10");
assert.equal(chivilcoyLp7.sourceUrl, "https://boletinoficial.gba.gob.ar/secciones/14500/descargar#page=90");
assert.equal(chivilcoyLp8.sourcePublishedAt, "2026-11-18");
assert.equal(chivilcoyLp8.sourceUrl, "https://boletinoficial.gba.gob.ar/secciones/14517/descargar#page=79");
assert.ok(chivilcoyLp7.relatedSources.some(source => source.url.endsWith("Pliego-Clausulas-Generales-y-Particulares-N7.pdf")));
assert.ok(chivilcoyLp8.relatedSources.some(source => source.url.endsWith("Pliegos-Clausulas-Generales-y-Particulares.pdf")));

for (const item of chivilcoyRecords) {
  const urls = [item.sourceUrl, ...(item.relatedSources || []).map(source => source.url)];
  assert.equal(new Set(urls).size, urls.length, "URLs duplicadas en " + item.id);
  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.username, "");
    assert.equal(parsed.password, "");
  }
}
const filterStart = html.indexOf("function filterInvestmentOpportunities(records,filters){");
const filterEnd = html.indexOf("\nfunction investmentStageLabel", filterStart);
assert.ok(filterStart >= 0 && filterEnd > filterStart);
const normalizeText = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
const filter = vm.runInNewContext("(" + html.slice(filterStart, filterEnd) + ")", { normalizeText });
const baseFilters = { query: "", sector: "all", scope: "all", section: "all", municipality: "all", locality: "all", stage: "all", status: "all", verification: "all" };
assert.deepEqual(Array.from(filter(chivilcoyRecords, { ...baseFilters, municipality: "Chivilcoy" }), item => item.id).sort(), chivilcoyRecords.map(item => item.id).sort());
assert.deepEqual(Array.from(filter(chivilcoyRecords, { ...baseFilters, section: "Cuarta" }), item => item.id).sort(), chivilcoyRecords.map(item => item.id).sort());
assert.equal(filter(chivilcoyRecords, { ...baseFilters, section: "Primera" }).length, 0);
const { toExportTable } = require("../assets/investment-export.js");
const exported = toExportTable(chivilcoyRecords, catalog);
assert.equal(exported.rows.length, 2);
assert.ok(exported.headers.includes("URL de la fuente"));

console.log("IA Finder: cobertura municipal y territorial, brechas provinciales, filtros y exportación validados.");
