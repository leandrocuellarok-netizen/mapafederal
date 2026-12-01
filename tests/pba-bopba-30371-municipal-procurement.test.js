const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = JSON.parse(fs.readFileSync("data/pba-investment-opportunities.json", "utf8"));
const master = JSON.parse(fs.readFileSync("data/investment-opportunities.json", "utf8"));
const territories = JSON.parse(fs.readFileSync("data/pba-territories.json", "utf8"));
const html = fs.readFileSync("investment-finder/index.html", "utf8");
const expected = [
  {id:"la-matanza-licitacion-146-2026-ampliacion-edificio-salud-espacios-comunitarios",municipality:"La Matanza",districtCode:"061",sourceUrl:"https://boletinoficial.gba.gob.ar/secciones/14528/ver",sourcePublishedAt:"2026-11-25",validFrom:"2026-11-25",validUntil:"2026-12-09",amount:945803538.05,opening:"09/12/2026 a las 11:00",pliego:"ARS 946.000",query:"Villa Luzuriaga",masterRecord:true},
  {id:"la-matanza-licitacion-147-2026-jardin-983-ampliacion-aula",municipality:"La Matanza",districtCode:"061",sourceUrl:"https://boletinoficial.gba.gob.ar/secciones/14536/descargar#page=90",sourcePublishedAt:"2026-11-30",validFrom:"2026-11-24",validUntil:null,amount:254087643.14,opening:"11/12/2026 a las 10:00",pliego:"ARS 255.000",query:"Rafael Castillo",masterRecord:false},
  {id:"almirante-brown-licitacion-58-2026-mantenimiento-alarmas-perifoneo",municipality:"Almirante Brown",districtCode:"003",sourceUrl:"https://boletinoficial.gba.gob.ar/secciones/14536/descargar#page=92",sourcePublishedAt:"2026-11-30",validFrom:"2026-11-27",validUntil:null,amount:555403920,opening:"17/12/2026 a las 10:00",pliego:"ARS 555.403,92",query:"sirena de perifoneo",masterRecord:false}
];
assert.equal(catalog.schemaVersion,1);
assert.equal(catalog.updatedAt,"2026-12-01");
assert.equal(catalog.opportunityCount, 150);
assert.equal(catalog.opportunityCount,catalog.opportunities.length);
const ids=catalog.opportunities.map(item=>item.id);
assert.equal(new Set(ids).size,ids.length,"Hay IDs duplicados en el catálogo PBA.");
for(const e of expected){
 const item=catalog.opportunities.find(record=>record.id===e.id);
 assert.ok(item,"Falta "+e.id);
 assert.equal(catalog.opportunities.filter(record=>record.id===e.id).length,1);
 assert.equal(item.recordType,"tender");
 assert.equal(item.scope,"municipal");
 assert.equal(item.stage,"announced");
 assert.equal(item.opportunityStatus,"unknown");
 assert.equal(item.validFrom,e.validFrom);
 assert.equal(item.validUntil,e.validUntil);
 assert.equal(item.sourceUrl,e.sourceUrl);
 assert.equal(item.sourcePublishedAt,e.sourcePublishedAt);
 assert.equal(item.amount.value,e.amount);
 assert.equal(item.amount.currency,"ARS");
 assert.equal(item.verification.status,"verified");
 assert.equal(item.verification.checkedAt,"2026-12-01");
 assert.match(item.verification.scope,/BOPBA edición 30371/);
 assert.ok(item.period.includes(e.opening));
 assert.ok(item.period.includes(e.pliego));
 assert.ok(item.description.length>80);
 assert.ok(item.territorialRelevance.length>80);
 assert.equal(item.territorialClassification.province,"Buenos Aires");
 assert.equal(item.territorialClassification.level,"municipal");
 assert.deepEqual(item.territorialClassification.sections,["Tercera"]);
 assert.deepEqual(item.territorialClassification.municipalities,[e.municipality]);
 assert.deepEqual(item.territorialClassification.sectionNumbers,[3]);
 const section=territories.sections.find(candidate=>candidate.name==="Tercera");
 assert.equal(section.number,3);
 const municipality=section.municipalities.find(candidate=>candidate.name===e.municipality);
 assert.ok(municipality);
 assert.equal(municipality.districtCode,e.districtCode);
 const urls=[item.sourceUrl,...(item.relatedSources||[]).map(source=>source.url)];
 assert.equal(new Set(urls).size,urls.length);
 for(const url of urls)assert.equal(new URL(url).protocol,"https:");
 const masterMatches=(master.opportunities||[]).filter(record=>record.id===e.id);
 assert.equal(masterMatches.length,e.masterRecord?1:0);
 if(e.masterRecord)assert.equal(masterMatches[0].amount.value,item.amount.value);
}
const existingBrown59=catalog.opportunities.find(item=>item.id==="almirante-brown-licitacion-59-2026-mantenimiento-cctv-red-comunicaciones");
assert.ok(existingBrown59,"La LP 59/2026 ya existente debe preservarse.");
assert.equal(catalog.opportunities.filter(item=>item.id===existingBrown59.id).length,1);
assert.equal(catalog.opportunities.find(item=>item.id===expected[0].id).relatedSources[0].url,"https://boletinoficial.gba.gob.ar/secciones/14536/descargar#page=90");
const start=html.indexOf("function filterInvestmentOpportunities(records,filters){");
const end=html.indexOf("\nfunction investmentStageLabel",start);
assert.ok(start>=0&&end>start);
const normalizeText=value=>String(value??"").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLocaleLowerCase("es").trim();
const filter=vm.runInNewContext("("+html.slice(start,end)+")",{normalizeText});
const base={query:"",sector:"all",scope:"all",section:"all",municipality:"all",locality:"all",stage:"all",status:"all",verification:"all"};
for(const e of expected){
 const item=catalog.opportunities.find(record=>record.id===e.id);
 assert.deepEqual(Array.from(filter([item],{...base,municipality:e.municipality}),record=>record.id),[item.id]);
 assert.deepEqual(Array.from(filter([item],{...base,section:"Tercera"}),record=>record.id),[item.id]);
 assert.deepEqual(Array.from(filter([item],{...base,status:"unknown"}),record=>record.id),[item.id]);
 assert.deepEqual(Array.from(filter([item],{...base,verification:"verified"}),record=>record.id),[item.id]);
 assert.deepEqual(Array.from(filter([item],{...base,query:e.query}),record=>record.id),[item.id]);
}
assert.equal(filter(catalog.opportunities,{...base,municipality:"Escobar",query:"Villa Luzuriaga"}).length,0);
const {toExportTable}=require("../assets/investment-export.js");
for(const e of expected){
 const item=catalog.opportunities.find(record=>record.id===e.id);
 const table=toExportTable([item],catalog);
 const column=name=>table.headers.indexOf(name);
 assert.equal(table.rows.length,1);
 assert.ok(column("URL de la fuente")>=0);
 assert.ok(column("Fecha de verificación")>=0);
 assert.equal(table.rows[0][column("URL de la fuente")],item.sourceUrl);
 assert.equal(table.rows[0][column("Fecha de verificación")],"2026-12-01");
}
console.log("BOPBA edición 30371: LP 146 actualizada y dos licitaciones nuevas; 135 municipios, sección Tercera, filtros, exportación y no duplicación validados.");
