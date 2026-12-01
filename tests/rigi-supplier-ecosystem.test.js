"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const api=require("../assets/rigi-supplier-ecosystem.js");
const data=JSON.parse(fs.readFileSync("data/rigi-supplier-ecosystem-2026.json","utf8"));
const translations=fs.readFileSync("assets/i18n.js","utf8");
assert.equal(api.validate(data),true);
assert.equal(data.updatedAt,"2026-12-01");
assert.equal(data.sections.length,3);
assert.equal(data.metrics.length,22);
assert.equal(data.sources.length,8);
assert.equal(data.sections[0].metricIds.length,7);
assert.equal(data.sections[1].metricIds.length,2);
assert.equal(data.sections[2].metricIds.length,13);
const event=data.sections[2];
assert.equal(event.date,"2026-12-02");
assert.equal(event.announcedAt,"2026-11-11");
assert.equal(event.location,"Hipódromo de San Isidro, Provincia de Buenos Aires, Argentina");
assert.equal(event.sourceIds.length,5);
assert.deepEqual(event.agenda,{startTime:"08:00",endTime:"18:00",accreditationStart:"08:00",accreditationEnd:"09:30",b2bStart:"10:00",b2bEnd:"18:00",sourceId:"second-round-agenda-2026-12-01",checkedAt:"2026-12-01"});
assert.equal(event.registration.businessRoundsDeadline,"2026-11-16");
assert.equal(event.registration.participantDeadline,"2026-11-30");
assert.equal(event.registration.checkedAt,"2026-12-01");
assert.equal(event.registration.sourceId,"second-round-registration-status-2026-12-01");
assert.equal(event.registrationUrl,undefined);
assert.equal(event.technicalProgram.items.length,14);
assert.equal(event.technicalProgram.checkedAt,"2026-12-01");
assert.equal(event.technicalProgram.sourceId,"second-round-technical-program-2026-12-01");
assert.equal(event.technicalProgram.items[4].time,"12:10");
assert.match(event.technicalProgram.items[4].title,/Parque Eólico Olavarría/);
assert.equal(new Set(event.technicalProgram.items.map(item=>item.id)).size,14);
assert.deepEqual(event.technicalProgram.items.map(item=>item.time),["10:00","10:20","11:00","11:45","12:10","12:45","14:15","14:30","15:00","15:30","16:00","16:30","17:00","17:30"]);
assert.equal(data.sources.find(item=>item.id==="second-round-agenda-2026-12-01").publishedAt,null);
assert.equal(data.sources.find(item=>item.id==="second-round-agenda-2026-12-01").publicationDateStatus,"not_disclosed");
assert.equal(data.sources.find(item=>item.id==="second-round-technical-program-2026-12-01").sourceUrl,"https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/agenda-ronda-de-negocios-rigi-san-isidro-buenos-aires/charlas");
assert.equal(data.sources.find(item=>item.id==="second-round-registration-status-2026-12-01").sourceUrl,"https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/ronda-de-negocios-rigi");
assert.equal(new Set(data.metrics.map(item=>item.id)).size,22);
assert.equal(new Set(data.sources.map(item=>item.id)).size,8);
assert.equal(new Set(data.sources.map(item=>item.sourceUrl)).size,8);
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="participants-estimated")),"≈ 2.000");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="smes-registered")),"> 2.500");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="national-investment-share")),"86%");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="second-round-buyers-announced")),"60");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="second-round-suppliers-announced")),"> 2.000");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="second-round-buyers-update-2026-12-01")),"56");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="second-round-suppliers-update-2026-12-01")),"2.800");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="second-round-business-tables-2026-12-01")),"120");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="energy-exports-jan-oct-2026")),"14.145");
assert.equal(api.formatMetric(data.metrics.find(item=>item.id==="energy-exports-growth-jan-oct-2026")),"57%");
for(const [id,value] of [["approved-projects-total",14],["approved-oil-gas-investment",49000],["approved-energy-investment",706],["evaluation-projects-total",13],["evaluation-oil-gas-investment",117436],["evaluation-energy-investment",458]]){
  assert.equal(data.metrics.find(item=>item.id===id).value,value);
  assert.equal(data.metrics.find(item=>item.id===id).sourceId,"second-round-announcement-2026-11-11");
}
assert.match(data.metrics.find(item=>item.id==="projects-submitted").note,/no significa proyectos aprobados/i);
assert.match(data.metrics.find(item=>item.id==="jurisdictions-with-suppliers").note,/no publica la nómina/i);
assert.match(data.metrics.find(item=>item.id==="second-round-buyers-announced").note,/no confirma asistencia efectiva/i);
assert.match(data.metrics.find(item=>item.id==="second-round-suppliers-announced").note,/no es un registro de inscripciones/i);
assert.match(data.sources.find(item=>item.id==="pre-round-announcement-2026-09-18").scope,/no detalla metodología/i);
assert.match(data.sources.find(item=>item.id==="second-round-announcement-2026-11-11").scope,/no un padrón actualizado/i);
assert.match(data.sources.find(item=>item.id==="second-round-agenda-2026-12-01").scope,/no acredita que las actividades se hayan realizado/i);
assert.match(data.sources.find(item=>item.id==="second-round-technical-program-2026-12-01").scope,/14 charlas técnicas/i);
assert.match(data.sources.find(item=>item.id==="second-round-registration-status-2026-12-01").scope,/inscripción de proveedores y compradores está cerrada/i);
assert.match(event.registration.note,/ese plazo ya transcurrió/i);
assert.match(event.description,/56 grandes compañías compradoras, 2.800 empresas y PyMEs proveedoras y 120 mesas/i);
assert.match(data.metrics.find(item=>item.id==="second-round-buyers-announced").note,/antecedente del anuncio inicial/i);
assert.match(data.metrics.find(item=>item.id==="second-round-suppliers-announced").note,/antecedente del anuncio inicial/i);
const latestSource=data.sources.find(item=>item.id==="second-round-update-2026-12-01");
assert.equal(latestSource.sourceUrl,"https://www.argentina.gob.ar/noticias/mas-de-dos-mil-proveedores-y-56-grandes-companias-de-petroleo-gas-y-energia-se-reuniran-en");
assert.equal(latestSource.publishedAt,"2026-12-01");
assert.equal(latestSource.checkedAt,"2026-12-01");
assert.match(latestSource.scope,/2.800 empresas y PyMEs proveedoras y 120 mesas/i);
for(const id of ["second-round-buyers-update-2026-12-01","second-round-suppliers-update-2026-12-01","second-round-business-tables-2026-12-01","energy-exports-jan-oct-2026","energy-exports-growth-jan-oct-2026"]){assert.equal(data.metrics.find(item=>item.id===id).sourceId,latestSource.id);}
const clone=value=>JSON.parse(JSON.stringify(value));
const duplicate=clone(data);duplicate.metrics[1].id=duplicate.metrics[0].id;
assert.throws(()=>api.validate(duplicate),/duplicados/);
const insecure=clone(data);insecure.sources[0].sourceUrl="http://example.org/source";
assert.throws(()=>api.validate(insecure),/HTTPS/);
const orphan=clone(data);orphan.metrics[0].sourceId="missing-source";
assert.throws(()=>api.validate(orphan),/no tiene fuente/);
const invalidPublication=clone(data);invalidPublication.sources.find(item=>item.id==="second-round-agenda-2026-12-01").publicationDateStatus=undefined;
assert.throws(()=>api.validate(invalidPublication),/Fechas de fuente/);
const invalidDate=clone(data);invalidDate.sources[0].checkedAt="2026-02-30";
assert.throws(()=>api.validate(invalidDate),/Fechas de fuente/);
const futureCheck=clone(data);futureCheck.sources[0].checkedAt="2026-12-02";
assert.throws(()=>api.validate(futureCheck),/Fechas de fuente/);
const unlinkedSource=clone(data);unlinkedSource.sections[0].sourceIds=["round-outcome-2026-10-29"];
assert.throws(()=>api.validate(unlinkedSource),/no está vinculada/);
const duplicateRegistration=clone(data);duplicateRegistration.sections[2].registration.sourceId=duplicateRegistration.sources[0].id;
assert.throws(()=>api.validate(duplicateRegistration),/Fuente de estado de inscripción ausente o no vinculada/);
const invalidAnnouncement=clone(data);invalidAnnouncement.sections[2].announcedAt="2026-12-03";
assert.throws(()=>api.validate(invalidAnnouncement),/Fecha de anuncio de evento inválida/);
const duplicateSession=clone(data);duplicateSession.sections[2].technicalProgram.items[1].id=duplicateSession.sections[2].technicalProgram.items[0].id;
assert.throws(()=>api.validate(duplicateSession),/Sesión técnica duplicada/);
const unorderedSession=clone(data);unorderedSession.sections[2].technicalProgram.items[1].time="09:00";
assert.throws(()=>api.validate(unorderedSession),/Sesión técnica duplicada/);
const unlinkedProgram=clone(data);unlinkedProgram.sections[2].technicalProgram.sourceId="round-outcome-2026-10-29";
assert.throws(()=>api.validate(unlinkedProgram),/Programa técnico sin fuente/);
for(const phrase of ["Próximo encuentro","Fecha programada transcurrida; resultado no verificado","Fecha límite hoy (inclusive)","Inscripción cerrada","Plazo finalizado","Consultar portal oficial ↗","Empresas compradoras anunciadas","Proveedores convocados","Agenda y sede oficial","Acreditaciones","Jornada general","Ver agenda oficial ↗","Fuente oficial · fecha de publicación no informada · consultada","Charlas técnicas · programa oficial","Ver programa técnico oficial ↗","RIGI-TEC","Instrumentos mercado de capitales","Energía PyME: cómo ser parte de la cadena de valor YPF","Caso articulación proveedores Parque Eólico Olavarría","Programa técnico oficial consultado el 01/12/2026. Los horarios y participantes se reproducen tal como figuran en Argentina.gob.ar. No acredita realización efectiva ni disponibilidad de inscripción.",
"Empresas compradoras anunciadas (11/11)",
"Proveedores convocados (11/11)",
"Antecedente del anuncio inicial del 11/11/2026: 60 empresas compradoras previstas. La actualización oficial del 01/12 informa 56; se conserva el dato anterior por trazabilidad. No confirma asistencia efectiva ni publica la nómina individual.",
"Antecedente del anuncio inicial del 11/11/2026: más de 2.000 proveedoras previstas. La actualización oficial del 01/12 informa 2.800 empresas y PyMEs proveedoras; se conserva el dato anterior por trazabilidad. No es un registro de inscripciones ni de asistentes confirmados.",
"Empresas compradoras informadas (01/12)",
"Empresas y PyMEs proveedoras informadas (01/12)",
"Mesas de negocios y networking anunciadas",
"Exportaciones energéticas acumuladas (ene-oct 2026)",
"Variación interanual de exportaciones energéticas",
"La actualización oficial del 01/12/2026 informa 56 grandes compañías con proyectos activos y en desarrollo. Es una cifra anunciada para el encuentro; no confirma asistencia efectiva, reuniones realizadas ni contratos.",
"La comunicación oficial del 01/12/2026 informa 2.800 empresas y PyMEs proveedoras que tendrán oportunidad de vinculación. No equivale a asistentes efectivos, inscripciones validadas ni contratos.",
"La fuente anuncia 120 mesas de negocios y espacios de networking; no acredita que se hayan realizado ni que cada empresa tenga una reunión asignada.",
"Valor de exportaciones energéticas comunicado el 01/12/2026 para enero-octubre de 2026. Es flujo comercial bruto, no inversión, utilidad ni desembolso.",
"Variación interanual del valor exportado en energía, según la comunicación oficial del 01/12/2026; no equivale a variación del volumen físico.",
"La actualización oficial publicada el 01/12/2026 informa 56 grandes compañías compradoras, 2.800 empresas y PyMEs proveedoras y 120 mesas de negocios y espacios de networking para el encuentro del 02/12 en el Hipódromo de San Isidro. El anuncio inicial del 11/11 había informado 60 compradoras y más de 2.000 proveedoras; esos valores se conservan como antecedente histórico, no se suman ni representan asistentes confirmados. La agenda oficial consultada el 01/12 confirma jornada de 08:00 a 18:00, acreditaciones de 08:00 a 09:30 y reuniones B2B de 10:00 a 18:00. Los 14 proyectos aprobados y 13 en evaluación corresponden al corte comunicado el 11/11/2026, no a un padrón actualizado al 01/12.",
"Argentina.gob.ar — Actualización oficial de la Segunda Ronda de Negocios RIGI (01/12/2026)",
"La comunicación oficial publicada el 01/12/2026 confirma que la Segunda Ronda RIGI se realizará el 02/12/2026 de 08:00 a 18:00 en el Hipódromo de San Isidro. Informa 56 grandes compañías compradoras, 2.800 empresas y PyMEs proveedoras y 120 mesas de negocios y espacios de networking; son cifras anunciadas, no asistencia, reuniones realizadas ni contratos confirmados. También informa exportaciones energéticas por USD 14.145 millones entre enero y octubre de 2026, 57% más interanual; es valor exportado, no inversión ni desembolso."
])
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
moduleApi.exports.render(root,data,new Date("2026-12-01T15:00:00Z"));
const flatten=node=>[node.textContent,...node.children.flatMap(flatten)];
const rendered=flatten(root).join(" ");
assert.match(rendered,/Próximo encuentro/);
assert.match(rendered,/Inscripción cerrada/);
assert.match(rendered,/Plazo finalizado/);
assert.match(rendered,/Agenda y sede oficial/);
assert.match(rendered,/08:00–09:30/);
assert.match(rendered,/10:00–18:00/);
assert.match(rendered,/Charlas técnicas · programa oficial/);
assert.match(rendered,/12:10/);
assert.match(rendered,/Parque Eólico Olavarría/);
assert.match(rendered,/Walter Actis, YPF/);
assert.match(rendered,/14:15/);
assert.match(rendered,/17:30/);
assert.match(rendered,/Hipódromo de San Isidro/);
assert.match(rendered,/60/);
assert.match(rendered,/56/);
assert.match(rendered,/2\.800/);
assert.match(rendered,/120/);
assert.match(rendered,/14\.145/);
assert.match(rendered,/57%/);
const collectLinks=node=>[...(node.tagName==="a"?[node]:[]),...node.children.flatMap(collectLinks)];
assert.ok(collectLinks(root).some(link=>link.href===data.sources.find(item=>item.id===event.registration.sourceId).sourceUrl));
assert.ok(collectLinks(root).some(link=>link.href==="https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/agenda-ronda-de-negocios-rigi-san-isidro-buenos-aires"));
assert.ok(collectLinks(root).some(link=>link.href==="https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/agenda-ronda-de-negocios-rigi-san-isidro-buenos-aires/charlas"));
const afterEventRoot=new FakeElement("div");
moduleApi.exports.render(afterEventRoot,data,new Date("2026-12-03T15:00:00Z"));
const afterEventText=flatten(afterEventRoot).join(" ");
assert.match(afterEventText,/Fecha programada transcurrida; resultado no verificado/);
assert.match(afterEventText,/Plazo finalizado/);
const page=fs.readFileSync("nodos-estrategicos/index.html","utf8");
assert.ok(page.includes('id="rigi-supplier-ecosystem-content"'));
assert.ok(page.includes('../assets/rigi-supplier-ecosystem.js'));
assert.ok(page.includes('id="rigi-supplier-ecosystem-style"'));
assert.ok(page.includes("La escala del mercado proveedor y las próximas rondas"));
assert.ok(page.includes("Las cifras de la segunda ronda son anuncios previos"));
assert.ok(page.includes("corte documental al 01/12/2026"));
console.log("RIGI supplier ecosystem: agenda de 14 sesiones, actualización oficial del 01/12, 22 métricas, 8 fuentes únicas, validación de IDs/fechas/horarios y trazabilidad verificados.");
