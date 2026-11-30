(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.MapaFederalPbaSchoolAllocations=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  function normalize(value){
    return String(value??"").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/[^a-z0-9]+/gi,"").toLowerCase();
  }
  function dateIsValid(value){
    return typeof value==="string"&&/^\\d{4}-\\d{2}-\\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value+"T00:00:00Z"));
  }
  function validateDataset(data,territories){
    if(!data||data.schemaVersion!==1||data.datasetId!=="pba-school-maintenance-allocation-2026")throw new Error("Identidad o versión del catálogo inválida.");
    if(!Array.isArray(data.records)||!Array.isArray(data.sources)||!territories||!Array.isArray(territories.sections))throw new Error("Faltan registros, fuentes o territorios.");
    if(data.records.length!==data.recordCount||data.recordCount!==64)throw new Error("El número de distritos no coincide con el anexo.");
    if(territories.municipalityCount!==135||data.coverage?.municipalityCount!==135)throw new Error("El universo municipal no coincide con los 135 partidos.");
    if(data.coverage.municipalitiesWithAllocation!==data.recordCount)throw new Error("La cobertura municipal no coincide con los registros.");
    if(Math.abs(data.coverage.coveragePct-data.recordCount/135*100)>0.051)throw new Error("El porcentaje de cobertura no concilia.");
    if(!dateIsValid(data.updatedAt)||!dateIsValid(data.checkedAt)||data.checkedAt>data.updatedAt)throw new Error("Fecha de actualización o verificación inválida.");
    if(data.resolution?.status!=="authorized"||data.resolution?.number!=="RESOC-2026-4774-GDEBA-DGCYE")throw new Error("Estado o norma de asignación inválidos.");
    const municipalityMap=new Map();
    for(const section of territories.sections){
      for(const municipality of section.municipalities||[]){
        municipalityMap.set(normalize(municipality.name),{name:municipality.name,sectionNumber:section.number,sectionName:section.name});
      }
    }
    const ids=new Set(),municipalities=new Set();
    const sourceIds=new Set(data.sources.map(source=>source.id));
    const sourceUrls=new Set();
    for(const source of data.sources){
      if(!source.id||!source.name||!dateIsValid(source.checkedAt)||source.checkedAt>data.checkedAt)throw new Error("Metadatos de fuente inválidos.");
      if(ids.has(source.id))throw new Error("ID de fuente duplicado.");
      ids.add(source.id);
      const url=new URL(source.url);
      if(url.protocol!=="https:")throw new Error("La fuente debe utilizar HTTPS.");
      if(sourceUrls.has(url.href))throw new Error("URL de fuente duplicada.");
      sourceUrls.add(url.href);
    }
    let total=0;
    for(const record of data.records){
      if(!record.id||ids.has(record.id))throw new Error("ID duplicado o vacío: "+record.id);
      ids.add(record.id);
      if(!record.municipality||municipalities.has(normalize(record.municipality)))throw new Error("Municipio duplicado o vacío: "+record.municipality);
      municipalities.add(normalize(record.municipality));
      const known=municipalityMap.get(normalize(record.municipality));
      if(!known||known.name!==record.municipality)throw new Error("Municipio no presente en el catálogo territorial: "+record.municipality);
      if(record.electoralSection?.number!==known.sectionNumber||record.electoralSection?.name!==known.sectionName)throw new Error("Sección electoral inconsistente: "+record.municipality);
      if(!Number.isSafeInteger(record.allocationArs)||record.allocationArs<=0)throw new Error("Importe no válido: "+record.municipality);
      if(record.status!=="authorized"||record.paymentStatus!=="not_confirmed"||record.recipient!=="Consejo Escolar")throw new Error("Estado de asignación o destinatario inválido.");
      if(!Array.isArray(record.sourceIds)||!record.sourceIds.length||record.sourceIds.some(id=>!sourceIds.has(id)))throw new Error("Registro sin fuente válida: "+record.municipality);
      total+=record.allocationArs;
    }
    if(total!==data.allocationTotalArs)throw new Error("La suma de las asignaciones no concilia con el total del artículo 1.");
    if(total!==1183468191)throw new Error("El total no coincide con la resolución oficial.");
    return {recordCount:data.records.length,allocationTotalArs:total,coveragePct:data.coverage.coveragePct};
  }
  function filterAllocations(records,filters){
    const query=normalize(filters?.query||"");
    const section=String(filters?.section??"all");
    const sort=filters?.sort||"amount-desc";
    const visible=(records||[]).filter(record=>
      (section==="all"||String(record.electoralSection.number)===section)&&
      (!query||normalize([record.municipality,record.sourceDistrictLabel,record.electoralSection.name].join(" ")).includes(query))
    );
    visible.sort((a,b)=>{
      if(sort==="amount-asc")return a.allocationArs-b.allocationArs||a.municipality.localeCompare(b.municipality,"es");
      if(sort==="name-asc")return a.municipality.localeCompare(b.municipality,"es");
      return b.allocationArs-a.allocationArs||a.municipality.localeCompare(b.municipality,"es");
    });
    return visible;
  }
  function toExportTable(records,data){
    const sourceMap=new Map((data.sources||[]).map(item=>[item.id,item.url]));
    const headers=["Municipio","Etiqueta del anexo","Sección electoral","Asignación autorizada (ARS)","Destinatario","Estado de asignación","Transferencia","Resolución","Fuentes oficiales","Fecha de verificación"];
    const rows=(records||[]).map(record=>[
      record.municipality,
      record.sourceDistrictLabel,
      record.electoralSection.name,
      record.allocationArs,
      record.recipient,
      record.status,
      record.paymentStatus,
      data.resolution.number,
      record.sourceIds.map(id=>sourceMap.get(id)||"").filter(Boolean).join(" | "),
      data.checkedAt
    ]);
    return {headers,rows};
  }
  return {normalize,validateDataset,filterAllocations,toExportTable};
});
