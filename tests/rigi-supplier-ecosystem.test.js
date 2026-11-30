"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const api=require("../assets/rigi-supplier-ecosystem.js");
const data=JSON.parse(fs.readFileSync("data/rigi-supplier-ecosystem-2026.json","utf8"));
const translations=fs.readFileSync("assets/i18n.js","utf8");
assert.equal(api.validate(data),true);
assert.equal(data.sections.length,3);
assert.equal(data.metrics.length,17);
assert.equal(data.sources.length,5);
assert.equal(data.sections[0].metricIds.length,7);
assert.equal(data.sections[1].metricIds.length,2);
assert.equal(data.sections[2].metricIds.length,8);
assert.equal(data.sections[2].date,"2026-12-02");
assert.equal(data.sections[2].announcedAt,"2026-11-11");
assert.equal(data.sections[2].location,"Hipódromo de San Isidro, Provincia de Buenos Aires, Argentina");
assert.equal(data.sections[2].sourceIds.length,2);
assert.deepEqual(data.sections[2].agenda,{startTime:"08:00",endTime:"18:00",accreditationStart:"08:00",accreditationEnd:"09:30",b2bStart:"10:00",b2bEnd:"18:00",sourceId:"second-round-agenda-2026-11-30",checkedAt:"2026-11-30"});
assert.equal(data.sources.find(item=>item.id==="second-round-agenda-2026-11-30").publishedAt,null);
assert.equal(data.sources.find(item=>item.id==="second-round-agenda-2026-11-30").publicationDateStatus,"not_disclosed");
assert.equal(data.sections[2].eventStatus,"upcoming");
assert.equal(data.sections[2].registration.businessRoundsDeadline,"2026-11-16");
assert.equal(data.sections[2].registration.participantDeadline,"2026-11-30");
assert.equal(data.sections[2].registration.checkedAt,"2026-11-30");
assert.equal(data.sections[2].registrationUrl,"https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/ronda-de-negocios-rigi");
assert.equal(new Set(data.metrics.map(item=>item.id)).size,11);
assert.equal(new Set(data.sources.map(item=>item.sourceUrl)).size,5);
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="participants-estimated")),"≈ 2.000");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="smes-registered")),"> 2.500");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="national-investment-share")),"86%");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="second-round-buyers-announced")),"60");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="second-round-suppliers-announced")),"> 2.000");
for(const [id,value] of [["approved-projects-total",14],["approved-oil-gas-investment",49000],["approved-energy-investment",706],["evaluation-projects-total",13],["evaluation-oil-gas-investment",117436],["evaluation-energy-investment",458]]){
  assert.equal(data.metrics.find(item=>item.id===id).value,value);
  assert.equal(data.metrics.find(item=>item.id===id).sourceId,"second-round-announcement-2026-11-11");
}
assert.match(data.metrics.find(item=>item.id==="projects-submitted").note,/no significa proyectos aprobados/i);
assert.match(data.metrics.find(item=>item.id==="jurisdictions-with-suppliers").note,/no publica la nómina/i);
assert.match(data.metrics.find(item=>item.id==="second-round-buyers-announced").note,/no confirma asistencia efectiva/i);
assert.match(data.metrics.find(item=>item.id==="second-round-suppliers-announced").note,/no es un registro de inscripciones/i);
assert.match(data.sources.find(item=>item.id==="pre-round-announcement-2026-09-18").scope,/no detalla metodología/i);
assert.match(data.sources.find(item=>item.id==="second-round-announcement-2026-11-11").scope,/sin reuniones B2B/i);
assert.match(data.sources.find(item=>item.id==="second-round-agenda-2026-11-30").scope,/no informa fecha de publicación/i);
const clone=value=>JSON.parse(JSON.stringify(value));
const duplicate=clone(data);duplicate.metrics[1].id=duplicate.metrics[0].id;
assert.throws(()=>api.validate(duplicate),/duplicados/);
const insecure=clone(data);insecure.sources[0].sourceUrl="http://example.org/source";
assert.throws(()=>api.validate(insecure),/HTTPS/);
const orphan=clone(data);orphan.metrics[0].sourceId="missing-source";
assert.throws(()=>api.validate(orphan),/no tiene fuente/);
const invalidPublication=clone(data);invalidPublication.sources.find(item=>item.id==="second-round-agenda-2026-11-30").publicationDateStatus=undefined;
assert.throws(()=>api.validate(invalidPublication),/Fechas de fuente/);
const invalidDate=clone(data);invalidDate.sources[0].checkedAt="2026-02-30";
assert.throws(()=>api.validate(invalidDate),/Fechas de fuente/);
const futureCheck=clone(data);futureCheck.sources[0].checkedAt="2026-12-01";
assert.throws(()=>api.validate(futureCheck),/Fechas de fuente/);
const unlinkedSource=clone(data);unlinkedSource.sections[0].sourceIds=["round-outcome-2026-10-29"];
assert.throws(()=>api.validate(unlinkedSource),/no está vinculada/);
const duplicateRegistration=clone(data);duplicateRegistration.sections[2].registrationUrl=duplicateRegistration.sources[0].sourceUrl;
assert.throws(()=>api.validate(duplicateRegistration),/URL de inscripción duplicada/);
const invalidAnnouncement=clone(data);invalidAnnouncement.sections[2].announcedAt="2026-12-03";
assert.throws(()=>api.validate(invalidAnnouncement),/Fecha de anuncio de evento inválida/);
for(const phrase of ["Próximo encuentro","Fecha límite hoy (inclusive)","Inscripción cerrada","Consultar portal oficial ↗","Empresas compradoras anunciadas","Proveedores convocados","Agenda y sede oficial","Acreditaciones","Jornada general","Ver agenda oficial ↗","Fuente oficial · fecha de publicación no informada · consultada"])
  assert.ok(translations.includes(JSON.stringify(phrase)+":"),"Falta traducción: "+phrase);
class FakeElement{
  constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.attributes={};this.textContent="";this.href="";this.target="";this.rel="";}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=[...nodes];}
  setAttribute(name,value){this.attributes[name]=value;}
}
const moduleApi={exports:{}},fakeDocument={createElement(tag){return new FakeElement(tag);}};
const source=fs.readFileSync("assets/rigi-supplier-ecosystem.js","utf8");
new Function("module","exports","document","URL",source)(moduleApi,moduleApi.exports,fakeDocument,URL);
const root=new FakeElement("div");
moduleApi.exports.render(root,data);
const flatten=node=>[node.textContent,...node.children.flatMap(flatten)];
const rendered=flatten(root).join(" ");
assert.match(rendered,/Próximo encuentro/);
assert.match(rendered,/Fecha límite hoy \(inclusive\)/);
assert.match(rendered,/Inscripción cerrada/);
assert.match(rendered,/Agenda y sede oficial/);
assert.match(rendered,/Acreditaciones/);
assert.match(rendered,/08:00–09:30/);
assert.match(rendered,/10:00–18:00/);
assert.match(rendered,/Hipódromo de San Isidro/);
assert.match(rendered,/60/);
const collectLinks=node=>[...(node.tagName==="a"?[node]:[]),...node.children.flatMap(collectLinks)];
assert.ok(collectLinks(root).some(link=>link.href===data.sections[2].registrationUrl));
assert.ok(collectLinks(root).some(link=>link.href==="https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/agenda-ronda-de-negocios-rigi-san-isidro-buenos-aires"));
const page=fs.readFileSync("nodos-estrategicos/index.html","utf8");
assert.ok(page.includes('id="rigi-supplier-ecosystem-content"'));
assert.ok(page.includes('../assets/rigi-supplier-ecosystem.js'));
assert.ok(page.includes('id="rigi-supplier-ecosystem-style"'));
assert.ok(page.includes("La escala del mercado proveedor y las próximas rondas"));
assert.ok(page.includes("Las cifras de la segunda ronda son anuncios previos"));
console.log("RIGI supplier ecosystem: tres secciones, 17 métricas, 5 fuentes, fechas de inscripción, URLs HTTPS, render accesible, traducciones y cautelas verificados.");
