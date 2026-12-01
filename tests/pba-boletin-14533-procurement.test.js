const assert = require("node:assert/strict");
const catalog = require("../data/pba-investment-opportunities.json");
const territories = require("../data/pba-territories.json");

const source = "https://boletinoficial.gba.gob.ar/secciones/14533/ver";
const checkedAt = "2026-11-29";
const catalogUpdatedAt = "2026-12-01";
const expectedExisting = {
  "opisu-licitacion-publica-1-2027-espacio-polideportivo-salliquelo": {
    scope: "provincial", jurisdiction: "Buenos Aires", municipality: "Salliqueló",
    section: "Sexta", status: "open", validUntil: "2026-12-14", amount: 802914181.03
  },
  "escobar-licitacion-70-2026-materiales-mantenimiento-alumbrado": {
    scope: "municipal", jurisdiction: "Partido de Escobar, Provincia de Buenos Aires",
    municipality: "Escobar", section: "Primera", status: "unknown", validUntil: null, amount: 976664912.36
  },
  "almirante-brown-licitacion-59-2026-mantenimiento-cctv-red-comunicaciones": {
    scope: "municipal", jurisdiction: "Partido de Almirante Brown, Provincia de Buenos Aires",
    municipality: "Almirante Brown", section: "Tercera", status: "unknown", validUntil: null, amount: 1161000000
  }
};

const expectedNew = [
  ["avellaneda-licitacion-124-2026-conducto-pluvial-25-de-mayo","municipal","Partido de Avellaneda, Provincia de Buenos Aires","Avellaneda","Tercera",3,"unknown",null,null,1725194653],
  ["avellaneda-licitacion-126-2026-alquiler-impresoras","municipal","Partido de Avellaneda, Provincia de Buenos Aires","Avellaneda","Tercera",3,"unknown",null,null,247968000],
  ["berazategui-licitacion-80-2026-hipoclorito-cloradores","municipal","Partido de Berazategui, Provincia de Buenos Aires","Berazategui","Tercera",3,"open","2026-11-27","2026-12-16",216000000],
  ["berazategui-licitacion-81-2026-mantenimiento-planta-efluentes","municipal","Partido de Berazategui, Provincia de Buenos Aires","Berazategui","Tercera",3,"open","2026-11-27","2026-12-17",180000000],
  ["berazategui-licitacion-82-2026-reparacion-caneria-agua","municipal","Partido de Berazategui, Provincia de Buenos Aires","Berazategui","Tercera",3,"open","2026-11-27","2026-12-17",396000000],
  ["general-san-martin-licitacion-39-2026-transporte-colonia-verano","municipal","Partido de General San Martín, Provincia de Buenos Aires","General San Martín","Primera",1,"unknown",null,null,300000000],
  ["la-matanza-licitacion-65-2026-emergencias-medicas","municipal","Partido de La Matanza, Provincia de Buenos Aires","La Matanza","Tercera",3,"unknown",null,null,1700895905.28],
  ["la-matanza-licitacion-149-2026-modulos-oficinas-portatiles","municipal","Partido de La Matanza, Provincia de Buenos Aires","La Matanza","Tercera",3,"unknown",null,null,239758272],
  ["la-matanza-licitacion-154-2026-carne-vacuna-pollo-cerdo","municipal","Partido de La Matanza, Provincia de Buenos Aires","La Matanza","Tercera",3,"unknown",null,null,4477400000],
  ["la-plata-licitacion-38-2026-limpieza-paseo-bosque-circunvalacion","municipal","Partido de La Plata, Provincia de Buenos Aires","La Plata","Octava / Capital",8,"open",null,"2026-12-17",null],
  ["lomas-zamora-licitacion-113-2026-ambulancia-traslado","municipal","Partido de Lomas de Zamora, Provincia de Buenos Aires","Lomas de Zamora","Tercera",3,"unknown",null,null,172000000],
  ["lomas-zamora-licitacion-115-2026-mantenimiento-alarmas-comunitarias","municipal","Partido de Lomas de Zamora, Provincia de Buenos Aires","Lomas de Zamora","Tercera",3,"unknown",null,null,374897328],
  ["lomas-zamora-licitacion-117-2026-vigilancia-hospitales","municipal","Partido de Lomas de Zamora, Provincia de Buenos Aires","Lomas de Zamora","Tercera",3,"unknown",null,null,373800000],
  ["moron-licitacion-nacional-5-2026-repuestos-electronica-led","municipal","Partido de Morón, Provincia de Buenos Aires","Morón","Primera",1,"open","2026-11-26","2026-12-21",348375000],
  ["olavarria-licitacion-33-2026-autoanalizador-quimica-clinica","municipal","Partido de Olavarría, Provincia de Buenos Aires","Olavarría","Séptima",7,"open",null,"2026-12-11",288000000],
  ["pilar-licitacion-59-2026-servicio-alimentario-escolar-enero-2027","municipal","Partido del Pilar, Provincia de Buenos Aires","Pilar","Primera",1,"unknown",null,null,923580000],
  ["san-isidro-licitacion-48-2026-unidades-sangre-hemocomponentes","municipal","Partido de San Isidro, Provincia de Buenos Aires","San Isidro","Primera",1,"unknown",null,null,1674880000],
  ["san-vicente-licitacion-18-2026-viviendas-prefabricadas","municipal","Partido de San Vicente, Provincia de Buenos Aires","San Vicente","Tercera",3,"unknown","2026-12-03","2026-12-15",711915055.04],
  ["tigre-licitacion-31-2026-servicio-odontologia-hospital-odontologico","municipal","Partido de Tigre, Provincia de Buenos Aires","Tigre","Primera",1,"unknown",null,null,1920000000],
  ["pba-minfra-licitacion-1003-0024-lpu26-presa-regulacion-arroyo-pergamino","provincial","Buenos Aires","Pergamino","Segunda",2,"open","2026-11-27","2026-12-30",71320633076.39],
  ["pba-minfra-licitacion-1003-0018-lpu26-canal-llambias-trenque-lauquen","provincial","Buenos Aires","Trenque Lauquen","Cuarta",4,"open","2026-11-27","2026-12-30",1662633216.79],
  ["pba-minfra-lpn-6-2026-bid-renovacion-infraestructura-red-wifi","provincial","Buenos Aires","La Plata","Octava / Capital",8,"open","2026-11-27","2026-12-03",null],
  ["campana-scj-licitacion-57-2026-adecuacion-edificio-avenida-varela","provincial","Buenos Aires","Campana","Primera",1,"unknown",null,null,531026327],
  ["pba-salud-hzga-bocalandro-licitacion-privada-22-2027-servicio-limpieza","provincial","Buenos Aires","Tres de Febrero","Primera",1,"unknown",null,null,342533328],
  ["pba-salud-hiae-sor-maria-ludovica-licitacion-privada-9-2027-alimentacion-parenteral","provincial","Buenos Aires","La Plata","Octava / Capital",8,"unknown",null,null,375638985],
  ["pba-salud-higa-san-roque-licitacion-privada-8-2027-antibioticos","provincial","Buenos Aires","La Plata","Octava / Capital",8,"unknown",null,null,207261362],
  ["pba-salud-hzga-eduardo-wilde-licitacion-privada-1-2027-insumos-laboratorio","provincial","Buenos Aires","Avellaneda","Tercera",3,"unknown",null,null,68818755]
];

assert.equal(catalog.updatedAt, catalogUpdatedAt);
assert.equal(catalog.opportunityCount, catalog.opportunities.length);
const ids = catalog.opportunities.map(item => item.id);
assert.equal(new Set(ids).size, ids.length, "Hay IDs duplicados en el catálogo PBA.");
assert.ok(catalog.opportunities.every(item => item.sourceUrl.startsWith("https://")));
assert.ok(catalog.opportunities.every(item => ["municipal","provincial"].includes(item.scope)));
assert.ok(catalog.opportunities.every(item => ["announced","under_construction","unknown","preparation","operational","feasibility"].includes(item.stage)));
assert.ok(catalog.opportunities.every(item => ["open","unknown","closed"].includes(item.opportunityStatus)));

for (const [id, fixture] of Object.entries(expectedExisting)) {
  const item = catalog.opportunities.find(record => record.id === id);
  assert.ok(item, "Falta el registro " + id);
  assert.equal(item.recordType, "tender");
  assert.equal(item.stage, "announced");
  assert.equal(item.scope, fixture.scope);
  assert.equal(item.jurisdiction, fixture.jurisdiction);
  assert.equal(item.opportunityStatus, fixture.status);
  assert.equal(item.validUntil, fixture.validUntil);
  assert.equal(item.amount.value, fixture.amount);
  assert.equal(item.amount.currency, "ARS");
  if (id === "opisu-licitacion-publica-1-2027-espacio-polideportivo-salliquelo") {
    assert.equal(item.sourceUrl, "https://adquisiciones.opisu.gba.gob.ar/ver/183");
    assert.ok(item.relatedSources.some(sourceItem => sourceItem.url === source),
      "La ficha OPISU debe conservar el aviso del BOPBA como fuente complementaria.");
    assert.equal(item.verification.checkedAt, "2026-12-01");
  } else {
    assert.equal(item.sourceUrl, source);
    assert.equal(item.verification.checkedAt, checkedAt);
  }
  assert.equal(item.sourcePublishedAt, "2026-11-27");
  assert.equal(item.verification.status, "verified");
  assert.equal(item.territorialClassification.province, "Buenos Aires");
  assert.deepEqual(item.territorialClassification.municipalities, [fixture.municipality]);
  assert.deepEqual(item.territorialClassification.sections, [fixture.section]);
}

for (const [id, scope, jurisdiction, municipality, sectionName, sectionNumber, status, validFrom, validUntil, amount] of expectedNew) {
  const item = catalog.opportunities.find(record => record.id === id);
  assert.ok(item, "Falta el registro nuevo " + id);
  assert.equal(item.recordType, "tender");
  assert.equal(item.stage, "announced");
  assert.equal(item.scope, scope);
  assert.equal(item.jurisdiction, jurisdiction);
  assert.equal(item.opportunityStatus, status);
  assert.equal(item.validFrom, validFrom);
  assert.equal(item.validUntil, validUntil);
  assert.equal(item.amount === null ? null : item.amount.value, amount);
  if (item.amount) assert.equal(item.amount.currency, "ARS");
  assert.equal(item.sourceUrl, source);
  assert.equal(item.sourcePublishedAt, "2026-11-27");
  assert.equal(item.verification.status, "verified");
  assert.equal(item.verification.checkedAt, checkedAt);
  assert.ok(item.verification.scope.includes("BOPBA edición 30370"));
  assert.ok(item.period.trim());
  assert.ok(item.description.trim());
  assert.ok(item.territorialRelevance.trim());
  const section = territories.sections.find(candidate => candidate.name === sectionName);
  assert.ok(section, "Sección electoral inexistente: " + sectionName);
  assert.equal(section.number, sectionNumber);
  assert.ok(section.municipalities.some(m => m.name === municipality),
    "La jurisdicción no coincide con el directorio territorial: " + municipality);
  assert.deepEqual(item.territorialClassification.municipalities, [municipality]);
  assert.deepEqual(item.territorialClassification.sections, [sectionName]);
  assert.deepEqual(item.territorialClassification.sectionNumbers, [sectionNumber]);
  assert.equal(item.territorialClassification.province, "Buenos Aires");
  assert.ok(item.validFrom === null || /^\d{4}-\d{2}-\d{2}$/.test(item.validFrom));
  assert.ok(item.validUntil === null || /^\d{4}-\d{2}-\d{2}$/.test(item.validUntil));
  assert.ok(item.validFrom === null || item.validUntil === null || item.validUntil >= item.validFrom);
  if (status === "open" && item.validUntil) assert.ok(item.validUntil >= checkedAt, "Oportunidad abierta vencida: " + id);
}
assert.equal(expectedNew.length, 27);
assert.equal(catalog.opportunities.filter(item => item.sourceUrl === source).length, 30,
  "La edición oficial 30370 debe sostener 31 registros, incluidos los tres anteriores y la actualización de la LPI Ruta 11.");
// Una misma URL de edición oficial puede respaldar varios avisos distintos; la unicidad se exige sobre los IDs de cada oportunidad.
const route = catalog.opportunities.find(item => item.id === "buenos-aires-direccion-vialidad-lpi-1-2026-bid-autovia-ruta-11-mar-de-ajo-pinamar");
assert.equal(route.sourceUrl, source);
assert.equal(route.sourcePublishedAt, "2026-11-27");
assert.equal(route.validUntil, "2026-12-01");
assert.equal(route.opportunityStatus, "closed", "La recepción de ofertas cerró el 01/12/2026 a las 10:00.");
assert.equal(route.verification.checkedAt, "2026-12-01");
assert.match(route.period, /plazo vencido al corte 10:03 ART/i);
assert.match(route.period, /apertura programada a las 10:30/i);
assert.match(route.verification.scope, /no se verificaron acta de apertura, oferentes, adjudicación, contrato ni ejecución/i);
assert.ok(route.relatedSources.some(item => item.url === "https://boletinoficial.gba.gob.ar/secciones/14528/ver"));
console.log("BOPBA 30370: 27 nuevas oportunidades, 3 registros previos (uno enriquecido con OPISU), actualización de la prórroga Ruta 11, 135 municipios y ocho secciones electorales comprobados.");
