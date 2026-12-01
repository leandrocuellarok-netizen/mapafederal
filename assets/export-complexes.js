/* Source-aware validation, filtering and CSV export for INDEC export complexes. */
(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.MapaFederalExportComplexes=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const isIsoDate=value=>{
    if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
    const parsed=new Date(value+"T00:00:00Z");
    return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
  };
  const validHttps=value=>{
    try{const url=new URL(value);return url.protocol==="https:"&&Boolean(url.hostname);}
    catch(_){return false;}
  };
  const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  function validateCatalog(data){
    if(!data||data.schemaVersion!==1||data.scope!=="national"||data.dataStatus!=="provisional"||data.publisher!=="INDEC")throw new Error("Contrato, alcance o estado estadístico inválido.");
    if(data.period!=="Primer semestre de 2026"||!isIsoDate(data.published)||!isIsoDate(data.updatedAt))throw new Error("Período o fechas de publicación inválidos.");
    if(!data.verification||data.verification.status!=="verified"||!isIsoDate(data.verification.checkedAt)||typeof data.verification.scope!=="string"||!data.verification.scope.trim())throw new Error("Falta verificación fechada y con alcance.");
    if(data.verification.checkedAt<data.published||data.verification.checkedAt>data.updatedAt)throw new Error("Fechas de verificación incoherentes.");
    const urls=[data.sourceUrl,data.sourcePageUrl,data.tablesUrl,data.opexUrl];
    if(urls.some(url=>!validHttps(url))||new Set(urls).size!==urls.length)throw new Error("Las fuentes deben ser HTTPS y únicas.");
    if(!Array.isArray(data.complexes)||data.complexes.length!==37)throw new Error("El catálogo debe contener exactamente 37 complejos numerados.");
    if(!Array.isArray(data.supplementaryCategories)||data.supplementaryCategories.length!==3)throw new Error("Las categorías agregadas deben conservarse separadas.");
    const ids=new Set(),names=new Set();
    for(const item of data.complexes){
      if(!item||typeof item.id!=="string"||!/^[a-z0-9-]+$/.test(item.id)||ids.has(item.id))throw new Error("ID de complejo ausente o duplicado.");
      if(typeof item.name!=="string"||!item.name.trim()||names.has(normalize(item.name)))throw new Error("Nombre de complejo ausente o duplicado.");
      ids.add(item.id);names.add(normalize(item.name));
      if(typeof item.sectorGroup!=="string"||!item.sectorGroup.trim())throw new Error("Falta agrupación de navegación.");
      if(!Number.isFinite(item.exportUsdMillions)||item.exportUsdMillions<=0||!Number.isFinite(item.yearOnYearPct))throw new Error("Valor o variación de exportación inválidos.");
      if(typeof item.sourceTable!=="string"||!item.sourceTable||typeof item.sourcePage!=="string"||!item.sourcePage)throw new Error("Falta referencia al cuadro o página.");
      if(item.rank!==null&&(!Number.isInteger(item.rank)||item.rank<1||item.rank>10))throw new Error("Ranking de complejo inválido.");
      if(item.sharePctPublished!==null&&(!Number.isFinite(item.sharePctPublished)||item.sharePctPublished<0||item.sharePctPublished>100))throw new Error("Participación publicada inválida.");
      if(item.hhi!==null&&(!Number.isFinite(item.hhi)||item.hhi<0||item.hhi>1))throw new Error("IHH fuera de rango.");
      if(item.destinationCount!==null&&(!Number.isInteger(item.destinationCount)||item.destinationCount<1))throw new Error("Cantidad de destinos inválida.");
      if(item.rank!==null&&(!Number.isFinite(item.sharePctPublished)||!Number.isFinite(item.hhi)||!Number.isInteger(item.destinationCount)))throw new Error("Los diez principales requieren participación, IHH y destinos.");
      if(item.rank===null&&(item.hhi!==null||item.destinationCount!==null))throw new Error("No se deben atribuir métricas resumidas no incorporadas.");
    }
    const ranked=data.complexes.filter(item=>item.rank!==null);
    if(ranked.length!==10||ranked.some((item,index)=>item.rank!==index+1))throw new Error("El ranking de los diez principales está incompleto.");
    for(let i=1;i<data.complexes.length;i++)if(data.complexes[i-1].exportUsdMillions<data.complexes[i].exportUsdMillions)throw new Error("Los complejos deben estar ordenados por exportaciones descendentes.");
    const allIds=new Set(ids);
    for(const item of data.supplementaryCategories){
      if(!item||typeof item.id!=="string"||allIds.has(item.id)||!item.name||!Number.isFinite(item.exportUsdMillions)||item.exportUsdMillions<0||!Number.isFinite(item.yearOnYearPct))throw new Error("Categoría agregada inválida o duplicada.");
      allIds.add(item.id);
    }
    if(data.totalExportsUsdMillions!==49511||data.principalComplexesUsdMillions!==46339||data.topTenUsdMillions!==38795||data.otherComplexesUsdMillions!==7545||data.restOfExportsUsdMillions!==3172)throw new Error("Los totales de control no coinciden con el informe.");
    if(data.complexesSharePct!==93.6||data.topTenSharePct!==78.4)throw new Error("Las participaciones de control no coinciden con el informe.");
    return {complexCount:data.complexes.length,supplementaryCount:data.supplementaryCategories.length,topTenCount:ranked.length};
  }
  function filterComplexes(complexes,options){
    const settings=options||{};
    const query=normalize(settings.query||"");
    const group=settings.group||"all";
    const sort=settings.sort||"value";
    const filtered=complexes.filter(item=>(group==="all"||item.sectorGroup===group)&&(!query||normalize([item.name,item.sectorGroup,item.id].join(" ")).includes(query)));
    return filtered.sort((a,b)=>{
      if(sort==="growth")return b.yearOnYearPct-a.yearOnYearPct||b.exportUsdMillions-a.exportUsdMillions;
      if(sort==="decline")return a.yearOnYearPct-b.yearOnYearPct||b.exportUsdMillions-a.exportUsdMillions;
      return b.exportUsdMillions-a.exportUsdMillions||a.name.localeCompare(b.name,"es");
    });
  }
  function toExportTable(data,complexes){
    validateCatalog(data);
    const rows=(complexes||data.complexes).map(item=>{
      const published=Number.isFinite(item.sharePctPublished);
      const share=published?item.sharePctPublished:(item.exportUsdMillions/data.totalExportsUsdMillions*100);
      return [
        item.name,item.sectorGroup,item.exportUsdMillions,item.yearOnYearPct,Number(share.toFixed(3)),
        published?"Publicada por INDEC":"Calculada sobre montos redondeados",
        item.hhi??"",item.destinationCount??"",data.period,data.dataStatus,data.publisher,
        data.published,data.verification.status,data.verification.checkedAt,data.verification.scope,
        data.sourceName,data.sourceUrl,item.sourceTable,item.sourcePage
      ];
    });
    return {
      headers:["Complejo","Agrupación de navegación","Exportaciones USD millones","Variación interanual %","Participación del total %","Procedencia de participación","IHH de destinos","Cantidad de destinos","Período","Estado estadístico","Organismo","Fecha de publicación","Estado de verificación","Fecha de verificación","Alcance de verificación","Nombre de fuente","URL de fuente","Cuadro","Página"],
      rows
    };
  }
  function csvCell(value){
    const text=String(value??"");
    const safe=typeof value==="string"&&/^[\s\uFEFF]*[=+\-@]/.test(text)?"'"+text:text;
    return '"'+safe.replace(/"/g,'""')+'"';
  }
  function toCsv(table){
    if(!table||!Array.isArray(table.headers)||!Array.isArray(table.rows))throw new TypeError("Tabla CSV inválida.");
    return "\uFEFF"+[table.headers,...table.rows].map(row=>row.map(csvCell).join(";")).join("\r\n");
  }
  return {validateCatalog,filterComplexes,toExportTable,toCsv};
});
