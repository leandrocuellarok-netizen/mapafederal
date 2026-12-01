# Bitácora — Invertí en Argentina: San Matías Pipeline

- Fecha y hora ART de cierre de la revisión: 2026-11-30 23:11:39 (UTC−3).
- Sección priorizada: `nodos-estrategicos/` — Invertí en Argentina.
- HEAD de entrada de `main`: `72d317d0374bd6e9818778a9a28e2cafddf9e2e5`.
- Commits recientes revisados: `72d317d` (bitácora de trazabilidad electoral IA Finder), `4bba51c` (panel de fuentes electorales) y `349cd15` (verificación RIGI Toyota Zárate).
- Inspección inicial: `nodos-estrategicos/index.html`, `data/investment-opportunities.json` (schemaVersion 2, 183 registros), `data/strategic-nodes.json` (128 nodos), `data/provincial-profiles.json` (24 perfiles), `data/rigi-regulatory-updates.json`, `assets/investment-export.js`, pruebas existentes y `.github/workflows/static.yml`. Se revisaron filtros, render de fichas, exportación CSV, estados, vigencias y validadores.
- Alternancia: la ejecución anterior había priorizado IA Finder Bs. As.; esta ejecución vuelve a Invertí en Argentina.

## Mejora principal

Se incorporó una ficha documental nueva para San Matías Pipeline S.A. (SMP SA), proyecto interprovincial de gasoducto dedicado entre Tratayén (Neuquén) y San Antonio Oeste / Golfo San Matías (Río Negro).

- La Resolución 873/2026 aprobó la adhesión al RIGI y el plan de inversión. El proyecto declara USD 1.300 millones de inversión total; el plan consigna USD 454 millones y USD 501 millones de activos computables previstos para los dos primeros años.
- El plan aprobado describe aproximadamente 480 km, 36 pulgadas, 27 millones de m³/día, una nueva compresora de 60.000 HP, repotenciación de la existente y operación estimada para el 01/05/2028. La fecha límite declarada para alcanzar la inversión mínima es 31/05/2027.
- El Gobierno de Río Negro informó el 05/10/2026 el traslado de caños y las primeras excavaciones. El 06/11/2026 informó soldaduras automáticas cerca de Chelforó, 170 trabajadores rionegrinos activos y 92 empresas provinciales contratadas.
- La actualización provincial del 06/11/2026 reporta una traza de 472 km (443,5 km en Río Negro y 28,5 km en Neuquén) y capacidad de 27,7 millones de m³/día. Se conservan estos valores separados de los del plan original, con fecha y fuente, sin forzar una equivalencia.
- La etapa queda como `under_construction` porque existe evidencia oficial de excavaciones y soldaduras. La disponibilidad comercial queda `unknown`: no se verificó una convocatoria abierta de proveedores.
- El compromiso de proveedores locales de al menos 20% es parte del plan aprobado; no se presenta como compras ejecutadas, contratos adjudicados ni garantía de contratación.
- La ficha distingue SMP SA / Resolución 873/2026 del proyecto Argentina LNG, cuyos VPU MIDCO ARLNG I SA y UPCO ARLNG I SA cuentan con resolución y alcance propios. No se suman automáticamente sus inversiones ni infraestructuras.

## Fuentes primarias verificadas

1. Boletín Oficial de la República Argentina — Ministerio de Economía, Resolución 873/2026, publicada el 26/06/2026: https://www.boletinoficial.gob.ar/detalleAviso/primera/343613/20260626
2. Gobierno de Río Negro — “San Matías Pipeline inicia el traslado de caños y las excavaciones”, 05/10/2026: https://rionegro.gov.ar/articulo/61941/san-matias-pipeline-inicia-el-traslado-de-canos-y-las-excavaciones
3. Gobierno de Río Negro — “Weretilneck recorrió con SESA el frente de soldadura del gasoducto San Matías Pipeline”, 06/11/2026: https://gobierno.rionegro.gov.ar/articulo/62718/weretilneck-recorrio-con-sesa-el-frente-de-soldadura-del-gasoducto-san-matias-pipeline
4. Secretaría de Ambiente y Recursos Naturales de Neuquén — audiencia pública del EIA del tramo provincial, 08/04/2026: https://ambiente.neuquen.gov.ar/anelo-fue-sede-de-una-audiencia-publica-por-un-proyecto-de-gasoducto/

## Catálogo, cobertura y validación

- `data/investment-opportunities.json`: 184 registros, 184 IDs únicos, schemaVersion 2; un registro nuevo y una sola URL de fuente primaria para esa ficha.
- El nuevo registro conserva `scope=national`, `jurisdiction=null` y etiqueta de filtro `Neuquén · Río Negro`, sin atribuir el corredor a una sola provincia.
- `opportunityStatus=unknown`; no se inventó una convocatoria comercial.
- `nodos-estrategicos/index.html`: contador estático actualizado de 183 a 184; el contador dinámico continúa leyendo la longitud del catálogo.
- Nodos estratégicos: 128, sin cambios. Perfiles provinciales: 24, sin cambios.
- La prueba nueva `tests/san-matias-pipeline-rigi.test.js` valida fuente, fechas, etapa, jurisdicción, cifras por fuente, diferenciación de Argentina LNG, filtros, exportación CSV y sintaxis inline.
- Se actualizaron las expectativas de conteo en `tests/agua-rica-rigi-approval.test.js`, `tests/midstream-gas-del-sur-rigi-approval.test.js` y `tests/serca-energy-reserve-program.test.js`.
- Se actualizó `.github/workflows/static.yml` para ejecutar la nueva regresión y exigir el contador 184.
- El hito de aprobación enlaza al resumen oficial de Argentina.gob.ar; la fuente primaria de la ficha sigue siendo el Boletín Oficial.

## Archivos modificados

- `data/investment-opportunities.json`
- `nodos-estrategicos/index.html`
- `tests/san-matias-pipeline-rigi.test.js`
- `tests/agua-rica-rigi-approval.test.js`
- `tests/midstream-gas-del-sur-rigi-approval.test.js`
- `tests/serca-energy-reserve-program.test.js`
- `.github/workflows/static.yml`
- `research/runs/2026-11-30-inverti-san-matias-pipeline-rigi-2311.md` (esta bitácora)

## Commits, workflow y GitHub Pages

- PR funcional [#104](https://github.com/leandrocuellarok-netizen/mapafederal/pull/104), integrado mediante squash.
- SHA funcional integrado en `main`: `c7373261a7b276e95b5e4a1e8e2275fcf4e63dbd`.
- Workflow exacto: `.github/workflows/static.yml`, nombre `Deploy static content to Pages`.
- Ejecución [46558964034](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46558964034): `validate=success` (job `142341170873`, 56 pasos completados) y `deploy=success` (job `142341468214`). La prueba `Test San Matías Pipeline RIGI approval and construction evidence` terminó correctamente.
- Artefacto Pages: `github-pages`, ID `15445235802`, 2.500.012 bytes. El paso `Deploy to GitHub Pages` finalizó con éxito.
- URL objetivo: https://leandrocuellarok-netizen.github.io/mapafederal/nodos-estrategicos/
- La lectura HTTP independiente del HTML servido no pudo completarse desde el navegador de verificación. Se confirma el éxito del job de despliegue de Pages, pero no se certifica independientemente el contenido servido por CDN.

## Brechas y límites pendientes

- No se encontró convocatoria pública abierta ni mecanismo vigente de alta de proveedores para SMP SA.
- Los 170 trabajadores y 92 empresas son cifras comunicadas por el Gobierno de Río Negro al 06/11/2026; no se extrapolan al día de esta verificación.
- No se verificaron cierre financiero, desembolsos completos, contratos individuales, adjudicaciones, compras ejecutadas, avance físico posterior al 06/11/2026 ni puesta en operación.
- Los 20% de proveedores locales corresponden al compromiso del plan aprobado, no a ejecución comprobada.
- Las diferencias entre 480 km / 27 millones de m³/día (Resolución 873/2026) y 472 km / 27,7 millones de m³/día (actualización provincial del 06/11/2026) se mantienen visibles y atribuidas.
- No se modificó `investment-finder/`, los catálogos de IA Finder ni la automatización pausada del mapa nacional.
