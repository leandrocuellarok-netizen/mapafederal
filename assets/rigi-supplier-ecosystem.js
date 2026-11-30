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
      let parsed;
      try{parsed=new URL(source.sourceUrl);}catch(_){throw new Error("URL de fuente inválida");}
      if(parsed.protocol!=="https:")throw new Error("Las fuentes deben usar HTTPS");
      if(urls.has(source.sourceUrl))throw new Error("URL de fuente duplicada");
      urls.add(source.sourceUrl);
      if(!isoDate(source.publishedAt)||!isoDate(source.checkedAt)||source.checkedAt<source.publishedAt||source.checkedAt>data.updatedAt)throw new Error("Fechas de fuente inválidas");
      if(typeof source.sourceName!=="string"||!source.sourceName.trim()||typeof source.scope!=="string"||!source.scope.trim())throw new Error("Falta el nombre o alcance de la fuente");
    }
    const usedMetrics=new Set(),metricSectionSources=new Map();
    for(const section of data.sections){
      if(!isoDate(section.date)||section.date>data.updatedAt)throw new Error("Fecha de sección inválida");
      if(typeof section.title!=="string"||!section.title.trim()||typeof section.description!=="string"||!section.description.trim()||typeof section.location!=="string"||!section.location.trim())throw new Error("Sección sin título, descripción o ubicación");
      if(!Array.isArray(section.metricIds)||!section.metricIds.length||!Array.isArray(section.sourceIds)||!section.sourceIds.length)throw new Error("Sección sin métricas o fuentes");
      if(new Set(section.metricIds).size!==section.metricIds.length||new Set(section.sourceIds).size!==section.sourceIds.length)throw new Error("Referencias duplicadas dentro de una sección");
      for(const id of section.metricIds){if(!metrics.has(id)||usedMetrics.has(id))throw new Error("Métrica ausente o asignada más de una vez");usedMetrics.add(id);metricSectionSources.set(id,new Set(section.sourceIds));}
      for(const id of section.sourceIds)if(!sources.has(id))throw new Error("Fuente de sección inexistente");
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
  function render(root,data){
    validate(data);
    const sourceMap=new Map(data.sources.map(source=>[source.id,source]));
    const metricMap=new Map(data.metrics.map(metric=>[metric.id,metric]));
    root.replaceChildren();
    data.sections.forEach(section=>{
      const article=element("article","rigi-supplier-section");
      article.append(element("h4","",section.title));
      const meta=element("p","rigi-supplier-section-meta",section.date.split("-").reverse().join("/")+" · "+section.location);
      article.append(meta);
      article.append(element("p","rigi-supplier-section-description",section.description));
      const grid=element("div","rigi-supplier-metrics");
      section.metricIds.forEach(id=>{
        const metric=metricMap.get(id);
        const card=element("div","rigi-supplier-metric");
        card.append(element("strong","",formatMetric(metric)));
        card.append(element("span","",metric.label));
        card.append(element("small","",metric.note));
        grid.append(card);
      });
      article.append(grid);
      const links=element("div","rigi-supplier-sources");
      section.sourceIds.forEach(id=>{
        const source=sourceMap.get(id);
        const link=element("a","",source.sourceName+" ↗");
        link.href=source.sourceUrl;link.target="_blank";link.rel="noopener noreferrer";
        links.append(link);
        const published=element("span","", "Fuente oficial · publicada");
        const publishedDate=element("time","",source.publishedAt.split("-").reverse().join("/"));
        publishedDate.dateTime=source.publishedAt;
        links.append(published,publishedDate);
      });
      article.append(links);
      root.append(article);
    });
    root.setAttribute("aria-busy","false");
    root.dataset.updatedAt=data.updatedAt;
    return root;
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
