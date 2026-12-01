(function(root,factory){
  "use strict";
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root&&root.document){root.MapaFederalRigiSupplierEcosystem=api;api.mount();}
})(typeof window!=="undefined"?window:null,function(){
  "use strict";
  const allowedQualifiers=new Set(["exact","approximately","more_than","reported"]);
  const isoDate=value=>{
    if(typeof value!=="string"||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value))return false;
    const date=new Date(value+"T00:00:00Z");
    return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value;
  };
  function validate(data){
    if(!data||data.schemaVersion!==1||!isoDate(data.updatedAt)||typeof data.title!=="string"||!data.title.trim())throw new Error("Contrato del ecosistema RIGI inválido");
    if(!Array.isArray(data.sections)||!data.sections.length||!Array.isArray(data.metrics)||!data.metrics.length||!Array.isArray(data.sources)||!data.sources.length)throw new Error("Faltan secciones, métricas o fuentes");
    const unique=(items,label)=>{const ids=items.map(item=>item.id);if(ids.some(id=>typeof id!=="string"||!id.trim())||new Set(ids).size!==ids.length)throw new Error(label+" duplicados o vacíos");};
    unique(data.sections,"IDs de sección");unique(data.metrics,"IDs de métrica");unique(data.sources,"IDs de fuente");
    const sources=new Map(data.sources.map(source=>[source.id,source]));
    const metrics=new Map(data.metrics.map(metric=>[metric.id,metric]));
    const urls=new Set();
    for(const source of data.sources){
      let parsed;try{parsed=new URL(source.sourceUrl);}catch(_){throw new Error("URL de fuente inválida");}
      if(parsed.protocol!=="https:")throw new Error("Las fuentes deben usar HTTPS");
      if(urls.has(source.sourceUrl))throw new Error("URL de fuente duplicada");urls.add(source.sourceUrl);
      const publicationDateAvailable=isoDate(source.publishedAt);const publicationDateUndisclosed=source.publishedAt===null&&source.publicationDateStatus==="not_disclosed";if((!publicationDateAvailable&&!publicationDateUndisclosed)||!isoDate(source.checkedAt)||(publicationDateAvailable&&source.checkedAt<source.publishedAt)||source.checkedAt>data.updatedAt)throw new Error("Fechas de fuente inválidas");
      if(typeof source.sourceName!=="string"||!source.sourceName.trim()||typeof source.scope!=="string"||!source.scope.trim())throw new Error("Falta el nombre o alcance de la fuente");
    }
    const usedMetrics=new Set(),metricSectionSources=new Map();
    for(const section of data.sections){
      const upcoming=section.eventStatus==="upcoming";
      if(!isoDate(section.date)||(!upcoming&&section.date>data.updatedAt))throw new Error("Fecha de sección inválida");
      if(section.eventStatus&&!upcoming)throw new Error("Estado de evento no admitido");
      if(upcoming&&(!isoDate(section.announcedAt)||section.announcedAt>data.updatedAt||section.announcedAt>section.date))throw new Error("Fecha de anuncio de evento inválida");
      if(typeof section.title!=="string"||!section.title.trim()||typeof section.description!=="string"||!section.description.trim()||typeof section.location!=="string"||!section.location.trim())throw new Error("Sección sin título, descripción o ubicación");
      if(!Array.isArray(section.metricIds)||!section.metricIds.length||!Array.isArray(section.sourceIds)||!section.sourceIds.length)throw new Error("Sección sin métricas o fuentes");
      if(new Set(section.metricIds).size!==section.metricIds.length||new Set(section.sourceIds).size!==section.sourceIds.length)throw new Error("Referencias duplicadas dentro de una sección");
      for(const id of section.metricIds){if(!metrics.has(id)||usedMetrics.has(id))throw new Error("Métrica ausente o asignada más de una vez");usedMetrics.add(id);metricSectionSources.set(id,new Set(section.sourceIds));}
      for(const id of section.sourceIds)if(!sources.has(id))throw new Error("Fuente de sección inexistente");
      if(section.registration){
        const registration=section.registration;
        if(!upcoming||!isoDate(registration.businessRoundsDeadline)||!isoDate(registration.participantDeadline)||!isoDate(registration.checkedAt))throw new Error("Fechas de inscripción inválidas");
        if(registration.checkedAt>data.updatedAt||registration.checkedAt<section.announcedAt||registration.businessRoundsDeadline>registration.participantDeadline||registration.participantDeadline>section.date)throw new Error("Secuencia de fechas de inscripción inválida");
        for(const field of ["participantScope","note","cutoffTime"])if(typeof registration[field]!=="string"||!registration[field].trim())throw new Error("Falta detalle de inscripción: "+field);
        if(!sources.has(registration.sourceId)||!section.sourceIds.includes(registration.sourceId))throw new Error("Fuente de estado de inscripción ausente o no vinculada");
      }
      if(section.agenda){
        const agenda=section.agenda,time=/^(?:[01]\d|2[0-3]):[0-5]\d$/;
        if(!upcoming||![agenda.startTime,agenda.endTime,agenda.accreditationStart,agenda.accreditationEnd,agenda.b2bStart,agenda.b2bEnd].every(value=>typeof value==="string"&&time.test(value)))throw new Error("Horario de agenda inválido");
        if(!(agenda.startTime<=agenda.accreditationStart&&agenda.accreditationStart<agenda.accreditationEnd&&agenda.accreditationEnd<=agenda.b2bStart&&agenda.b2bStart<agenda.b2bEnd&&agenda.b2bEnd<=agenda.endTime))throw new Error("Secuencia de agenda inválida");
        if(!isoDate(agenda.checkedAt)||agenda.checkedAt>data.updatedAt||!sources.has(agenda.sourceId)||!section.sourceIds.includes(agenda.sourceId))throw new Error("Fuente o fecha de agenda inválida");
      }
      if(section.technicalProgram){
        const program=section.technicalProgram,time=/^(?:[01]\d|2[0-3]):[0-5]\d$/;
        if(!upcoming||!isoDate(program.checkedAt)||program.checkedAt>data.updatedAt||program.checkedAt<section.announcedAt||!sources.has(program.sourceId)||!section.sourceIds.includes(program.sourceId)||!Array.isArray(program.items)||!program.items.length)throw new Error("Programa técnico sin fuente, fecha o alcance válido");
        const sessionIds=new Set();let previousTime="";
        for(const session of program.items){
          if(!session||typeof session.id!=="string"||!session.id.trim()||sessionIds.has(session.id)||typeof session.time!=="string"||!time.test(session.time)||session.time<=previousTime||typeof session.title!=="string"||!session.title.trim()||typeof session.presenter!=="string"||!session.presenter.trim())throw new Error("Sesión técnica duplicada, incompleta o fuera de orden");
          sessionIds.add(session.id);previousTime=session.time;
        }
      }
    }
    if(usedMetrics.size!==data.metrics.length)throw new Error("Hay métricas sin sección");
    for(const metric of data.metrics){
      if(!Number.isFinite(metric.value)||metric.value<0||!allowedQualifiers.has(metric.qualifier))throw new Error("Valor o calificador de métrica inválido");
      if(!sources.has(metric.sourceId))throw new Error("La métrica no tiene fuente");
      if(!metricSectionSources.get(metric.id)?.has(metric.sourceId))throw new Error("La fuente de la métrica no está vinculada a su sección");
      if(typeof metric.label!=="string"||!metric.label.trim()||typeof metric.note!=="string"||!metric.note.trim())throw new Error("Métrica sin etiqueta o cautela");
      if(typeof metric.unit!=="string"||!metric.unit.trim())throw new Error("Métrica sin unidad");
    }
    return true;
  }
  function formatMetric(metric){
    const number=new Intl.NumberFormat("es-AR",{maximumFractionDigits:0}).format(metric.value);
    if(metric.unit==="%")return number+"%";
    if(metric.qualifier==="approximately")return "≈ "+number;
    if(metric.qualifier==="more_than")return "> "+number;
    if(metric.qualifier==="plus")return number+"+";
    return number;
  }
  function element(tag,className,text){
    const node=document.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function dateLabel(value){return value.split("-").reverse().join("/");}
  function argentinaDate(value){
    const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(value);
    const date=Object.fromEntries(parts.map(part=>[part.type,part.value]));
    return date.year+"-"+date.month+"-"+date.day;
  }
  function render(root,data,now){
    validate(data);
    const today=argentinaDate(now||new Date());
    const sourceMap=new Map(data.sources.map(source=>[source.id,source]));
    const metricMap=new Map(data.metrics.map(metric=>[metric.id,metric]));
    root.replaceChildren();
    data.sections.forEach(section=>{
      const article=element("article","rigi-supplier-section");
      article.append(element("h4","",section.title));
      const meta=element("p","rigi-supplier-section-meta");
      if(section.eventStatus==="upcoming"){
        meta.append(element("span","rigi-supplier-event-status",section.date>=today?"Próximo encuentro":"Fecha programada transcurrida; resultado no verificado"));
        const eventDate=element("time","",dateLabel(section.date));eventDate.dateTime=section.date;
        meta.append(eventDate,element("span","",section.location));
      }else meta.textContent=dateLabel(section.date)+" · "+section.location;
      article.append(meta,element("p","rigi-supplier-section-description",section.description));
      if(section.agenda){
        const agenda=section.agenda,box=element("div","rigi-supplier-agenda");
        box.append(element("h5","","Agenda y sede oficial"));
        const gridAgenda=element("div","rigi-supplier-agenda-grid");
        const addAgendaRow=(label,value)=>{const row=element("div","rigi-supplier-agenda-row");row.append(element("strong","",label),element("span","",value));gridAgenda.append(row);};
        addAgendaRow("Acreditaciones",agenda.accreditationStart+"–"+agenda.accreditationEnd);
        addAgendaRow("Jornada general",agenda.startTime+"–"+agenda.endTime);
        addAgendaRow("Reuniones B2B",agenda.b2bStart+"–"+agenda.b2bEnd);
        box.append(gridAgenda);
        const agendaSource=sourceMap.get(agenda.sourceId),agendaLink=element("a","rigi-supplier-agenda-link","Ver agenda oficial ↗");
        agendaLink.href=agendaSource.sourceUrl;agendaLink.target="_blank";agendaLink.rel="noopener noreferrer";box.append(agendaLink);
        article.append(box);
      }
      if(section.technicalProgram){
        const program=section.technicalProgram,box=element("div","rigi-supplier-program");
        box.append(element("h5","","Charlas técnicas · programa oficial"));
        box.append(element("p","rigi-supplier-program-note",program.note));
        const list=element("ol","rigi-supplier-session-list");
        program.items.forEach(session=>{
          const item=element("li","rigi-supplier-session"),time=element("time","rigi-supplier-session-time",session.time),details=element("div","rigi-supplier-session-details");
          time.dateTime=session.time;
          details.append(element("strong","",session.title),element("span","",session.presenter));
          item.append(time,details);list.append(item);
        });
        box.append(list);
        const programSource=sourceMap.get(program.sourceId),programLink=element("a","rigi-supplier-program-link","Ver programa técnico oficial ↗");
        programLink.href=programSource.sourceUrl;programLink.target="_blank";programLink.rel="noopener noreferrer";box.append(programLink);
        article.append(box);
      }
      const grid=element("div","rigi-supplier-metrics");
      section.metricIds.forEach(id=>{
        const metric=metricMap.get(id),card=element("div","rigi-supplier-metric");
        card.append(element("strong","",formatMetric(metric)),element("span","",metric.label),element("small","",metric.note));
        grid.append(card);
      });
      article.append(grid);
      if(section.registration){
        const registration=section.registration,box=element("div","rigi-supplier-registration");
        box.append(element("h5","","Fechas de inscripción"));
        const addRow=(label,deadline,status)=>{
          const row=element("div","rigi-supplier-registration-row");
          row.append(element("strong","",label),element("span","",status));
          const date=element("time","",dateLabel(deadline));date.dateTime=deadline;row.append(date);box.append(row);
        };
        const statusDate=today<registration.checkedAt?registration.checkedAt:today;
        const b2bStatus=statusDate>registration.businessRoundsDeadline?"Inscripción cerrada":statusDate===registration.businessRoundsDeadline?"Fecha límite hoy (inclusive)":"Fecha límite anunciada";
        const participantStatus=statusDate>registration.participantDeadline?"Plazo finalizado":statusDate===registration.participantDeadline?"Fecha límite hoy (inclusive)":"Fecha límite anunciada";
        addRow("Reuniones B2B",registration.businessRoundsDeadline,b2bStatus);
        addRow("Asistencia como participante",registration.participantDeadline,participantStatus);
        box.append(element("p","rigi-supplier-registration-note",registration.participantScope));
        box.append(element("p","rigi-supplier-registration-note",registration.note));
        box.append(element("p","rigi-supplier-registration-note",registration.cutoffTime));
        const registrationSource=sourceMap.get(registration.sourceId),registrationLink=element("a","rigi-supplier-registration-link","Consultar portal oficial ↗");
        registrationLink.href=registrationSource.sourceUrl;registrationLink.target="_blank";registrationLink.rel="noopener noreferrer";box.append(registrationLink);
        article.append(box);
      }
      const links=element("div","rigi-supplier-sources");
      const inlineSourceIds=new Set([section.agenda?.sourceId,section.registration?.sourceId,section.technicalProgram?.sourceId].filter(Boolean));
      section.sourceIds.filter(id=>!inlineSourceIds.has(id)).forEach(id=>{
        const source=sourceMap.get(id),link=element("a","",source.sourceName+" ↗");
        link.href=source.sourceUrl;link.target="_blank";link.rel="noopener noreferrer";links.append(link);
        if(source.publishedAt){
          const published=element("span","","Fuente oficial · publicada"),publishedDate=element("time","",dateLabel(source.publishedAt));
          publishedDate.dateTime=source.publishedAt;links.append(published,publishedDate);
        }else{
          const checked=element("span","","Fuente oficial · fecha de publicación no informada · consultada"),checkedDate=element("time","",dateLabel(source.checkedAt));
          checkedDate.dateTime=source.checkedAt;links.append(checked,checkedDate);
        }
      });
      article.append(links);root.append(article);
    });
    root.setAttribute("aria-busy","false");root.dataset.updatedAt=data.updatedAt;return root;
  }
  function mount(){
    const root=document.getElementById("rigi-supplier-ecosystem-content");
    if(!root||typeof fetch!=="function")return;
    fetch("../data/rigi-supplier-ecosystem-2026.json",{cache:"no-store"})
      .then(response=>{if(!response.ok)throw new Error("HTTP "+response.status);return response.json();})
      .then(data=>render(root,data))
      .catch(error=>{root.setAttribute("aria-busy","false");root.replaceChildren(element("div","empty","El catálogo del ecosistema proveedor no está disponible."));if(typeof console!=="undefined")console.warn("RIGI supplier ecosystem:",error);});
  }
  return {validate,formatMetric,render,mount};
});
