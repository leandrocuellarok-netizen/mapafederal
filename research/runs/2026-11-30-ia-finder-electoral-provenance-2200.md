# Bitácora — IA Finder Bs. As.: trazabilidad de secciones electorales

- Fecha y hora ART de verificación: 2026-11-30 22:00.
- Sección priorizada: `investment-finder/` — IA Finder Bs. As.
- HEAD de entrada de `main`: `349cd151b930ca00f29626443f937d7478c15aad`.
- Commits recientes revisados: `349cd15` (bitácora Toyota Zárate), `495635d` (corrección de prueba RIGI) y `5e3dd25` (verificación Toyota RIGI).
- Inspección: `investment-finder/index.html`, `data/pba-territories.json`, `data/pba-investment-opportunities.json`, `tests/pba-municipal-coverage.test.js` y `.github/workflows/static.yml`. El catálogo bonaerense conserva 133 oportunidades y 135 municipios organizados en ocho secciones.
- Estado previo de Pages: workflow `Deploy static content to Pages`, run `46543058487`, jobs `validate=success` y `deploy=success`. La lectura web independiente de la URL de IA Finder no estuvo disponible.

## Mejora principal

Se reforzó la trazabilidad visible de la clasificación electoral en el directorio territorial de IA Finder, sin alterar las asignaciones de municipios, autoridades ni signos políticos.

- Se verificó la ficha de Datos Abiertos PBA para el dataset oficial de secciones electorales: IDEBA / IGN; recurso CSV actualizado en noviembre de 2026 y con último cambio publicado el 04/11/2026.
- Se reconsultó el portal institucional de la Junta Electoral bonaerense, que publica el mapa provincial y accesos a las ocho secciones electorales.
- La interfaz ahora muestra fuentes, responsable, actualización del recurso y fecha de consulta, junto con el alcance y las limitaciones de verificación.
- Se añadió una prueba de regresión para Moreno: Primera Sección, no Tercera. El registro conserva intendente y signo político en `null`, porque esta mejora no verificó esos datos.
- No se cambió el conteo de oportunidades: 133; tampoco se agregaron ni eliminaron municipios o registros.

## Fuentes primarias

- Datos Abiertos PBA — Secciones electorales: https://catalogo.datos.gba.gob.ar/dataset/secciones-electorales
- Junta Electoral de la Provincia de Buenos Aires — Mapa provincial, distritos y secciones: https://www.juntaelectoral.gba.gov.ar/mapa-provincia-bsas.php
- Boletín Oficial PBA — referencia documental ya existente en el catálogo: https://boletinoficial.gba.gob.ar/secciones/13411/ver

## Límite de verificación y brechas

La ficha del CSV oficial informa su actualización de noviembre de 2026, pero la vista previa y la descarga no estuvieron disponibles durante esta ejecución. Por esa razón no se declara una reconciliación fila por fila de las 135 asignaciones ni se reescribió la lista nominal. La prueba de Moreno protege la clasificación ya presente, pero no reemplaza el cotejo integral con el archivo CSV. Los campos de intendencia y signo político continúan pendientes cuando no hay fuente municipal vigente y verificable.

## Archivos de la mejora

- `data/pba-territories.json`: metadatos de fuente y fecha de verificación.
- `investment-finder/index.html`: panel responsive de fuentes y trazabilidad electoral.
- `tests/pba-municipal-coverage.test.js`: regresión Moreno / Primera-Sección y seguridad de enlaces.
- `research/runs/2026-11-30-ia-finder-electoral-provenance-2200.md`: esta bitácora.
- `.github/workflows/static.yml`: sin cambios; el workflow ya ejecuta `tests/pba-municipal-coverage.test.js`.

## Commits, workflow y Pages

- Rama de trabajo: `automation/ia-finder-electoral-provenance-20261130-2200`; nueve commits secuenciales; SHA de cabeza antes de integrar: `8d616ed7eed8062973df3ed2fb1cf0682dff6e11`.
- Pull request [#103](https://github.com/leandrocuellarok-netizen/mapafederal/pull/103): integrada mediante squash.
- SHA funcional de integración en `main`: `4bba51c54fcd7528f85de664588094e03461fc76`.
- Workflow exacto: `.github/workflows/static.yml` (blob `9695b76f96d83b374e4809f2db7399b1fce8118e`), nombre `Deploy static content to Pages`.
- Ejecución [46550331700](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46550331700): `validate=success` (job `142311707106`) y `deploy=success` (job `142311909600`). El paso `Test IA Finder municipal opportunity coverage`, la sintaxis JavaScript inline y el resto de las pruebas del workflow finalizaron correctamente.
- Artefacto Pages: `github-pages`, ID `15440737371`, 2.496.896 bytes. El paso `Deploy to GitHub Pages` informó `Reported success!`; ID de deployment `4bba51c54fcd7528f85de664588094e03461fc76`.
- URL objetivo: https://leandrocuellarok-netizen.github.io/mapafederal/investment-finder/
- Verificación HTTP independiente del HTML servido: no completada; el lector web y la descarga externa no pudieron recuperar la página. Se confirma el éxito del job de despliegue de GitHub Pages, pero no se certifica independientemente el contenido ya servido por CDN.

## Alcance preservado

No se modificó `nodos-estrategicos/`, el catálogo federal, módulos ajenos ni la automatización pausada del mapa nacional.