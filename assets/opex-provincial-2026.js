(function(root,factory){
  "use strict";
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root&&root.document){root.MapaFederalOpexProvincial2026=api;api.mount();}
})(typeof window!=="undefined"?window:null,function(){
  "use strict";
  const allowedRegions=new Set(["Pampeana","Patagonia","NOA","Cuyo","NEA"]);
  const isoDate=value=>{
    if(typeof value!=="string"||!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;
    const date=new Date(value+"T00:00:00Z");
    return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value;
  };
  const unique=(items,label)=>{
    const ids=items.map(item=>item.id);
    if(ids.some(id=>typeof id!=="string"||!id.trim())||new Set(ids).size!==ids.length)throw new Error(label+" duplicados o vacíos");
  };
  const httpsUrl=value=>{
    try{
      const url=new URL(value);
      return url.protocol==="https:"&&["indec.gob.ar","www.indec.gob.ar","biblioteca.indec.gob.ar"].includes(url.hostname);
    }catch{return false;}
  };
  function validate(data){
    if(!data||data.schemaVersion!==1||data.publisher!=="INDEC"||data.dataStatus!=="provisional")throw new Error("Contrato OPEX provincial inválido");
    if(!isoDate(data.published)||!isoDate(data.checkedAt)||!isoDate(data.periodStart)||!isoDate(data.periodEnd)||data.published>data.checkedAt||data.periodStart>data.periodEnd)throw new Error("Fechas OPEX inválidas");
    if(!httpsUrl(data.sourceUrl)||!httpsUrl(data.landingPageUrl))throw new Error("Fuentes OPEX no oficiales o sin HTTPS");
    if(!Array.isArray(data.regions)||data.regions.length!==5||!Array.isArray(data.jurisdictions)||data.jurisdictions.length!==24)throw new Error("La cobertura debe incluir cinco regiones y 24 jurisdicciones");
    unique(data.regions,"IDs regionales");unique(data.jurisdictions,"IDs jurisdiccionales");
    const regionNames=new Set(data.regions.map(region=>region.name));
    if(data.regions.some(region=>!allowedRegions.has(region.name)))throw new Error("Región OPEX desconocida");
    const provinceNames=data.jurisdictions.map(item=>item.province);
    if(provinceNames.some(name=>typeof name!=="string"||!name.trim())||new Set(provinceNames).size!==provinceNames.length)throw new Error("Jurisdicciones duplicadas o sin nombre");
    const counts=new Map();
    let total=0;
    for(const item of data.jurisdictions){
      if(!regionNames.has(item.region)||!allowedRegions.has(item.region))throw new Error("Jurisdicción sin región válida: "+item.province);
      if(!Number.isSafeInteger(item.exportsUsdMillions)||item.exportsUsdMillions<0)throw new Error("Exportaciones inválidas: "+item.province);
      for(const field of ["yearOnYearPct","nationalSharePct","regionalSharePct"]){
        if(typeof item[field]!=="number"||!Number.isFinite(item[field]))throw new Error("Indicador inválido: "+item.province+" · "+field);
      }
      if(item.nationalSharePct<0||item.nationalSharePct>100||item.regionalSharePct<0||item.regionalSharePct>100||!Number.isInteger(item.sourcePage)||item.sourcePage<1)throw new Error("Participación o página fuente inválida: "+item.province);
      counts.set(item.region,(counts.get(item.region)||0)+1);
      total+=item.exportsUsdMillions;
    }
    for(const region of data.regions){
      if(counts.get(region.name)!==region.jurisdictionCount)throw new Error("Cobertura regional incoherente: "+region.name);
    }
    const reconciliation=data.reconciliation;
    if(!reconciliation||total!==reconciliation.sumOf24JurisdictionsUsdMillions||total+reconciliation.foreignAndContinentalShelfUsdMillions+reconciliation.indeterminateUsdMillions!==reconciliation.countryTotalUsdMillions)throw new Error("La conciliación OPEX no coincide con el cuadro oficial");
    if(!data.verification||data.verification.status!=="verified"||data.verification.checkedAt!==data.checkedAt)throw new Error("Falta verificación documental coherente");
    return data;
  }
  function deriveSummary(data){
    validate(data);
    const byExports=[...data.jurisdictions].sort((a,b)=>b.exportsUsdMillions-a.exportsUsdMillions);
    const byGrowth=[...data.jurisdictions].sort((a,b)=>b.yearOnYearPct-a.yearOnYearPct);
    return {
      countryTotalUsdMillions:data.reconciliation.countryTotalUsdMillions,
      provincialTotalUsdMillions:data.reconciliation.sumOf24JurisdictionsUsdMillions,
      leadingExporter:byExports[0],
      fastestGrowth:byGrowth[0],
      lowestGrowth:byGrowth[byGrowth.length-1],
      jurisdictionCount:data.jurisdictions.length
    };
  }
  function csvCell(value){
    const text=String(value??"");
    const safe=typeof value==="string"&&/^[\\u0000-\\u0020]*[=+\\-@]/.test(text)?"'"+text:text;
    return '"'+safe.replace(/"/g,'""')+'"';
  }
  function toCsv(data,rows){
    validate(data);
    const selected=Array.isArray(rows)?rows:data.jurisdictions;
    const headers=["Jurisdicción","Denominación oficial","Región","Exportaciones (millones de USD FOB)","Variación interanual (%)","Participación nacional (%)","Participación regional (%)","Período","Estado del dato","Organismo","Publicación","Verificación","Fuente","Cuadro"];
    const records=selected.map(item=>[
      item.province,item.officialLabel,item.region,item.exportsUsdMillions,item.yearOnYearPct,
      item.nationalSharePct,item.regionalSharePct,data.period,data.dataStatus,data.publisher,
      data.published,data.checkedAt,data.sourceUrl,data.sourceTable
    ]);
    return [headers,...records].map(row=>row.map(csvCell).join(",")).join("\r\n")+"\r\n";
  }
  function element(tag,className,text){
    const node=document.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function formatInteger(value){return new Intl.NumberFormat("es-AR",{maximumFractionDigits:0}).format(value);}
  function formatDecimal(value){return new Intl.NumberFormat("es-AR",{minimumFractionDigits:1,maximumFractionDigits:1}).format(value);}
  function signed(value){return (value>0?"+":value<0?"−":"")+formatDecimal(Math.abs(value))+"%";}
  function render(root,data){
    validate(data);
    const summary=deriveSummary(data);
    root.replaceChildren();
    const metrics=element("div","provincial-opex-kpis");
    [
      ["Exportaciones de las 24 jurisdicciones","US$ "+formatInteger(summary.provincialTotalUsdMillions)+" M","Suma de jurisdicciones con origen provincial asignado"],
      ["Total país","US$ "+formatInteger(summary.countryTotalUsdMillions)+" M","Incluye extranjero/plataforma continental e indeterminado"],
      ["Mayor volumen",summary.leadingExporter.province,"US$ "+formatInteger(summary.leadingExporter.exportsUsdMillions)+" M · "+formatDecimal(summary.leadingExporter.nationalSharePct)+"% nacional"],
      ["Mayor crecimiento",summary.fastestGrowth.province,"+"+formatDecimal(summary.fastestGrowth.yearOnYearPct)+"% interanual"]
    ].forEach(([label,value,note])=>{
      const card=element("article","provincial-opex-kpi");
      card.append(element("span","",label),element("strong","",value),element("small","",note));
      metrics.append(card);
    });
    root.append(metrics);
    const toolbar=element("div","provincial-opex-tools");
    const search=element("input","");
    search.type="search";search.placeholder="Buscar provincia o región";search.setAttribute("aria-label","Buscar jurisdicción OPEX");
    const region=element("select","");
    region.setAttribute("aria-label","Filtrar por región");
    [["Todas","Todas las regiones"],...data.regions.map(item=>[item.name,item.name])].forEach(([value,label])=>{
      const option=element("option","",label);option.value=value;region.append(option);
    });
    const sort=element("select","");
    sort.setAttribute("aria-label","Ordenar jurisdicciones");
    [["exports","Mayor volumen"],["growth","Mayor crecimiento"],["province","Orden alfabético"]].forEach(([value,label])=>{
      const option=element("option","",label);option.value=value;sort.append(option);
    });
    const count=element("span","provincial-opex-count","24 de 24 jurisdicciones");
    const exportButton=element("button","export-btn","Exportar CSV");
    exportButton.type="button";
    const status=element("span","micro","");
    status.setAttribute("role","status");status.setAttribute("aria-live","polite");
    toolbar.append(search,region,sort,count,exportButton,status);
    root.append(toolbar);
    const wrap=element("div","provincial-opex-table-wrap");
    const table=element("table","provincial-opex-table");
    table.setAttribute("aria-label","Exportaciones por jurisdicción, primer semestre de 2026");
    const thead=element("thead","");
    const headRow=element("tr","");
    ["Jurisdicción","Región","Exportaciones · US$ M","Var. interanual","% nacional","% regional"].forEach(label=>headRow.append(element("th","",label)));
    thead.append(headRow);
    const tbody=element("tbody","");
    table.append(thead,tbody);wrap.append(table);root.append(wrap);
    const note=element("p","provincial-opex-provenance","Dato provisorio · INDEC, OPEX primer semestre de 2026 · publicado el 02/09/2026 · verificación documental: "+data.checkedAt+". Los importes son exportaciones de bienes atribuidas al origen provincial; no son PBG, inversión ni ventas de empresas radicadas sin origen productivo acreditado.");
    root.append(note);
    let visible=[];
    function filteredRows(){
      const q=search.value.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLocaleLowerCase("es").trim();
      return data.jurisdictions.filter(item=>(region.value==="Todas"||item.region===region.value)&&(!q||[item.province,item.officialLabel,item.region].join(" ").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLocaleLowerCase("es").includes(q)));
    }
    function draw(){
      visible=filteredRows();
      visible.sort((a,b)=>sort.value==="growth"?b.yearOnYearPct-a.yearOnYearPct:sort.value==="province"?a.province.localeCompare(b.province,"es"):b.exportsUsdMillions-a.exportsUsdMillions);
      tbody.replaceChildren();
      visible.forEach(item=>{
        const row=element("tr","");
        row.append(
          element("th","provincial-opex-province",item.province),
          element("td","",item.region),
          element("td","numeric","US$ "+formatInteger(item.exportsUsdMillions)),
          element("td",item.yearOnYearPct>=0?"positive":"negative",signed(item.yearOnYearPct)),
          element("td","numeric",formatDecimal(item.nationalSharePct)+"%"),
          element("td","numeric",formatDecimal(item.regionalSharePct)+"%")
        );
        tbody.append(row);
      });
      if(!visible.length){
        const row=element("tr","");const cell=element("td","","No hay jurisdicciones que coincidan con la búsqueda.");cell.colSpan=6;row.append(cell);tbody.append(row);
      }
      count.textContent=visible.length+" de 24 jurisdicciones";
      exportButton.disabled=!visible.length;
    }
    search.addEventListener("input",draw);
    region.addEventListener("change",draw);
    sort.addEventListener("change",draw);
    exportButton.addEventListener("click",()=>{
      const blob=new Blob([toCsv(data,visible)],{type:"text/csv;charset=utf-8"});
      const url=URL.createObjectURL(blob);
      const link=element("a","");
      link.href=url;link.download="mapa-federal-opex-provincial-2026-semestre-1.csv";
      document.body.append(link);link.click();link.remove();URL.revokeObjectURL(url);
      status.textContent="CSV preparado · "+visible.length+" jurisdicciones · fuentes y período incluidos.";
    });
    draw();
    root.setAttribute("aria-busy","false");
    root.dataset.period=data.period;
    return {visibleCount:visible.length,summary};
  }
  function mount(){
    const root=document.getElementById("provincial-opex-content");
    if(!root||typeof fetch!=="function")return;
    fetch("../data/opex-provincial-2026-h1.json",{cache:"no-store"})
      .then(response=>{if(!response.ok)throw new Error("HTTP "+response.status);return response.json();})
      .then(data=>render(root,data))
      .catch(error=>{
        root.setAttribute("aria-busy","false");
        root.replaceChildren(element("div","empty","El corte provincial del OPEX no está disponible. Consultá el informe original del INDEC."));
        if(typeof console!=="undefined")console.warn("OPEX provincial 2026:",error);
      });
  }
  return {validate,deriveSummary,csvCell,toCsv,render,mount};
});
