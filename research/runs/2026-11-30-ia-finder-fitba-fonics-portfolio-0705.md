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

- PR [#68 integrado por squash](https://github.com/leandrocuellarok-netizen/mapafederal/pull/68).
- Commit funcional integrado: `7d4c07bc4481e53ce8d671abb71e8a2a419032fd`.
- Commit de corrección previo al merge: `04782a8b5f61a579af89169e23e3b625648f7190` (validador de fechas ISO estricto y advertencia territorial explícita).
- Workflow [#46398513367](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46398513367): completado con `success`.
- Job `validate`: success; el test específico FITBA/FONICS fue exitoso.
- Job `deploy`: success; `Setup Pages`, `Upload artifact` y `Deploy to GitHub Pages` completados.
- GitHub Actions confirmó la publicación del artefacto en Pages.
- Verificación HTTP independiente de la URL pública: intentada, pero la página no fue accesible desde el verificador web; no se certifica el renderizado servido por CDN.
- HEAD de `main` al cierre funcional: `7d4c07bc4481e53ce8d671abb71e8a2a419032fd`.

## Fuentes primarias

- Anuncio conjunto FITBA + FONICS, 16/11/2026: https://www.gba.gob.ar/comunicacion_publica/gacetillas/kicillof_anunci%C3%B3_una_inversi%C3%B3n_de_3800_millones_para_financiar
- Quinta convocatoria FITBA, 06/08/2026: https://gba.gob.ar/produccion/noticias/fitba_mantuvo_su_nivel_de_convocatoria_y_financiar%C3%A1_proyectos_por_3500_millones
- Adjudicación FONICS, 21/10/2026: https://gba.gob.ar/produccion/noticias/la_provincia_adjudic%C3%B3_32_proyectos_en_la_primera_convocatoria_del_fonics

La sección `nodos-estrategicos/` no se modifica en esta ejecución. La próxima prioridad de rotación es Invertí en Argentina. La automatización anterior del mapa nacional permanece pausada e intacta.
