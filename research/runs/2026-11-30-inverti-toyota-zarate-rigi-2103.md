# Bitácora — Invertí en Argentina: aprobación RIGI de Toyota Zárate

- Fecha y hora ART de inicio: 2026-11-30 21:03.
- Sección priorizada: `nodos-estrategicos/` — Invertí en Argentina.
- HEAD de entrada de `main`: `ad5e9d8b6d6340f1a82e45d40ba1f165bf9db51f`.
- Commits recientes revisados: `ad5e9d8` (corrección de fuente IA Finder), `2ee20aa` (bitácora IA Finder) y `cd3b116` (licitaciones de Chivilcoy).
- Inspección: `nodos-estrategicos/index.html`, `investment-finder/index.html`, `data/investment-opportunities.json` (schemaVersion 2), `data/strategic-nodes.json`, `data/provincial-profiles.json`, `data/rigi-regulatory-updates.json`, `assets/investment-export.js`, `tests/` y `.github/workflows/static.yml`.
- Estado previo del catálogo federal: 183 oportunidades; 128 nodos estratégicos; 24 perfiles provinciales; 3 actualizaciones normativas RIGI. Se relevaron filtros, render de hitos/fuentes complementarias, exportación CSV y validadores existentes.

## Mejora principal

Se actualizó el registro existente `toyota-zarate-planta-vehiculos-electrificados-2026`, sin agregar un duplicado.

- Etapa: `approved`, porque la adhesión al RIGI fue aprobada por Resolución 1848/2026.
- Etiqueta explícita: aprobación RIGI; ejecución física no verificada.
- Estado comercial: `opportunityStatus: unknown`. La aprobación del régimen no acredita compras abiertas ni elegibilidad automática de proveedores.
- Activos computables declarados en el plan aprobado: USD 1.252.926.108.
- Desarrollo de proveedores locales para obra y equipos in-house previsto en el plan: USD 669.584.796, equivalente al 53% de los activos computables. Es una previsión aprobada, no gasto ejecutado, compras ni contratos adjudicados.
- Inversión computable prevista para los dos primeros años: USD 19.500.000 y USD 147.753.031.
- Fecha límite del plan para cumplir el monto mínimo de inversión: 30/09/2028.
- Presidencia comunicó por separado un proyecto superior a USD 1.300 millones y operación prevista para 2030. La cifra comunicada y los activos computables de la resolución tienen bases distintas; la ficha las distingue.
- Se agregaron dos hitos y dos fuentes complementarias. La ficha mantiene la jurisdicción Buenos Aires y localización en Zárate, RN 12 km 81.

## Fuentes primarias verificadas

- Boletín Oficial de la República Argentina, Ministerio de Economía, Resolución 1848/2026, publicada el 22/10/2026: https://www.boletinoficial.gob.ar/detalleAviso/primera/349428/20261022
- Argentina.gob.ar, anuncio oficial de Toyota en Zárate, 16/11/2026: https://www.argentina.gob.ar/noticias/toyota-anuncio-una-inversion-de-mas-de-usd-1300-millones-para-construir-una-nueva-planta-en
- Argentina.gob.ar, resumen normativo de la Resolución 1848/2026: https://www.argentina.gob.ar/normativa/nacional/norma-431504

La resolución reconoce como fecha de adhesión al RIGI el 29/09/2026. Su texto identifica la ampliación como una tercera planta en el complejo de Zárate para vehículos electrificados, inicialmente una pick-up híbrida eléctrica no enchufable. La posibilidad futura de una SUV se mantiene como posibilidad, no como producción confirmada.

## Cobertura y archivos

- Catálogo nacional: 183 registros, sin variación; 183 IDs únicos.
- Distribución de etapas tras la actualización: 159 anunciados, 4 aprobados, 3 en preparación, 9 en construcción, 5 sin etapa informada, 2 operativos y 1 en factibilidad.
- Disponibilidad comercial: 113 abiertos según fuente, 60 no confirmados y 10 cerrados.
- Nodos estratégicos: 128, sin cambios.
- Perfiles jurisdiccionales: 24, sin cambios.
- La URL primaria de la Resolución 1848/2026 aparece una sola vez en el catálogo. Las dos fuentes complementarias usan HTTPS.
- Archivos funcionales modificados:
  - `data/investment-opportunities.json`: actualización de la ficha existente.
  - `tests/toyota-zarate-rigi-approval.test.js`: prueba de etapa, jurisdicción, importes y bases, fechas, fuentes, hitos, filtros y CSV.
  - `.github/workflows/static.yml`: incorporación del test Toyota al job `validate`.
  - `research/runs/2026-11-30-inverti-toyota-zarate-rigi-2103.md`: esta bitácora.
- No se modificaron `investment-finder/`, nodos, perfiles provinciales, otros módulos ni secciones ajenas.

## Validación, commits y publicación

- PR [#101](https://github.com/leandrocuellarok-netizen/mapafederal/pull/101) integrada. SHA funcional: `5e3dd25518ec9e43e614b1a5b188c6a6594d5700`.
- La primera ejecución [46542579285](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46542579285) detectó una aserción textual incorrecta en el nuevo test (la ficha decía “superior a USD 1.300 millones”). Se corrigió en PR [#102](https://github.com/leandrocuellarok-netizen/mapafederal/pull/102), sin alterar los datos.
- SHA final de corrección: `495635d3924e0dbd8353b8d8c7ac45a392b8bf82`.
- Workflow exacto: `.github/workflows/static.yml`, “Deploy static content to Pages”.
- Ejecución final [46542708796](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46542708796): job `validate=success`; prueba específica “Test Toyota Zárate RIGI approval and supplier plan” = success; job `deploy=success`; paso “Deploy to GitHub Pages” = success.
- Artefacto Pages: `github-pages`, ID `15437785223`, 2.491.103 bytes.
- URL objetivo: https://leandrocuellarok-netizen.github.io/mapafederal/nodos-estrategicos/
- Verificación HTTP independiente: no completada. El lector externo devolvió un error interno al abrir la URL; por eso se registra el éxito del job de despliegue y del artefacto, pero no se certifica independientemente el HTML servido por CDN.

## Brechas y siguiente paso

- No se verificaron inicio físico de obra, desembolsos, avances de construcción, compras realizadas, proveedores seleccionados, contratos adjudicados, empleo efectivo, producción ni exportaciones.
- El 53% corresponde al plan aprobado para desarrollo de proveedores locales en obra y equipos in-house; no es una cuota de compras ya ejecutada ni una convocatoria abierta.
- La operación prevista para 2030 es una proyección oficial, no una puesta en marcha comprobada.
- Próxima prioridad de la alternancia: `investment-finder/` — IA Finder Bs. As.
- La automatización anterior del mapa nacional permanece pausada e intacta.
