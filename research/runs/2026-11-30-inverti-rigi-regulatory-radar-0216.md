# Bitácora — Invertí en Argentina: radar normativo RIGI

- Fecha y hora ART: 2026-11-30 02:18
- Foco principal: `nodos-estrategicos/`
- HEAD previo de `main`: `a4a13506c5e9c5439fa69dc7ec5c213a5ceb3a58`
- PR: [#60](https://github.com/leandrocuellarok-netizen/mapafederal/pull/60), integrado mediante squash.
- Commit de integración: `f1458d8e89201877d610ca04643aa469458ddc66`
- HEAD de `main` observado al cierre de la revisión: `b14de0700fbd2f46530c85aa9577a3bceb7b02c7` (commit de esta bitácora)

## Mejora incorporada

Nuevo panel responsive y bilingüe «Marco normativo · RIGI» con tres normas nacionales, separadas de los proyectos de inversión y de las convocatorias:

1. Decreto 748/2026 — publicado y vigente desde el 18/08/2026. Precisa el alcance de las inversiones ferroviarias comprendidas en el sector de infraestructura; excluye el mantenimiento ordinario de esta precisión y exige acreditar aumentos verificables de capacidad de transporte para ciertas ampliaciones sobre infraestructura existente.
2. Decreto 1366/2026 — publicado y vigente desde el 16/11/2026. Define la condición de proveedor local para personas jurídicas según constitución y domicilio en Argentina, con criterios MERCOSUR para el origen nacional de bienes; también introduce precisiones sobre PEELP, reorganizaciones de VPU y trazabilidad.
3. Comunicación BCRA A 8512/2026 — emitida el 26/11, vigente desde el 27/11 y publicada en el Boletín Oficial el 30/11/2026. Actualiza el tratamiento de ciertos aportes y endeudamientos liquidados por sujetos vinculados al VPU, con transferencia a una cuenta local dentro de cinco días hábiles, afectación contable y trazabilidad; contiene reglas transitorias con fechas de corte distintas.

Cada ficha diferencia emisión, publicación, vigencia y verificación, enlaza el texto oficial y explicita los límites de la lectura empresarial.

## Fuentes primarias

- Decreto 748/2026, texto oficial: https://www.argentina.gob.ar/normativa/nacional/norma-428894/texto
- Decreto 748/2026, publicación en Boletín Oficial: https://www.boletinoficial.gob.ar/detalleAviso/primera/345955/20260818
- Decreto 1366/2026, Boletín Oficial: https://www.boletinoficial.gob.ar/detalleAviso/primera/350325/20261116
- Comunicación BCRA A 8512/2026, PDF oficial: https://www.bcra.gob.ar/archivos/Pdfs/comytexord/A8512.pdf
- Comunicación BCRA A 8512/2026, publicación en Boletín Oficial: https://www.boletinoficial.gob.ar/detalleAviso/primera/351048/20261130
- Portal institucional RIGI: https://www.argentina.gob.ar/economia/rigi

## Archivos modificados

- `data/rigi-regulatory-updates.json`: nuevo catálogo versionado con tres registros.
- `nodos-estrategicos/index.html`: panel, estilos responsive, carga y validación del catálogo, enlaces seguros.
- `assets/i18n.js`: traducciones al inglés de etiquetas y contenido del panel.
- `tests/rigi-regulatory-updates.test.js`: pruebas de IDs, URLs, fechas, estados, fuentes, traducciones y sintaxis de scripts.
- `.github/workflows/static.yml`: nuevo paso de prueba del radar normativo.

## Pruebas y publicación

- JSON parseado; tres IDs y tres URLs principales únicos.
- Fechas ISO, estados `in_force`, alcance nacional, fuentes HTTPS y verificación fechada comprobados.
- JavaScript inline, loader, traducciones y prueba dedicada compilados sin errores en la revisión previa a la integración.
- Workflow `.github/workflows/static.yml`: paso de prueba incorporado. A las 02:18 ART, `fetch_commit_workflow_runs` y el estado combinado no devolvieron ejecuciones ni checks para el commit de integración ni para el commit de bitácora; CI no confirmado.
- GitHub Pages: la consulta HTTP independiente de la URL pública no pudo completarse y no hay job de Pages asociado disponible para inspección. No se declara despliegue verificado.

## Límites y brechas

- El panel es un registro normativo, no una lista de proyectos, licitaciones, proveedores habilitados ni beneficios concedidos.
- La condición de proveedor local no equivale a homologación ni contratación. La Comunicación A 8512 no garantiza acceso al mercado de cambios.
- El portal público RIGI mostró valores agregados en cero en la vista consultada; no se sustituyeron los indicadores de septiembre de 2026 de la página por cifras no verificadas.
- No se modificaron los 181 registros del catálogo de oportunidades, los 128 nodos ni los 24 perfiles provinciales.
- IA Finder Bs. As. y la automatización nacional pausada permanecen intactos.

## Próxima prioridad

Alternar nuevamente a `investment-finder/` para la próxima ejecución horaria, sin alterar las dos secciones ajenas al alcance.
