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

- Rama de trabajo: `automation/ia-finder-electoral-provenance-20261130-2200`.
- Commits de rama:
  - `data/pba-territories.json`: `288e016670f294622f9088856110f0a6d6516f52`
  - `investment-finder/index.html`: `c8da09537d64fd245466f54fcc985c7c64a99570`
  - `tests/pba-municipal-coverage.test.js`: `8c6c42820e8b60303c485ffdbda442e09bda6eac`
- Pull request, SHA final de integración, ejecución del workflow y job de Pages: pendientes de la revisión e integración.
- URL objetivo: https://leandrocuellarok-netizen.github.io/mapafederal/investment-finder/
- Verificación HTTP independiente de la página publicada: pendiente; no se afirmará despliegue hasta comprobar el resultado de Pages.

## Alcance preservado

No se modificó `nodos-estrategicos/`, el catálogo federal, módulos ajenos ni la automatización pausada del mapa nacional.