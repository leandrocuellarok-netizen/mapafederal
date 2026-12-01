# IA Finder Bs. As. — reconciliación de regresiones tras expansión BOPBA 30371

- Fecha y hora ART: 2026-12-01 08:29 (UTC−3).
- Sección principal: `investment-finder/`.
- HEAD inicial auditado de `main`: `f4a06059b4b713a736424b878e9e5288578a0b4e`.
- Árbol inicial: `145bf4b6b2a81e8276a287e7a9c294c4bf911efa`.
- Commits recientes revisados:
  - `adcb3b7f7fd1ba310a80cc0e2e2c8d97a38d5d16`: expansión de oportunidades bonaerenses verificadas a partir de BOPBA edición 30371.
  - `f4a06059b4b713a736424b878e9e5288578a0b4e`: actualización de regresión de cobertura municipal.
  - `394ce5972335032e8ca9425d16094c641319d2d6`: cierre documental anterior de Invertí en Argentina.
- Alcance de esta ejecución: corregir expectativas de pruebas heredadas que quedaron desactualizadas tras el crecimiento real del catálogo. No se modifican datos de producción, otras secciones ni la automatización pausada del mapa nacional.

## Auditoría previa

Se relevaron el HEAD de `main`, commits recientes, árbol completo, `investment-finder/index.html`, `data/pba-investment-opportunities.json`, `data/pba-territories.json`, las pruebas de contratación y cobertura, y el workflow exacto `.github/workflows/static.yml`.

Estado de datos observado:
- Catálogo bonaerense: 150 oportunidades declaradas y 150 objetos.
- IDs: 150 únicos, sin duplicados.
- Padrón: 135 municipios distribuidos en ocho secciones electorales.
- Los 150 registros revisados tienen ID, URL de fuente HTTPS, fecha de verificación y clasificación territorial.
- La prueba dedicada `tests/pba-bopba-30371-expansion.test.js` ya fija el conteo de 150 y comprueba las 14 incorporaciones de la expansión, sus fechas, estados, fuentes, jurisdicciones, filtros y exportación.
- Las URLs de un mismo boletín/página pueden repetirse legítimamente entre avisos distintos publicados en esa misma página. Se preservan para no falsear la procedencia; la unicidad exigible es la de los IDs y la ausencia de duplicados de registros, no la prohibición de reutilizar una fuente primaria compartida.

## Causa raíz

- Workflow `46635844860`: falló en `Test IA Finder municipal opportunity coverage`; el catálogo ya producía 42 municipios cubiertos y la prueba todavía esperaba 37. El commit `f4a0605` actualizó esa prueba; en la ejecución siguiente el paso de cobertura pasó.
- Workflow `46636235462`: falló en `Test IA Finder Berisso digital public-works tender` con `150 !== 136`; el job `deploy` fue omitido. El mismo número obsoleto estaba repetido en seis pruebas específicas de oportunidades, aunque cada una ya verificaba también `opportunityCount === opportunities.length`.
- El test de expansión BOPBA 30371 ya era la única prueba dedicada al conteo exacto de 150. Mantener seis copias del conteo 136 no aportaba una garantía adicional y provocaba regresiones al ampliar el catálogo.

## Corrección aplicada

Se eliminó únicamente la aserción redundante y obsoleta `assert.equal(catalog.opportunityCount, 136)` de:
- `tests/pba-alberti-water-tender.test.js`
- `tests/pba-berisso-digital-tender.test.js`
- `tests/pba-san-isidro-concrete-tender.test.js`
- `tests/pba-bonaerense-research-scholarships.test.js`
- `tests/pba-boletin-14533-procurement.test.js`
- `tests/pba-bopba-30371-municipal-procurement.test.js`

Se mantienen en cada prueba la igualdad entre el contador y la longitud real, la unicidad de IDs cuando ya estaba comprobada y todas las aserciones específicas de objeto, fechas, montos, fuentes, jurisdicción, filtros y exportación. El conteo exacto de 150 permanece centralizado en la prueba de expansión BOPBA 30371.

## Validación y publicación

- Workflow previo inspeccionado: `46636235462`, workflow `.github/workflows/static.yml`, job `validate` fallido en el test de Berisso; job `deploy` omitido.
- Corrección de las seis aserciones preparada sobre el HEAD auditado; no se tocó el catálogo ni se alteraron los 150 registros.
- Commit funcional integrado en `main`: `bfbe9573bf40125abcdaf6e862c0904e3ccecd28` (aclaración de alcance en la ficha BID 4427/OC-AR).
- Workflow [46637893332](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46637893332), run 1050, sobre ese SHA: job `validate=success`; job `deploy=success`; paso `Deploy to GitHub Pages=success`.
- Artefacto `github-pages` generado: 2.564.386 bytes; SHA-256 `849051ddef598fedf674ea13ccea259eab455e7fa8d7d53e83fff2076c6d6a0c`.
- GitHub Actions informa despliegue de Pages exitoso. La comprobación HTTP independiente de `investment-finder/` no pudo recuperar el HTML público; se confirma el resultado del job, no una inspección visual externa.
- SHA funcional validado y desplegado: `bfbe9573bf40125abcdaf6e862c0904e3ccecd28`.

## Brechas y límites

- La cobertura municipal sigue siendo documental: el conteo de oportunidades no implica que los 135 municipios tengan convocatorias vigentes.
- No se agregaron registros nuevos en esta ejecución ni se infirió disponibilidad, cierre, adjudicación o ejecución.
- No se pudo consultar de forma independiente el HTML público de GitHub Pages durante la auditoría; se informará únicamente el estado que reporte el job oficial de despliegue.
- No se contactaron personas, no se enviaron comunicaciones, no se completaron formularios ni se adquirieron datos.

## Alcance preservado

No se modificó `nodos-estrategicos/`. La automatización anterior del mapa nacional permanece pausada y sin cambios.


## Addendum de validación — 08:35 ART

- Workflow de corrección de expectativas `46637621969`: el job `validate` avanzó y aprobó los seis tests afectados por el conteo antiguo, incluidos Berisso, San Isidro, Alberti, becas BBI27, BOPBA 30370 y el test municipal BOPBA 30371.
- El mismo workflow falló luego en `Test IA Finder BOPBA 30371 expanded procurement and BID consultancy`. La aserción señaló que la descripción de la expresión de interés BID 4427/OC-AR no explicitaba que el presupuesto era de consultoría y no de ejecución de las obras. El período y la relevancia territorial ya lo aclaraban; se reforzó también la descripción para que la distinción quede visible en la ficha.
- Se añadió a la descripción de `pba-bid-4427-consultoria-plan-director-arroyo-don-mario` la precisión de que el presupuesto corresponde exclusivamente a consultoría y que no se trata de una licitación de construcción. No se cambió monto, plazo, estado, fuente, jurisdicción ni clasificación.
- El job `deploy` del workflow `46637621969` fue omitido por la falla de validación. El siguiente workflow debe aprobar antes de considerar publicada la corrección.
- SHA de la corrección de expectativas: `cd293ec0b7c26a9aedb08e711e119f5126a82dd0`. SHA de esta corrección de contenido, workflow y Pages: pendiente.


## Cierre de bitácora — 08:37 ART

- La ejecución `46637893332` terminó con estado global `success`.
- Los jobs `validate` y `deploy` finalizaron correctamente; las 60 etapas informadas por el job de validación concluyeron sin fallos.
- El artefacto de Pages quedó asociado al commit funcional `bfbe9573bf40125abcdaf6e862c0904e3ccecd28`.
- La URL pública de IA Finder se intentó abrir tras el despliegue, pero el verificador web devolvió que no era accesible. No se afirma una comprobación independiente del HTML servido.
