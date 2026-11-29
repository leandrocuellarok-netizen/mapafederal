# Invertí en Argentina - Actualización oficial de Argentina LNG bajo RIGI

- Fecha y hora de verificación: 2026-11-29, 18:05 ART.
- Repositorio: `leandrocuellarok-netizen/mapafederal`, rama `main`.
- HEAD inspeccionado al iniciar: `7178367684ffeab756adafc9298e2dc6ac7f784e`.
- Commit de prueba focalizada incorporado a main: `5e5c3ef2feb07553be0d555fe57bc79ee920be07`.
- Commit funcional integrado a main: `5e3f7094f06f762bc3b7e096d2c3331853de7d2c`.
- Foco principal: Invertí en Argentina (`nodos-estrategicos/`). IA Finder Bs. As. no fue modificado.

## Hallazgo y cobertura

Se actualizó el registro existente `argentina-lng-ypf-eni-xrg-rigi-2026`; no se creó un duplicado ni aumentó el conteo del catálogo.

La Resolución 2027/2026 del Ministerio de Economía, publicada en el Boletín Oficial del 26/11/2026, aprobó la adhesión al RIGI como Proyecto de Exportación Estratégica de Largo Plazo (PEELP) de MIDCO ARLNG I SA y UPCO ARLNG I SA, titulares de Argentina LNG.

Datos documentados en el acto:
- Inversión total en activos computables declarada por los VPU: USD 50.750 millones. No equivale a desembolsos ejecutados.
- Alcance: producción en Vaca Muerta (Neuquén), Complejo Industrial Neuquén, gasoducto y poliducto dedicados de 524 km cada uno, Complejo Industrial Río Negro y dos unidades FLNG de 6 MTPA en el Golfo San Matías.
- Etapa 1: USD 26.377 millones proyectados; puesta en marcha comercial estimada para el 30/06/2030.
- Etapa 2: USD 24.372 millones proyectados; puesta en marcha comercial estimada para el 30/06/2031.
- El plan de proveedores presentado declara que alrededor del 45% de los bienes y obras sería provisto localmente.
- La resolución consigna proyecciones de exportaciones cercanas a USD 9.000 millones anuales desde 2033 y empleo estimado durante construcción y operación. Se mantienen identificadas como proyecciones/declaraciones, no resultados.

La etapa pasa de `announced` a `approved`; `opportunityStatus` permanece `unknown`. La aprobación RIGI no acredita por sí sola FID, desembolsos, avance físico, adjudicaciones a proveedores ni capital abierto a terceros.

## Fuentes primarias y complementarias

- Boletín Oficial, Resolución 2027/2026, edición 36.040, Primera Sección, publicada 26/11/2026: https://www.boletinoficial.gob.ar/detalleAviso/primera/350818/20261126
- Eni, 14/08/2026: promotores YPF, Eni y XRG; cadena integrada, dos FLNG y objetivo de FID para fines de 2026: https://www.eni.com/en-IT/media/press-release/2026/08/argentina-lng-submits-application-for-rigi-approval.html

## Archivos y cambios

- `data/investment-opportunities.json`: actualización de una ficha existente, fuente primaria, monto declarado, etapas, cronograma, alcance y límites de verificación. Total conservado: 180 oportunidades.
- `nodos-estrategicos/index.html`: etiquetas visibles para `approved` y `under_evaluation`; la ficha prioriza `stageLabel` cuando existe.
- `.github/workflows/static.yml`: allowlist de etapas ampliado y test focalizado conectado al job `validate`.
- `tests/argentina-lng-rigi-approval.test.js`: prueba de fuente, estado, monto, cronograma, filtro por etapa y exportación.
- `research/runs/2026-11-29-argentina-lng-rigi-approval-1805.md`: esta bitácora.

## Validaciones realizadas antes del merge

- JSON parseado; 180 oportunidades conservadas.
- IDs únicos en el catálogo.
- Fuente principal y fuente complementaria bajo HTTPS.
- Contrato de jurisdicción nacional conservado: `scope=national`, `jurisdiction=null`.
- Etapa `approved` y estado de oportunidad `unknown`.
- Mapeo de etiquetas aprobado/en evaluación comprobado.
- Filtro por etapa `approved` comprobado sobre el registro.
- Sintaxis del test focalizado compilada.
- El exportador conserva etapa, estado, fuente, fecha de publicación y verificación; el test específico quedó conectado a CI.

## Workflow y GitHub Pages

- Workflow exacto: `.github/workflows/static.yml`, nombre `Deploy static content to Pages`.
- Jobs inspeccionados: `validate` y `deploy`; `deploy` depende de `validate` y utiliza `actions/deploy-pages@v5`.
- El conector devolvió una lista vacía para estados combinados del commit funcional y no expuso ejecuciones de push en la consulta de runs por commit. No se pudo recuperar el ID ni el resultado individual de los jobs `validate` y `deploy`; no se declara CI exitoso.
- La apertura HTTP de `/nodos-estrategicos/` y de `/data/investment-opportunities.json` en GitHub Pages no estuvo disponible. Publicación y renderizado quedan sin confirmar; no se afirma despliegue.

## Brechas pendientes

- Verificar si se produce la FID anunciada por Eni para fines de 2026.
- Obtener evidencia posterior sobre desembolsos, inicio y avance físico de cada componente.
- Verificar adjudicaciones, contratistas, cronogramas de compras y mecanismos públicos de acceso para proveedores.
- Contrastar la ejecución efectiva del compromiso de proveedores locales del 45%; hoy es una previsión declarada en el plan.
- No convertir las proyecciones de empleo, exportación ni inversión en resultados ejecutados.
- Cobertura general conservada: 128 nodos, 24 perfiles jurisdiccionales y 180 oportunidades. Sin nuevas altas en esta ejecución.
