# Bitácora — IA Finder: cartera de innovación FITBA + FONICS 2026

- Fecha y hora ART: 2026-11-30 07:05
- Foco principal: `investment-finder/` — IA Finder Bs. As.
- HEAD previo de `main`: `536de77c6406c1076a8d7d2b766dbf201aa3803b`
- Rama: `automation/ia-finder-fitba-fonics-2026-0705`
- Mejora principal: catálogo agregado y panel trazable de los fondos FITBA y FONICS.
- Fuentes oficiales revisadas: 3 publicaciones del Gobierno de la Provincia de Buenos Aires, fechadas 06/08/2026, 21/10/2026 y 16/11/2026.

## Cobertura incorporada

- Cartera conjunta anunciada: 108 proyectos y ARS 3.800.000.000.
- FITBA, quinta convocatoria: 76 proyectos en la cartera cuyo financiamiento fue anunciado; la convocatoria recibió 350 proyectos. El presupuesto de ARS 3.500 millones corresponde al anuncio de la convocatoria del 06/08/2026, cuando aún estaba en evaluación; no se presenta como gasto ejecutado ni como desglose final.
- FONICS, primera convocatoria: 32 proyectos adjudicados, ARS 300 millones en ANR, 180 presentaciones, hasta ARS 10 millones por proyecto y ejecución máxima de seis meses.
- FONICS: la publicación informa 20 universidades y centros de investigación, 14 municipios, 9 organismos provinciales y 7 PyMEs/cooperativas industriales beneficiarias.
- El anuncio conjunto menciona 30 universidades, más de 1.000 investigadores y más de 50 PyMEs, además de municipios y organismos provinciales.
- Ratios calculados y etiquetados como tales: FITBA 76/350 = 21,7%; FONICS 32/180 = 17,8%. No son tasas oficiales publicadas.

## Alcance y brechas

- No se publicó en las notas consultadas la nómina de los 14 municipios, la lista completa de proyectos ni los montos individuales.
- No se atribuyen proyectos a municipios por presencia de autoridades en el acto ni por la ubicación de universidades o empresas.
- El anuncio agregado de ARS 3.800 millones no acredita desembolsos ni ejecución financiera.
- Se preservan los conteos del catálogo de oportunidades bonaerenses; el panel no suma proyectos agregados como oportunidades individuales.

## Archivos del cambio

- `data/pba-innovation-funds-2026.json`
- `assets/pba-innovation-funds.js`
- `investment-finder/index.html`
- `tests/pba-innovation-funds-2026.test.js`
- `.github/workflows/static.yml`

## Validaciones previstas

- Integridad del JSON, fechas, estados, IDs y URLs HTTPS únicas.
- Conciliación de 76 + 32 = 108 proyectos.
- Verificación de montos, condiciones y beneficiarios FONICS.
- Ratios derivados con redondeo explícito.
- Existencia de controles, loader y fuentes en HTML.
- Sintaxis de scripts inline y ejecución del test específico.

## Integración y publicación

- Commit funcional: pendiente de creación.
- PR: pendiente.
- Workflow de validación: pendiente.
- Job de Pages y artefacto: pendiente.
- Verificación HTTP independiente de la página publicada: pendiente.

La sección `nodos-estrategicos/` no se modifica en esta ejecución. La automatización anterior del mapa nacional permanece pausada e intacta.
