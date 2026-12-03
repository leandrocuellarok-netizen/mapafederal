const assert = require("node:assert/strict");
const fs = require("node:fs");

const catalog = JSON.parse(fs.readFileSync("data/events.json", "utf8"));
const event = catalog.events.find(item => item.id === "colonia-verano-escobar-2027");

assert.ok(event, "Falta la Colonia de Verano 2027 de Escobar");
assert.match(catalog.updatedAt, /^\d{4}-\d{2}-\d{2}$/, "La fecha de actualización del catálogo debe usar YYYY-MM-DD");
assert.ok(!Number.isNaN(Date.parse(catalog.updatedAt + "T00:00:00Z")), "La fecha de actualización debe ser válida");
const latestVerification = catalog.events
  .map(item => item.verification?.checkedAt)
  .filter(Boolean)
  .sort()
  .at(-1);
assert.ok(!latestVerification || catalog.updatedAt >= latestVerification, "El catálogo no puede figurar actualizado antes de su verificación más reciente");
assert.equal(catalog.events.length, 7);
assert.equal(new Set(catalog.events.map(item => item.id)).size, 7);
assert.equal(event.name, "Colonia de Verano 2027 — Partido de Escobar");
assert.equal(event.startDate, "2027-01-04");
assert.equal(event.endDate, "2027-01-28");
assert.equal(event.time, null, "No se debe inventar un horario único para modalidades con turnos diferentes");
assert.equal(event.timeZone, "America/Argentina/Buenos_Aires");
assert.equal(event.scope, "local");
assert.equal(event.jurisdiction, "Buenos Aires");
assert.equal(event.organizer, "Municipalidad de Escobar");
assert.equal(event.sourceName, "Municipalidad de Escobar");
assert.equal(event.sourcePublishedAt, "2026-11-16");
assert.equal(event.status, "confirmed");
assert.equal(event.verification.status, "verified");
assert.equal(event.verification.checkedAt, "2026-11-25");
assert.equal(event.sourceUrl, "https://www.escobar.gob.ar/noticias/escobar-abre-la-inscripcion-para-la-colonia-de-verano-2027-y-anuncia-l/");
assert.equal(new URL(event.sourceUrl).protocol, "https:");
assert.match(event.period, /24\/11\/2026–04\/12\/2026/);
assert.match(event.period, /04\/01\/2027–28\/01\/2027/);
assert.match(event.venue, /Loma Verde/);
assert.match(event.venue, /Matheu/);
assert.match(event.venue, /Polideportivo Luis Monti/);
assert.match(event.venue, /Av\. Tapia de Cruz 1280/);
assert.match(event.venue, /Belén de Escobar/);
assert.match(event.description, /propuesta gratuita/i);
assert.match(event.description, /bono contribución de ARS 5\.000 es voluntario/i);
assert.match(event.description, /verificación biométrica/i);
assert.match(event.description, /08:00 a 12:00/);
assert.match(event.description, /13:00 a 17:00/);
assert.match(event.territorialRelevance, /no ofrece una nómina completa/i);
assert.match(event.verification.scope, /variante antigua de URL.*HTTP 403/);
assert.match(event.verification.scope, /verificó directamente el enlace canónico/i);
assert.match(event.verification.scope, /No se verificó el estado actual del formulario/i);
assert.match(event.verification.scope, /directorio oficial de Escobar 360/i);
assert.ok(Array.isArray(event.relatedSources) && event.relatedSources.length === 2);
assert.ok(event.relatedSources.some(source => source.url === "https://escobar360.escobar.gob.ar/servicio.aspx?ser_id=2125"));
assert.equal(new URL(event.relatedSources[0].url).protocol, "https:");
assert.equal(event.coords, undefined, "No se agregan coordenadas sin evidencia cartográfica");
assert.equal(event.lat, undefined);
assert.equal(event.long, undefined);

const pools = catalog.events.find(item => item.id === "piletas-municipales-escobar-temporada-2027");
assert.ok(pools, "Falta el registro separado de la temporada de piletas municipales 2027");
assert.equal(pools.name, "Temporada de piletas municipales 2027 — Partido de Escobar");
assert.equal(pools.startDate, "2027-01-04");
assert.equal(pools.endDate, "2027-02-28");
assert.equal(pools.time, null, "No se debe forzar un horario único para dos calendarios mensuales");
assert.equal(pools.timeZone, "America/Argentina/Buenos_Aires");
assert.equal(pools.scope, "local");
assert.equal(pools.jurisdiction, "Buenos Aires");
assert.equal(pools.organizer, "Municipalidad de Escobar");
assert.equal(pools.sourceName, "Municipalidad de Escobar");
assert.equal(pools.sourcePublishedAt, "2026-11-16");
assert.equal(pools.sourceUrl, "https://www.escobar.gob.ar/noticias/escobar-abre-la-inscripcion-para-la-colonia-de-verano-2027-y-anuncia-l/");
assert.equal(pools.status, "confirmed");
assert.equal(pools.verification.status, "verified");
assert.equal(pools.verification.checkedAt, "2026-11-25");
assert.match(pools.period, /04\/01\/2027 al 28\/01\/2027/);
assert.match(pools.period, /01\/02\/2027 al 28\/02\/2027/);
assert.match(pools.period, /29–31\/01\/2027/);
assert.match(pools.description, /cupos limitados/i);
assert.match(pools.description, /ser socio de un polideportivo municipal/i);
assert.match(pools.description, /verificación biométrica/i);
assert.match(pools.description, /lunes a viernes de 17:30 a 20:00/);
assert.match(pools.description, /lunes a sábados de 12:00 a 20:00/);
assert.match(pools.description, /días que serán informados próximamente/i);
assert.match(pools.territorialRelevance, /no individualiza las piletas/i);
assert.match(pools.verification.scope, /No se verificó apertura efectiva/i);
assert.equal(pools.coords, undefined, "No se agregan coordenadas sin evidencia cartográfica");
assert.equal(pools.lat, undefined);
assert.equal(pools.long, undefined);

const readme = fs.readFileSync("README.md", "utf8");
const roadmap = fs.readFileSync("docs/intelligence-modules-roadmap.md", "utf8");
assert.match(readme, /siete registros documentales validados/);
assert.match(readme, /Colonia de Verano 2027/);
assert.match(roadmap, /siete registros documentales verificados/);
assert.doesNotMatch(roadmap, /el catálogo permanece vacío/);

console.log("Escobar Event Intelligence: Colonia de Verano 2027 y temporada de piletas, fechas, horarios, requisitos de acceso, trazabilidad, ausencia de cupos confirmados y falta de georreferencias comprobados.");
