(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.MapaFederalPbaEnergyMiningRound=api;
  if(root&&root.document){
    const mount=()=>{
      const container=root.document.getElementById("pba-energy-mining-round");
      if(container)api.load(container,"../data/pba-energy-mining-round-2026.json");
    };
    if(root.document.readyState==="loading")root.document.addEventListener("DOMContentLoaded",mount,{once:true});
    else mount();
  }
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const isoDate=value=>{
    if(typeof value!=="string"||!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;
    const parsed=new Date(value+"T00:00:00Z");
    return !Number.isNaN(parsed.valueOf())&&parsed.toISOString().slice(0,10)===value;
  };
  const unique=values=>new Set(values).size===values.length;
  function validateDataset(data){
    if(!data||data.schemaVersion!==1||data.datasetId!=="pba-energy-mining-business-round-2026")throw new Error("Identidad o versión del catálogo de rondas inválida.");
    if(!isoDate(data.updatedAt)||!isoDate(data.checkedAt)||data.checkedAt>data.updatedAt)throw new Error("Fecha de actualización o verificación inválida.");
    if(!Array.isArray(data.events)||data.events.length!==1||!Array.isArray(data.sources)||data.sources.length<4)throw new Error("Faltan el evento o las fuentes oficiales.");
    const sourceIds=data.sources.map(item=>item.id);
    const sourceUrls=data.sources.map(item=>item.url);
    if(!unique(sourceIds)||!unique(sourceUrls))throw new Error("IDs o URLs de fuente duplicados.");
    const sourceById=new Map(data.sources.map(item=>[item.id,item]));
    for(const source of data.sources){
      if(!source.id||!source.name||!isoDate(source.checkedAt)||source.checkedAt>data.checkedAt)throw new Error("Metadatos de fuente incompletos.");
      if(source.publishedAt!==null&&(!isoDate(source.publishedAt)||source.publishedAt>source.checkedAt))throw new Error("Fecha de publicación de fuente inconsistente.");
      let url;try{url=new URL(source.url);}catch{throw new Error("URL de fuente inválida.");}
      if(url.protocol!=="https:")throw new Error("Las fuentes deben utilizar HTTPS.");
    }
    const ids=new Set();
    for(const event of data.events){
      if(!event.id||ids.has(event.id))throw new Error("ID de evento duplicado o vacío.");
      ids.add(event.id);
      if(!event.name||event.eventStatus!=="scheduled"||!isoDate(event.eventDate)||typeof event.startAt!=="string"||!event.startAt.startsWith(event.eventDate+"T")||Number.isNaN(Date.parse(event.startAt)))throw new Error("Fecha o estado del evento inválido.");
      if(!event.venue||!event.city||!event.municipality||!event.province||!event.startTime||event.attendance!=="Presencial")throw new Error("Localización u horario del evento incompletos.");
      if(!event.buyerCount||event.buyerCount.qualifier!=="approximately"||!Number.isInteger(event.buyerCount.value)||event.buyerCount.value<=0)throw new Error("Cantidad aproximada de compradoras inválida.");
      if(!Array.isArray(event.sectors)||event.sectors.length<3||!Array.isArray(event.activities)||event.activities.length<3)throw new Error("Faltan sectores o actividades.");
      if(!Array.isArray(event.buyerSegments)||event.buyerSegments.length<4||!Array.isArray(event.internationalBuyers)||event.internationalBuyers.length<5)throw new Error("Faltan segmentos o compradoras internacionales.");
      const segmentIds=event.buyerSegments.map(item=>item.id);
      if(!unique(segmentIds))throw new Error("Segmentos de compradoras duplicados.");
      const companyNames=event.buyerSegments.flatMap(item=>item.companies||[]);
      if(companyNames.length<20||!unique(companyNames))throw new Error("Empresas compradoras vacías o duplicadas.");
      const internationalNames=event.internationalBuyers.map(item=>item.name);
      if(!unique(internationalNames)||event.internationalBuyers.some(item=>!item.name||!item.country))throw new Error("Compradoras internacionales incompletas o duplicadas.");
      if(!event.buyerListNote||!event.registration||event.registration.status!=="closed"||!isoDate(event.registration.closedAt)||event.registration.closedAt>=event.eventDate)throw new Error("El estado o la fecha de cierre de inscripción son inconsistentes.");
      if(!event.registration.officialPageUrl||!event.registration.statusEvidence||!event.registration.eligibility||!event.registration.selectionRule)throw new Error("Falta la evidencia de cierre o la regla de selección.");
      if(!event.previousEdition||event.previousEdition.year>=Number(event.eventDate.slice(0,4))||event.previousEdition.buyerCompanies<=0||event.previousEdition.supplierPymesMinimum<=0||event.previousEdition.supplierPymesQualifier!=="more_than")throw new Error("La referencia histórica de la edición anterior es inválida.");
      if(!event.verification||event.verification.status!=="verified"||!isoDate(event.verification.checkedAt)||event.verification.checkedAt>data.checkedAt||!event.verification.scope)throw new Error("La verificación del evento está incompleta.");
      if(!Array.isArray(event.sourceIds)||event.sourceIds.length<4||!unique(event.sourceIds)||event.sourceIds.some(id=>!sourceById.has(id)))throw new Error("El evento tiene fuentes inexistentes o duplicadas.");
    }
    const registrationUrl=new URL(data.events[0].registration.officialPageUrl);
    if(registrationUrl.protocol!=="https:")throw new Error("La página de estado de inscripción debe utilizar HTTPS.");
    return {eventCount:data.events.length,sourceCount:data.sources.length,buyerSegmentCount:data.events[0].buyerSegments.length,namedBuyerExamples:data.events[0].buyerSegments.reduce((n,item)=>n+item.companies.length,0),internationalBuyerExamples:data.events[0].internationalBuyers.length};
  }
  function temporalStatus(event,now){
    const current=now instanceof Date?now:new Date(now);
    if(Number.isNaN(current.valueOf()))throw new Error("Fecha de consulta inválida.");
    const start=new Date(event.startAt);
    if(Number.isNaN(start.valueOf()))throw new Error("Fecha de inicio del evento inválida.");
    if(current<start)return {code:"upcoming",label:"Evento programado",note:"La fecha y el horario corresponden al anuncio oficial; no implican confirmación de reuniones individuales."};
    return {code:"elapsed_unverified",label:"Fecha programada transcurrida",note:"La fecha anunciada ya pasó. La realización, asistencia, reuniones y resultados posteriores no están verificados en este catálogo."};
  }
  function element(doc,tag,className,text){
    const node=doc.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined&&text!==null)node.textContent=String(text);
    return node;
  }
  function appendList(doc,parent,items,className){
    const list=element(doc,"ul",className);
    for(const value of items)list.appendChild(element(doc,"li","",value));
    parent.appendChild(list);
    return list;
  }
  function addLink(doc,parent,label,url){
    let parsed;
    try{parsed=new URL(url);}catch{return;}
    if(parsed.protocol!=="https:")return;
    const link=element(doc,"a","",label);
    link.href=parsed.href;
    link.target="_blank";
    link.rel="noopener noreferrer";
    parent.appendChild(link);
  }
  function renderDataset(data,container,now){
    const summary=validateDataset(data);
    const event=data.events[0];
    const temporal=temporalStatus(event,now||new Date());
    const doc=container.ownerDocument;
    const card=element(doc,"article","pba-event-shell");
    const head=element(doc,"div","pba-event-head");
    const heading=element(doc,"div","pba-event-heading");
    heading.appendChild(element(doc,"span","pba-event-kicker","AGENDA COMERCIAL · INTELIGENCIA TERRITORIAL"));
    heading.appendChild(element(doc,"h3","",event.name));
    heading.appendChild(element(doc,"p","",event.buyerCount.label));
    const badges=element(doc,"div","pba-event-badges");
    badges.appendChild(element(doc,"span","pba-event-status pba-event-upcoming",temporal.label));
    badges.appendChild(element(doc,"span","pba-event-status pba-event-closed","Inscripción cerrada · 13/11/2026"));
    head.append(heading,badges);
    card.appendChild(head);
    const facts=element(doc,"div","pba-event-facts");
    const dateLabel=new Intl.DateTimeFormat("es-AR",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"America/Argentina/Buenos_Aires"}).format(new Date(event.startAt));
    [
      ["Fecha y hora",dateLabel+" · "+event.startTime+" (Argentina)"],
      ["Sede",event.venue+" · "+event.city],
      ["Modalidad",event.attendance],
      ["Compradoras",event.buyerCount.label]
    ].forEach(([label,value])=>{
      const fact=element(doc,"div","pba-event-fact");
      fact.append(element(doc,"small","",label),element(doc,"strong","",value));
      facts.appendChild(fact);
    });
    card.appendChild(facts);
    const note=element(doc,"div","pba-event-caveat",event.registration.statusEvidence+" "+event.registration.selectionRule+" "+temporal.note);
    card.appendChild(note);
    const columns=element(doc,"div","pba-event-columns");
    const buyerBlock=element(doc,"section","pba-event-buyer-block");
    buyerBlock.appendChild(element(doc,"h4","","Cadenas de valor y empresas nombradas"));
    buyerBlock.appendChild(element(doc,"p","pba-event-muted",event.buyerListNote));
    const details=element(doc,"details","pba-event-details");
    details.appendChild(element(doc,"summary","","Ver ejemplos de empresas compradoras por sector"));
    const groups=element(doc,"div","pba-event-buyer-groups");
    for(const segment of event.buyerSegments){
      const group=element(doc,"div","pba-event-buyer-group");
      group.appendChild(element(doc,"strong","",segment.label));
      appendList(doc,group,segment.companies,"pba-event-company-list");
      groups.appendChild(group);
    }
    details.appendChild(groups);
    buyerBlock.appendChild(details);
    const international=element(doc,"section","pba-event-international");
    international.appendChild(element(doc,"h4","","Compradoras internacionales mencionadas"));
    appendList(doc,international,event.internationalBuyers.map(item=>item.name+" · "+item.country),"pba-event-company-list");
    international.appendChild(element(doc,"p","pba-event-muted","La convocatoria 2025 reunió a "+event.previousEdition.supplierPymesQualifier.replace("more_than","más de")+" "+event.previousEdition.supplierPymesMinimum+" PyMEs y "+event.previousEdition.buyerCompanies+" empresas compradoras. Es un antecedente, no un resultado de 2026."));
    columns.append(buyerBlock,international);
    card.appendChild(columns);
    const activities=element(doc,"div","pba-event-activities");
    activities.appendChild(element(doc,"span","pba-event-kicker","FORMATO ANUNCIADO"));
    appendList(doc,activities,event.activities,"pba-event-activity-list");
    card.appendChild(activities);
    const footer=element(doc,"div","pba-event-footer");
    const sourceLinks=element(doc,"div","pba-event-sources");
    for(const sourceId of event.sourceIds){
      const source=data.sources.find(item=>item.id===sourceId);
      if(source)addLink(doc,sourceLinks,source.name+" ↗",source.url);
    }
    footer.appendChild(sourceLinks);
    const official=element(doc,"div","pba-event-official");
    addLink(doc,official,"Consultar página oficial de rondas (inscripción cerrada) ↗",event.registration.officialPageUrl);
    footer.appendChild(official);
    footer.appendChild(element(doc,"small","pba-event-verified","Fuentes verificadas: "+data.checkedAt+" · "+summary.namedBuyerExamples+" ejemplos de compradoras identificadas; no es una nómina completa."));
    card.appendChild(footer);
    container.replaceChildren(card);
    container.dataset.loaded="true";
    container.setAttribute("aria-busy","false");
    return summary;
  }
  async function load(container,path){
    try{
      const response=await fetch(path,{cache:"no-store"});
      if(!response.ok)throw new Error("No se pudo recuperar la agenda oficial.");
      const data=await response.json();
      return renderDataset(data,container);
    }catch(error){
      container.textContent="La agenda comercial no pudo cargarse o validarse. Consultá la página oficial de Rondas de Negocios de la Provincia.";
      container.dataset.loaded="false";
      container.setAttribute("aria-busy","false");
      return null;
    }
  }
  return {validateDataset,temporalStatus,renderDataset,load};
});