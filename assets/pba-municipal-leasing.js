(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.MapaFederalPbaMunicipalLeasing=api;
  if(root&&root.document){
    const mount=()=>{
      const container=root.document.getElementById("pba-municipal-leasing");
      if(container)api.load(container,"../data/pba-municipal-leasing-2026.json","../data/pba-territories.json").catch(error=>api.showError(container,error));
    };
    if(root.document.readyState==="loading")root.document.addEventListener("DOMContentLoaded",mount,{once:true});
    else mount();
  }
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const isoDate=value=>{
    if(typeof value!=="string"||! /^\d{4}-\d{2}-\d{2}$/.test(value))return false;
    const parsed=new Date(value+"T00:00:00Z");
    return !Number.isNaN(parsed.valueOf())&&parsed.toISOString().slice(0,10)===value;
  };
  const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/gi,"").toLowerCase();
  const unique=values=>new Set(values).size===values.length;
  function validateDataset(data,territories){
    if(!data||data.schemaVersion!==1||data.datasetId!=="pba-municipal-leasing-2026")throw new Error("Identidad o versión del catálogo de leasing municipal inválida.");
    if(!isoDate(data.updatedAt)||!isoDate(data.checkedAt)||data.checkedAt>data.updatedAt)throw new Error("Fecha de actualización o verificación inválida.");
    if(data.jurisdiction!=="Provincia de Buenos Aires"||!Array.isArray(data.records)||data.records.length!==13||data.records.length!==data.coverage?.namedMunicipalityCount)throw new Error("Cobertura o jurisdicción del catálogo inválida.");
    if(!territories||territories.municipalityCount!==135||!Array.isArray(territories.sections)||territories.sections.length!==8)throw new Error("No está disponible el directorio territorial oficial de 135 municipios.");
    const territoryMap=new Map();
    for(const section of territories.sections){
      for(const municipality of section.municipalities||[]){
        const key=normalize(municipality.name);
        if(territoryMap.has(key))throw new Error("Municipio duplicado en el directorio territorial: "+municipality.name);
        territoryMap.set(key,{name:municipality.name,number:section.number,sectionName:section.name});
      }
    }
    if(territoryMap.size!==135||data.coverage.municipalityUniverse!==135)throw new Error("El universo municipal no coincide con los 135 partidos bonaerenses.");
    const program=data.program;
    if(!program||program.id!=="linea-municipios-2026"||program.status!=="agreements_signed"||program.implementationStatus!=="not_verified")throw new Error("Estado documental del programa inválido.");
    if(program.announcementDate!=="2026-09-28"||program.aggregateAmount?.value!==7855000000||program.aggregateAmount?.currency!=="ARS")throw new Error("Monto agregado o fecha del anuncio no coinciden con la fuente oficial.");
    if(!Array.isArray(program.purposeCategories)||program.purposeCategories.length!==5)throw new Error("Faltan categorías de bienes elegibles.");
    const sourceIds=new Set(),sourceUrls=new Set();
    for(const source of data.sources||[]){
      if(!source.id||!source.name||!isoDate(source.checkedAt)||source.checkedAt>data.checkedAt)throw new Error("Metadatos de fuente incompletos.");
      if(sourceIds.has(source.id))throw new Error("ID de fuente duplicado.");
      sourceIds.add(source.id);
      const url=new URL(source.url);
      if(url.protocol!=="https:"||url.username||url.password)throw new Error("Las fuentes deben utilizar HTTPS sin credenciales.");
      if(sourceUrls.has(url.href))throw new Error("URL de fuente duplicada.");
      sourceUrls.add(url.href);
      if(source.publishedAt!==null&&(!isoDate(source.publishedAt)||source.publishedAt>source.checkedAt))throw new Error("Fecha de publicación de fuente inconsistente.");
    }
    if(sourceIds.size!==3||!sourceIds.has("provincia-leasing-municipios-2026")||!sourceIds.has("junta-electoral-pba-secciones-2025")||!sourceIds.has("datos-abiertos-pba-secciones-electorales"))throw new Error("Faltan fuentes oficiales de leasing o de secciones electorales.");
    const ids=new Set(),municipalities=new Set();
    for(const record of data.records){
      if(!record.id||ids.has(record.id))throw new Error("ID de registro duplicado o vacío.");
      ids.add(record.id);
      const key=normalize(record.municipality);
      if(!record.municipality||municipalities.has(key))throw new Error("Municipio duplicado o vacío.");
      municipalities.add(key);
      const known=territoryMap.get(key);
      if(!known||known.name!==record.municipality)throw new Error("Municipio no presente en el directorio territorial: "+record.municipality);
      if(record.electoralSection?.number!==known.number||record.electoralSection?.name!==known.sectionName)throw new Error("Sección electoral inconsistente para "+record.municipality+".");
      if(record.agreementStatus!=="signed"||record.implementationStatus!=="not_verified")throw new Error("No debe confundirse la firma del convenio con su ejecución.");
      if(record.individualAmountArs!==null||record.equipmentDetail!==null)throw new Error("No se permiten importes o bienes individuales no publicados.");
      if(!Array.isArray(record.sourceIds)||!sourceIds.has("provincia-leasing-municipios-2026")||!record.sourceIds.includes("junta-electoral-pba-secciones-2025")||!record.sourceIds.includes("datos-abiertos-pba-secciones-electorales")||record.sourceIds.some(id=>!sourceIds.has(id)))throw new Error("Registro sin trazabilidad completa.");
      if(record.verification?.status!=="verified"||record.verification.checkedAt!==data.checkedAt||!record.verification.scope)throw new Error("Alcance de verificación incompleto.");
    }
    const represented=[...new Set(data.records.map(record=>record.electoralSection.number))].sort((a,b)=>a-b);
    if(!unique(data.coverage.representedElectoralSections)||JSON.stringify(represented)!==JSON.stringify(data.coverage.representedElectoralSections))throw new Error("La cobertura de secciones electorales no concilia.");
    if(data.sources.length!==3||!data.scope?.aggregateAmount||!data.scope?.execution||!data.scope?.microcredits||data.verification?.checkedAt!==data.checkedAt)throw new Error("Faltan cautelas de alcance o verificación.");
    return {recordCount:data.records.length,representedSectionCount:represented.length,aggregateAmountArs:program.aggregateAmount.value};
  }
  function filterRecords(records,filters){
    const query=normalize(filters?.query||"");
    const section=String(filters?.section??"all");
    return (records||[]).filter(record=>
      (section==="all"||String(record.electoralSection.number)===section)&&
      (!query||normalize([record.municipality,record.electoralSection.name].join(" ")).includes(query))
    ).slice().sort((a,b)=>a.municipality.localeCompare(b.municipality,"es"));
  }
  function safeCsvCell(value){
    let text=String(value??"");
    if(/^[\s\u0000-\u001f]*[=+\-@]/.test(text))text="'"+text;
    return '"'+text.replace(/"/g,'""')+'"';
  }
  function toExportTable(records,data){
    const sourceMap=new Map((data.sources||[]).map(source=>[source.id,source.url]));
    const headers=["ID","Municipio","Sección electoral","Número de sección","Instrumento","Estado del convenio","Seguimiento de ejecución","Importe individual (ARS)","Categorías de destino","Fuentes oficiales","Fecha del anuncio","Fecha de verificación","Alcance de verificación"];
    const rows=(records||[]).map(record=>[
      record.id,
      record.municipality,
      record.electoralSection.name,
      record.electoralSection.number,
      data.program.name,
      "Convenio firmado",
      "Ejecución no verificada",
      "",
      data.program.purposeCategories.join("; "),
      record.sourceIds.map(id=>sourceMap.get(id)||"").filter(Boolean).join(" | "),
      data.program.announcementDate,
      record.verification.checkedAt,
      record.verification.scope
    ]);
    return {headers,rows};
  }
  function toCsv(records,data){
    const table=toExportTable(records,data);
    return [table.headers,...table.rows].map(row=>row.map(safeCsvCell).join(",")).join("\r\n");
  }
  function addTextCell(document,row,value){
    const cell=document.createElement("td");
    cell.textContent=value;
    row.appendChild(cell);
  }
  function render(container,data){
    const document=container.ownerDocument;
    const search=container.querySelector("#pba-leasing-search");
    const section=container.querySelector("#pba-leasing-section");
    const body=container.querySelector("#pba-leasing-rows");
    const count=container.querySelector("#pba-leasing-count");
    const exportButton=container.querySelector("#pba-leasing-export");
    const exportStatus=container.querySelector("#pba-leasing-export-status");
    const sourceBox=container.querySelector("#pba-leasing-sources");
    const status=container.querySelector("#pba-leasing-status");
    if(!search||!section||!body||!count||!exportButton||!sourceBox||!status)throw new Error("Faltan controles de la ficha de leasing municipal.");
    const fmt=new Intl.NumberFormat("es-AR",{maximumFractionDigits:0});
    container.querySelector("#pba-leasing-total").textContent=fmt.format(data.records.length);
    container.querySelector("#pba-leasing-sections").textContent=fmt.format(data.coverage.representedElectoralSections.length);
    container.querySelector("#pba-leasing-amount").textContent=data.program.aggregateAmount.displayLabel;
    const cut=container.querySelector("#pba-leasing-cut");
    if(cut)cut.textContent="Corte "+data.checkedAt;
    const sectionOptions=[...new Map(data.records.map(record=>[record.electoralSection.number,record.electoralSection.name])).entries()].sort((a,b)=>a[0]-b[0]);
    for(const [number,name] of sectionOptions){
      const option=document.createElement("option");
      option.value=String(number);
      option.textContent="Sección "+name;
      section.appendChild(option);
    }
    const update=()=>{
      const visible=filterRecords(data.records,{query:search.value,section:section.value});
      body.replaceChildren();
      if(!visible.length){
        const row=document.createElement("tr");
        const cell=document.createElement("td");
        cell.colSpan=5;
        cell.textContent="No hay municipios que coincidan con estos filtros.";
        row.appendChild(cell);
        body.appendChild(row);
      }else{
        for(const record of visible){
          const row=document.createElement("tr");
          addTextCell(document,row,record.municipality);
          addTextCell(document,row,"Sección "+record.electoralSection.name);
          addTextCell(document,row,"Convenio firmado");
          addTextCell(document,row,"No verificado");
          addTextCell(document,row,"No publicado");
          body.appendChild(row);
        }
      }
      count.textContent="Mostrando "+fmt.format(visible.length)+" de "+fmt.format(data.records.length)+" municipios nombrados en la comunicación oficial.";
      exportButton.disabled=visible.length===0;
      exportButton.onclick=()=>{
        const blob=new Blob(["\uFEFF",toCsv(visible,data)],{type:"text/csv;charset=utf-8"});
        const urlApi=document.defaultView?document.defaultView.URL:URL;
        const url=urlApi.createObjectURL(blob);
        const link=document.createElement("a");
        link.href=url;
        link.download="pba-leasing-municipios-2026.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();
        urlApi.revokeObjectURL(url);
        if(exportStatus)exportStatus.textContent="CSV preparado con municipio, sección, fuente y alcance de verificación.";
      };
    };
    search.addEventListener("input",update);
    section.addEventListener("change",update);
    update();
    sourceBox.replaceChildren();
    for(const source of data.sources){
      const link=document.createElement("a");
      link.href=source.url;
      link.target="_blank";
      link.rel="noopener noreferrer";
      link.textContent=source.name+" ↗";
      sourceBox.appendChild(link);
    }
    status.textContent="Fuentes oficiales verificadas al "+data.checkedAt+". Los importes por municipio y la entrega de bienes no están publicados en las fuentes consultadas.";
    container.setAttribute("aria-busy","false");
    container.dataset.loaded="true";
  }
  async function load(container,dataUrl,territoriesUrl){
    container.setAttribute("aria-busy","true");
    const [dataResponse,territoriesResponse]=await Promise.all([fetch(dataUrl,{cache:"no-store"}),fetch(territoriesUrl,{cache:"no-store"})]);
    if(!dataResponse.ok||!territoriesResponse.ok)throw new Error("No se pudieron recuperar los catálogos de leasing o de secciones electorales.");
    const [data,territories]=await Promise.all([dataResponse.json(),territoriesResponse.json()]);
    const summary=validateDataset(data,territories);
    render(container,data);
    return summary;
  }
  function showError(container,error){
    const status=container.querySelector("#pba-leasing-status");
    if(status)status.textContent="La ficha no pudo cargarse: "+(error&&error.message?error.message:"error de lectura");
    container.setAttribute("aria-busy","false");
    container.dataset.loaded="false";
  }
  return {normalize,validateDataset,filterRecords,safeCsvCell,toExportTable,toCsv,render,load,showError};
});