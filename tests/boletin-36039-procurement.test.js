const assert=require("node:assert/strict");
const catalog=require("../data/investment-opportunities.json");
const news=require("../data/news.json");
const expected={"armada-licitacion-0580-2026-equipos-insumos-buceo":["closed","2026-12-04","2026-11-24"],"armada-licitacion-0586-2026-insumos-comodato-hematologia":["open","2026-12-09","2026-11-25"],"ejercito-licitacion-0898-2026-protesis-ortesis-equipos-programa-18":["closed","2026-12-03","2026-11-24"],"ejercito-licitacion-0912-2026-medicamentos-programa-18":["closed","2026-12-03","2026-11-24"],"ejercito-licitacion-0915-2026-residuos-patogenos-hospital-militar-cordoba":["closed","2026-12-04","2026-11-25"],"ejercito-licitacion-0793-2026-insumos-esterilizacion-hospital-militar-central":["open","2026-12-14","2026-11-25"],"ejercito-licitacion-0803-2026-insumos-curacion-hospital-militar-central":["open","2026-12-10","2026-11-25"],"gendarmeria-licitacion-0086-2026-articulos-limpieza-escuela":["open","2026-12-09","2026-11-25"],"armada-licitacion-0533-2026-elementos-limpieza-hospital-naval":["open","2026-12-10","2026-11-25"],"fuerza-aerea-licitacion-0185-2026-elementos-pintura-escuela-aviacion":["closed","2026-12-04","2026-11-25"],"garrahan-licitacion-96-2026-gasas-camisolines-campos-esteriles":["open","2026-12-11","2026-11-24"],"garrahan-licitacion-101-2026-stent-aortico-balon-angioplastia":["open","2026-12-11","2026-11-25"],"hospital-cuenca-alta-licitacion-092-2026-fumigacion-desinsectacion-desratizacion":["unknown","2026-12-09","2026-11-20"],"hospital-cuenca-alta-licitacion-093-2026-servicio-volquetes":["unknown","2026-12-09","2026-11-20"],"hospital-cuenca-alta-licitacion-088-2026-transductores-clearvue-550":["unknown",null,"2026-11-25"],"armada-licitacion-0403-2026-electrobombas-sumergibles":["unknown","2026-11-19","2026-11-12"],"ejercito-licitacion-0808-2026-acoplados-remonta-veterinaria":["open","2026-12-09","2026-11-24"],"ejercito-licitacion-0811-2026-camion-tractor-3-ejes-remonta-veterinaria":["open","2026-12-09","2026-11-24"],"ejercito-licitacion-0809-2026-productos-avicolas-feb-may-2027":["closed","2026-12-03","2026-11-25"],"ejercito-licitacion-0812-2026-productos-frescos-feb-may-2027":["closed","2026-12-02","2026-11-24"],"ejercito-licitacion-0813-2026-productos-carnicos-feb-may-2027":["open","2026-12-09","2026-11-25"],"ejercito-licitacion-0814-2026-frutas-verduras-feb-may-2027":["closed","2026-12-03","2026-11-25"],"ejercito-licitacion-0815-2026-carne-porcina-feb-may-2027":["closed","2026-12-03","2026-11-25"],"ejercito-licitacion-0816-2026-productos-secos-feb-may-2027":["closed","2026-12-04","2026-11-25"],"ejercito-licitacion-0824-2026-frutas-verduras-brigada-montana-viii":["open","2026-12-09","2026-11-25"],"ejercito-licitacion-0825-2026-productos-frescos-brigada-montana-viii":["open","2026-12-09","2026-11-25"],"ejercito-licitacion-0826-2026-insumos-panaderia-brigada-montana-viii":["open","2026-12-09","2026-11-25"],"ejercito-licitacion-0830-2026-viveres-frescos-batallon-comunicaciones-181":["open","2026-12-09","2026-11-25"],"ejercito-licitacion-0870-2026-viveres-frescos-guarnicion-cordoba":["closed","2026-12-04","2026-11-25"],"ejercito-licitacion-0890-2026-viveres-secos-guarnicion-cordoba":["open","2026-12-09","2026-11-25"],"ejercito-licitacion-0904-2026-pan-insumos-panaderia-guarnicion-cordoba":["closed","2026-12-04","2026-11-25"],"fabricaciones-militares-concurso-publico-cpu-2026-sc-001-socios-estrategicos":["closed","2026-12-04","2026-11-24"],"sofse-licitacion-privada-8-2025-dispositivos-lubricacion-vias-linea-mitre":["open","2026-12-15","2026-11-25"],"salto-grande-licitacion-sg-790-nuevo-taller-mantenimiento-electrico":["open","2027-01-11","2026-11-24"],"banco-nacion-licitacion-inm-6150-puesta-en-valor-sucursal-goya":["open","2026-12-17","2026-11-20"],"arca-licitacion-08-2026-locacion-inmueble-sector-san-nicolas":["open","2026-12-10","2026-11-25"],"uba-licitacion-001-26-concesion-bar-facultad-psicologia":["open","2026-12-17","2026-11-25"],"unm-licitacion-privada-05-2026-puesta-en-valor-aula-j004":["closed","2026-12-04","2026-11-20"],"nacion-seguros-licitacion-021-2026-prestaciones-accidentes-personales":["open","2026-12-14","2026-11-24"]};
for(const [id,[status,until,published]] of Object.entries(expected)){
 const x=catalog.opportunities.find(y=>y.id===id);
 assert.ok(x,"Falta "+id);
 assert.equal(x.recordType,"tender");
 assert.equal(x.scope,"national");
 assert.equal(x.jurisdiction,null,"Los registros nacionales no deben asignarse a una jurisdicción subnacional.");
 assert.equal(x.opportunityStatus,status);
 assert.equal(x.validUntil,until);
 assert.equal(x.sourcePublishedAt,published);
 assert.equal(x.verification.status,["ejercito-licitacion-0812-2026-productos-frescos-feb-may-2027","ejercito-licitacion-0898-2026-protesis-ortesis-equipos-programa-18","ejercito-licitacion-0912-2026-medicamentos-programa-18","ejercito-licitacion-0809-2026-productos-avicolas-feb-may-2027","ejercito-licitacion-0814-2026-frutas-verduras-feb-may-2027","ejercito-licitacion-0815-2026-carne-porcina-feb-may-2027"].includes(id)?"outdated":"verified");
 assert.equal(x.verification.checkedAt,id==="ejercito-licitacion-0812-2026-productos-frescos-feb-may-2027"?"2026-12-03":"2026-11-25");
 assert.ok(x.sourceUrl.startsWith("https://"));
 assert.ok(x.verification.scope);
}
const escobar=catalog.opportunities.find(x=>x.id==="escobar-licitacion-68-2026-alquiler-servicio-riego");
assert.ok(escobar);
assert.equal(escobar.scope,"municipal");
assert.equal(escobar.opportunityStatus,"closed");
assert.equal(escobar.amount,null);
assert.match(escobar.verification.scope,/no se pudieron reconciliar/i);
const arn=catalog.opportunities.find(x=>x.id==="argentina-autoridad-regulatoria-nuclear-concurso-6-2026-conectividad-cna-cne");
assert.equal(arn.opportunityStatus,"unknown");
assert.equal(arn.validUntil,null);
assert.match(arn.period,/03\/12\/2026/);
assert.match(arn.period,/disponibilidad desconocida/i);
const defensa=catalog.opportunities.find(x=>x.id==="argentina-ministerio-defensa-licitacion-64-2026-conectividad-satelital");
assert.equal(defensa.opportunityStatus,"unknown");
assert.equal(defensa.validUntil,null);
assert.match(defensa.period,/03\/12\/2026/);
const fm=catalog.opportunities.find(x=>x.id==="fabricaciones-militares-concurso-publico-cpu-2026-sc-001-socios-estrategicos");
assert.match(fm.period,/04\/12\/2026.*08:00 a 12:00.*14:00/);
const salto=catalog.opportunities.find(x=>x.id==="salto-grande-licitacion-sg-790-nuevo-taller-mantenimiento-electrico");
assert.match(salto.period,/visita.*09\/12\/2026.*11\/01\/2027/is);
const uba=catalog.opportunities.find(x=>x.id==="uba-licitacion-001-26-concesion-bar-facultad-psicologia");
assert.match(uba.period,/1\.500 viandas.*50 períodos/i);
const unm=catalog.opportunities.find(x=>x.id==="unm-licitacion-privada-05-2026-puesta-en-valor-aula-j004");
assert.equal(unm.amount.value,32717096.87);
assert.ok(news.some(x=>x.id==="news-www-cloudera-com-about-news-and-blogs-press-releases-2026-11-24-cloudera-launches-digital-sovereignty-solution-that-gives-enterprises-control-of-data-and-ai-across-the-entire-lifecycle-html"&&x.date==="2026-11-24"));
assert.ok(news.some(x=>x.id==="news-news-coforge-com-newsroom-press-release-coforge-nuuron-expands-agentic-capabilities-to-accelerate-vulnerability-remediation-and-mitigate-cyber-risks-at-enterprise-scale"&&x.date==="2026-11-25"));
assert.equal(new Set(catalog.opportunities.map(x=>x.id)).size,catalog.opportunities.length);

const armada403=catalog.opportunities.find(x=>x.id==="armada-licitacion-0403-2026-electrobombas-sumergibles");
assert.ok(armada403);
assert.equal(armada403.validUntil,"2026-11-19");
assert.equal(armada403.opportunityStatus,"unknown");
assert.match(armada403.period,/no declara una prórroga/i);
assert.equal(armada403.relatedSources[0].url,"https://www.boletinoficial.gob.ar/detalleAviso/tercera/2421052/20261125");
const cuenca088=catalog.opportunities.find(x=>x.id==="hospital-cuenca-alta-licitacion-088-2026-transductores-clearvue-550");
assert.equal(cuenca088.validUntil,null,"La apertura no debe usarse como fecha límite de presentación");
assert.equal(cuenca088.sourceUrl,"https://www.boletinoficial.gob.ar/detalleAviso/tercera/2421068/20261125");
const laguna=catalog.opportunities.find(x=>x.id==="laguna-paiva-licitacion-2-2026-canos-accesorios-red-agua-potable");
assert.ok(laguna);
assert.equal(laguna.scope,"municipal");
assert.equal(laguna.jurisdiction,"Municipalidad de Laguna Paiva, Provincia de Santa Fe");
assert.equal(laguna.opportunityStatus,"unknown","El plazo venció; sin acta ni resultado, la disponibilidad debe quedar no confirmada.");
assert.equal(laguna.validFrom,"2026-11-20");
assert.equal(laguna.validUntil,"2026-12-01");
assert.equal(laguna.amount,null);
assert.ok(laguna.period.includes("01/12/2026 a las 10:00") && laguna.period.includes("11:00"));
const spain=news.find(x=>x.id==="news-www-boe-es-eli-es-rd-2026-11-20-1032");
assert.ok(spain.relatedSources.some(x=>x.url==="https://www.europapress.es/economia/legal-00345/noticia-spaindc-recurre-tribunal-supremo-decreto-centros-datos-pide-suspension-cautelar-20261125100224.html"));
assert.match(spain.verification.scope,/no se verificó.*resolución/i);
assert.ok(news.some(x=>x.id==="news-news-ballotpedia-org-2026-11-06-voters-favored-limiting-data-center-development-in-40-of-41-local-ballot-measures-on-nov-3" && x.date==="2026-11-06"));
assert.ok(news.some(x=>x.url==="https://news.ballotpedia.org/2026/11/06/voters-favored-limiting-data-center-development-in-40-of-41-local-ballot-measures-on-nov-3/"));
const ballot=news.find(x=>x.url==="https://news.ballotpedia.org/2026/11/06/voters-favored-limiting-data-center-development-in-40-of-41-local-ballot-measures-on-nov-3/");
assert.match(ballot.jurisdictionScope,/California, Florida, Ohio, Kansas, Maine, Illinois, Wisconsin, New Jersey, Nevada y Dakota del Norte/);


const nov30ClosedTenders = [
  {
    id: "malvinas-argentinas-licitacion-50-2026-porticos-metalicos",
    sourceUrl: "https://boletinoficial.gba.gob.ar/secciones/14523/descargar",
    deadline: "11:00",
    sourcePublishedAt: "2026-11-20"
  },
  {
    id: "argentina-fuerza-aerea-licitacion-0140-2026-cloud-pbx",
    sourceUrl: "https://www.boletinoficial.gob.ar/detalleAviso/tercera/2420760/20261118",
    deadline: "11:00",
    sourcePublishedAt: "2026-11-18"
  },
  {
    id: "armada-licitacion-0541-2026-impermeabilizacion-terraza-hospital-naval",
    sourceUrl: "https://www.boletinoficial.gov.ar/detalleAviso/tercera/2420816/20261119",
    deadline: "10:00",
    sourcePublishedAt: "2026-11-19"
  }
];
for (const expectedTender of nov30ClosedTenders) {
  const tender = catalog.opportunities.find(item => item.id === expectedTender.id);
  assert.ok(tender, "Falta licitación con vencimiento 30/11: " + expectedTender.id);
  assert.equal(tender.recordType, "tender");
  assert.equal(tender.validUntil, "2026-11-30");
  assert.equal(tender.opportunityStatus, "closed", "El plazo de ofertas venció y no debe figurar abierto.");
  assert.equal(tender.stage, "announced", "El vencimiento no acredita evaluación ni adjudicación.");
  assert.equal(tender.sourceUrl, expectedTender.sourceUrl);
  assert.equal(tender.sourcePublishedAt, expectedTender.sourcePublishedAt);
  assert.ok(tender.period.includes(expectedTender.deadline), "Falta la hora oficial de cierre: " + expectedTender.id);
  assert.equal(tender.verification.status, "verified");
  assert.equal(tender.verification.checkedAt, "2026-11-30");
  assert.match(tender.period, /Control de vigencia al 30\/11\/2026 19:00 ART/i);
  assert.match(tender.period, /venci[oó]/i);
  assert.match(tender.period, /no se obtuvo el acta/i);
  assert.match(tender.verification.scope, /estado closed se refiere exclusivamente a la presentación de ofertas/i);
  assert.match(tender.verification.scope, /no se obtuvo el acta electrónica|no se obtuvo el acta de apertura/i);
  assert.match(tender.verification.scope, /(?:no|ni) se verificaron (?:ofertas|oferentes)/i);
}
assert.equal(new Set(catalog.opportunities.map(x => x.id)).size, catalog.opportunities.length);

console.log("BORA 36.039 y cierres del 30/11: fuentes, vencimientos y límites de verificación comprobados.");
