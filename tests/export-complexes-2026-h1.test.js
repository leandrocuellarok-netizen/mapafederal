const assert = require("node:assert/strict");
const fs = require("node:fs");
const data = require("../data/export-complexes-2026-h1.json");
const api = require("../assets/export-complexes.js");

const validation = api.validateCatalog(data);
assert.deepEqual(validation,{complexCount:37,supplementaryCount:3,topTenCount:10});
assert.equal(new Set(data.complexes.map(item=>item.id)).size,37);
assert.equal(new Set(data.complexes.map(item=>item.name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase())).size,37);
assert.equal(data.complexes[0].id,"soja");
assert.equal(data.complexes[0].exportUsdMillions,9082);
assert.equal(data.complexes.find(item=>item.id==="litio").hhi,0.69);
assert.equal(data.complexes.find(item=>item.id==="litio").destinationCount,19);
assert.equal(data.complexes.find(item=>item.id==="litio").sharePctPublished,2.3);
assert.equal(data.complexes.find(item=>item.id==="aluminio").sharePctPublished,null);

const lithium = api.filterComplexes(data.complexes,{query:"litio"});
assert.equal(lithium.length,1);
assert.equal(lithium[0].id,"litio");
assert.equal(api.filterComplexes(data.complexes,{group:"Hortícola"}).length,4);
assert.equal(api.filterComplexes(data.complexes,{sort:"growth"})[0].id,"porotos");
assert.equal(api.filterComplexes(data.complexes,{sort:"decline"})[0].id,"avicola");

const table = api.toExportTable(data,data.complexes);
assert.equal(table.rows.length,37);
const column = name => table.headers.indexOf(name);
const lithiumRow = table.rows.find(row=>row[column("Complejo")]==="Litio");
assert.equal(lithiumRow[column("IHH de destinos")],0.69);
assert.equal(lithiumRow[column("Cantidad de destinos")],19);
assert.equal(lithiumRow[column("Procedencia de participación")],"Publicada por INDEC");
const aluminumRow = table.rows.find(row=>row[column("Complejo")]==="Aluminio");
assert.equal(aluminumRow[column("Procedencia de participación")],"Calculada sobre montos redondeados");
assert.ok(Math.abs(aluminumRow[column("Participación del total %")]-829/49511*100)<0.001);

assert.throws(()=>api.validateCatalog({...data,sourceUrl:"http://example.org/report.pdf"}),/HTTPS/);
assert.throws(()=>api.validateCatalog({...data,complexes:[...data.complexes,data.complexes[0]]}),/37 complejos|ID de complejo/);
assert.throws(()=>api.validateCatalog({...data,verification:{...data.verification,checkedAt:"2026-08-01"}}),/Fechas de verificación/);
assert.throws(()=>api.validateCatalog({...data,complexes:data.complexes.map((item,index)=>index===0?{...item,exportUsdMillions:Infinity}:item)}),/Valor o variación/);

const csv = api.toCsv({headers:["Campo"],rows:[["=1+1"],[" +SUM(A1:A2)"],["-2"]]});
assert.ok(csv.includes("'=1+1"));
assert.ok(csv.includes("' +SUM(A1:A2)"));
assert.ok(csv.includes("'-2"));

const html = fs.readFileSync("nodos-estrategicos/index.html","utf8");
for(const id of ["export-complexes","export-complexes-search","export-complexes-group","export-complexes-sort","export-complexes-body","export-complexes-csv","export-complexes-note","export-complexes-index"])assert.ok(html.includes('id="'+id+'"'),"Falta control de complejos: "+id);
assert.ok(html.includes('../assets/export-complexes.js'));
assert.ok(html.includes('../data/export-complexes-2026-h1.json'));
assert.ok(html.includes("loadExportComplexes();"));
assert.ok(html.includes("no permite atribuir automáticamente cada complejo a una provincia"));

const workflow = fs.readFileSync(".github/workflows/static.yml","utf8");
assert.ok(workflow.includes("node tests/export-complexes-2026-h1.test.js"));
console.log("INDEC export complexes: 37 IDs, 3 categorías agregadas, ranking, HHI, filtros, fechas, fuentes, CSV seguro y UI trazable validados.");
