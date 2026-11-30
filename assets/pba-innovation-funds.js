
(function(root){
 "use strict";
 const isoDate=value=>{if(typeof value!=="string"||value.length!==10||value[4]!=="-"||value[7]!=="-")return false;const parsed=new Date(value+"T00:00:00Z");return !Number.isNaN(parsed.valueOf())&&parsed.toISOString().slice(0,10)===value;};
 const unique=values=>new Set(values).size===values.length;
 function validateDataset(data){
  if(!data||data.schemaVersion!==1||data.datasetId!=="pba-innovation-funds-2026")throw new Error("Identidad o versión del catálogo FITBA/FONICS inválida.");
  if(!isoDate(data.updatedAt)||!isoDate(data.checkedAt)||!isoDate(data.announcement?.publishedAt))throw new Error("Fecha de catálogo o anuncio inválida.");
  if(data.checkedAt>data.updatedAt||data.announcement.publishedAt>data.checkedAt)throw new Error("Cronología de verificación inconsistente.");
  if(!Array.isArray(data.funds)||data.funds.length!==2||!Array.isArray(data.sources)||data.sources.length<3)throw new Error("Faltan fondos o fuentes oficiales.");
  const fundIds=data.funds.map(item=>item.id);
  const sourceIds=data.sources.map(item=>item.id);
  const sourceUrls=data.sources.map(item=>item.url);
  if(!unique(fundIds)||!unique(sourceIds)||!unique(sourceUrls))throw new Error("IDs o URLs duplicados.");
  const sourceById=new Map(data.sources.map(item=>[item.id,item]));
  for(const source of data.sources){
   if(!source.id||!source.name||!isoDate(source.publishedAt)||!isoDate(source.checkedAt)||source.checkedAt>data.checkedAt)throw new Error("Metadatos de fuente incompletos.");
   let url;try{url=new URL(source.url);}catch{throw new Error("URL de fuente inválida.");}
   if(url.protocol!=="https:")throw new Error("Las fuentes deben utilizar HTTPS.");
  }
  let projectCount=0;
  for(const fund of data.funds){
   if(!fund.id||!fund.name||!Number.isInteger(fund.projectCount)||fund.projectCount<=0||!["announced","awarded"].includes(fund.stage))throw new Error("Registro de fondo incompleto o con etapa inválida.");
   if(!Array.isArray(fund.sourceIds)||fund.sourceIds.length===0||fund.sourceIds.some(id=>!sourceById.has(id)))throw new Error("Fondo sin fuente asociada.");
   if(fund.submittedProjects!==undefined&&(!Number.isInteger(fund.submittedProjects)||fund.submittedProjects<fund.projectCount))throw new Error("Cantidad de proyectos presentados inconsistente.");
   projectCount+=fund.projectCount;
  }
  if(!data.portfolio||projectCount!==data.portfolio.totalProjects||projectCount!==data.announcement.totalProjects)throw new Error("El total de proyectos no concilia con el detalle por fondo.");
  if(!Number.isFinite(data.portfolio.announcedInvestment?.value)||data.portfolio.announcedInvestment.value<=0||data.portfolio.announcedInvestment.currency!=="ARS")throw new Error("Monto agregado inválido.");
  if(data.funds.some(f=>f.id==="fonics-2026-first-edition"&&f.stage!=="awarded"))throw new Error("La etapa del FONICS debe distinguir la adjudicación publicada.");
  if(data.evidence?.municipalityNamesPublished!==false)throw new Error("La cobertura municipal debe declarar si la nómina fue publicada.");
  return {projectCount,fundCount:data.funds.length,sourceCount:data.sources.length};
 }
 function selectionRatioPct(fund){
  if(!fund||!Number.isFinite(fund.projectCount)||!Number.isFinite(fund.submittedProjects)||fund.submittedProjects<=0)return null;
  return Math.round((fund.projectCount/fund.submittedProjects)*1000)/10;
 }
 const api={validateDataset,selectionRatioPct};
 root.MapaFederalPbaInnovationFunds=api;
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
