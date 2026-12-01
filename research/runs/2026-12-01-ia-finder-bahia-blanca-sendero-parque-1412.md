# IA Finder Bs. As. — Licitación municipal 416R-6190-2026, Bahía Blanca

- Fecha y hora de ejecución: 2026-12-01 14:12 ART.
- Sección principal: IA Finder Bs. As. (`investment-finder/`).
- Sección Invertí en Argentina (`nodos-estrategicos/`): inspeccionada; sin modificaciones.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD inicial auditado: `d62e213ec304004ae0f136e4c7f485994be469a9`.
- HEAD funcional integrado: `19649401fff189c2d0f3bc5d88ecb0a611f3bbe0`.
- HEAD final de esta ejecución: `29d4aaefb77555160290dc5b023009da0013fb02`.

## Hallazgo y registro

Se incorporó una ficha municipal existente en fuentes oficiales, sin duplicar procesos:

- ID: `bahia-blanca-licitacion-416r-6190-2026-sendero-parque-independencia`.
- Procedimiento: Licitación Pública 416R-6190-2026, suministro municipal 6190/2026.
- Objeto: ejecución del Sendero Parque Independencia.
- Jurisdicción: Partido de Bahía Blanca, Provincia de Buenos Aires.
- Clasificación electoral: distrito 007, Sección Sexta.
- Presupuesto oficial: ARS 151.434.000.
- Apertura: 10/12/2026 a las 09:30, Secretaría de Obras y Servicios Públicos, Alsina 65, Bahía Blanca.
- Plazo de obra: 45 días corridos.
- Anticipo financiero previsto: 20%.
- Sistema: ajuste alzado sin precio tope y sin redeterminación de precios.
- Capacidad de contratación mínima publicada: ARS 283.938.750.
- Estado documental: anunciada; figura en el listado municipal de próximas compras.
- No se publica una fecha límite de recepción de ofertas separada del acto de apertura; se dejó sin inferir y `validUntil` permanece `null`.
- La Municipalidad advierte que los pliegos y anexos visibles en línea son solo de lectura y carecen de validez legal; para participar debe solicitarse documentación válida al Departamento de Compras.
- No se verificaron oferentes, adjudicación, contrato ni ejecución física. La ficha no afirma ninguno de esos estados.

## Fuentes primarias verificadas

1. [Municipalidad de Bahía Blanca — detalle del suministro 6190/2026](https://www.bahia.gob.ar/compras/data/sum/2026/6190/).
2. [Municipalidad de Bahía Blanca — próximas compras](https://www.bahia.gob.ar/compras1/a_realizar.php?opc=L). El portal muestra la apertura y la advertencia legal sobre los documentos disponibles en línea.
3. [Boletín Oficial PBA, edición 30368, página impresa 40](https://boletinoficial.gba.gob.ar/secciones/14528/descargar#page=40). Aviso de la licitación, presupuesto, apertura, valor del pliego y capacidad mínima.
4. [Junta Electoral PBA — escrutinio definitivo 2025, distrito 007](https://www.juntaelectoral.gba.gov.ar/escrutinio-definitivo-2025/concejales_distri/2025007.pdf#page=1). Confirma distrito 007 — Bahía Blanca — Sección Sexta; se usa solo para clasificación territorial.

## Cobertura resultante

- Catálogo PBA: 151 oportunidades, 151 IDs únicos.
- Nuevo registro: 1; sin duplicado en el catálogo maestro.
- Fuentes del nuevo registro: 1 URL principal y 3 fuentes complementarias, distintas entre sí.
- Universo territorial: 135 municipios y 8 secciones, sin cambios.
- Municipios con al menos un registro de alcance municipal: 43.
- Municipios con registros territorialmente localizados de cualquier alcance: 58.
- Municipios con registros provinciales localizados pero sin registro municipal: 15.
- Municipios sin registros de ningún alcance: 92.
- Municipios sin localización territorial: 77.
- Registros de alcance municipal: 119.
- Sección Sexta: 5 de 22 municipios con registros municipales; 6 con registros localizados de cualquier alcance; 1 con registro provincial exclusivamente.

La cobertura describe registros documentados en el catálogo, no presencia o ausencia real de actividad económica, obras o compras públicas.

## Archivos modificados

- `data/pba-investment-opportunities.json`: nuevo registro y contador sincronizado.
- `data/ai-modules.json`: capacidad actual y siguiente paso del módulo IA Finder.
- `tests/pba-bahia-blanca-sendero-parque.test.js`: nueva prueba de fuentes, importes, cronograma, clasificación, filtros y exportación.
- `tests/pba-municipal-coverage.test.js`: cobertura municipal y resumen renderizado.
- `tests/pba-general-alvarado-lp6-2026.test.js`: expectativa de catálogo actualizada a 151.
- `tests/pba-salliquelo-opisu-polideportivo.test.js`: expectativa de catálogo actualizada a 151.
- `tests/pba-bopba-30371-expansion.test.js`: total de IDs actualizado a 151.
- `.github/workflows/static.yml`: jurisdicción municipal admitida y ejecución de la nueva prueba.

No se modificaron `nodos-estrategicos/`, su catálogo ni la automatización anterior del mapa nacional.

## Pruebas y correcciones

- Workflow inicial `46699164384`: falló en `Test IA Finder municipal opportunity coverage`; el KPI renderizado seguía esperando 16 municipios con registros provinciales exclusivamente. El nuevo registro municipal en Bahía Blanca reduce ese indicador a 15. Se actualizó la aserción.
- Workflow de corrección `46699438774`: la nueva prueba se interpretó como ES module porque una variable top-level se llamó `module`, en colisión con el wrapper CommonJS de Node 24. Se renombró a `finderModule`.
- Workflow final `46699911904`: `validate` y `deploy` completados con éxito.
  - Job `validate`: `142830244457`, 67 pasos completados; incluye la nueva prueba, cobertura, filtros, exportación, manifiesto y validaciones del catálogo.
  - Job `deploy`: `142830771706`, éxito.
  - Artefacto Pages: ID `15517330777`, 2.592.940 bytes.
  - SHA-256 del ZIP: `d9501b7203175b21ed48862b817d4047b51bdee74e89842e9dcceaed6405e133`.
  - La acción `Deploy to GitHub Pages` informó `Reported success!` para `29d4aaefb77555160290dc5b023009da0013fb02`; entorno: https://leandrocuellarok-netizen.github.io/mapafederal/.
  - Se intentó abrir las dos subpáginas públicas mediante el verificador web, pero el host devolvió URL no accesible desde esa herramienta. Se registra la confirmación de deployment de GitHub Actions y no una comprobación HTTP independiente del HTML servido.

## Pull requests y commits

- [PR #143 — ficha de Bahía Blanca](https://github.com/leandrocuellarok-netizen/mapafederal/pull/143), integrado en el commit funcional `19649401fff189c2d0f3bc5d88ecb0a611f3bbe0`.
- [PR #144 — corrección de cobertura](https://github.com/leandrocuellarok-netizen/mapafederal/pull/144), integrado en `648d3a40d03471e85d5d0e2d4afe8a966301a513`.
- [PR #145 — compatibilidad CommonJS de la prueba](https://github.com/leandrocuellarok-netizen/mapafederal/pull/145), integrado en HEAD final `29d4aaefb77555160290dc5b023009da0013fb02`.

## Brechas y siguiente verificación

- Solicitar/consultar la documentación firmada del llamado en el Departamento de Compras antes de afirmar requisitos técnicos adicionales o una fecha formal de recepción de ofertas.
- Tras la apertura del 10/12/2026, buscar acta, oferentes, evaluación, adjudicación, contrato e inicio de obra en fuentes oficiales.
- No inferir subcontratos disponibles, adjudicatarios ni avance físico.
- La página municipal no publica un cierre de recepción separado del acto de apertura.
- La lectura HTTP independiente de las subpáginas de Pages no estuvo disponible durante esta ejecución.

La automatización anterior de mapa nacional permanece pausada y sin cambios.
