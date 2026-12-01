# IA Finder Bs. As. — actualización de trazabilidad de la LP 6/2026 de General Alvarado

- Fecha y hora ART: 2026-12-01 10:38 (UTC−3).
- Repositorio: `leandrocuellarok-netizen/mapafederal`, rama `main`.
- Foco principal: `investment-finder/` — IA Finder Bs. As.
- HEAD inicial auditado de `main`: `46373e1006500851ad76efa3084fbb7ceb9930ef`.
- HEAD funcional integrado: `420762a181a1a5f64ae187d67df82d1fa1cb8dbc`.
- PR: [#135](https://github.com/leandrocuellarok-netizen/mapafederal/pull/135), integrado por squash.
- Commits recientes revisados:
  - `46373e1`: ajuste de la prueba de disponibilidad AMBA I.
  - `45c01fc`: corrección de indentación en las aserciones del workflow.
  - `52a0627`: ajuste de expectativas del resumen ejecutivo de Invertí.
  - `b8581c7`: conciliación de cierres de recepción en licitaciones bonaerenses.
  - `550c4e8`: bitácora anterior de AMBA I.
- Se confirmó que `main` coincidía con el HEAD `46373e1` antes de crear la rama de trabajo. La rama funcional partió de ese SHA y no quedó detrás de `main` al abrir el PR.

## Auditoría previa

Se relevaron:
- `investment-finder/index.html`: estilos, mapa, carga de catálogos, filtros, renderizado de fichas, fuentes complementarias y exportación.
- `data/pba-investment-opportunities.json`: `schemaVersion: 1`, corte `2026-12-01`, 150 oportunidades.
- `data/pba-territories.json`: 135 municipios en ocho secciones electorales.
- `data/investment-opportunities.json`: catálogo maestro nacional; se comprobó la existencia de un único registro con el mismo ID. No se modificó.
- `assets/investment-export.js`: exportación CSV con columna de fuentes complementarias.
- `tests/pba-berisso-digital-tender.test.js` y pruebas territoriales/de contratación relacionadas.
- `.github/workflows/static.yml`: workflow `Deploy static content to Pages`, 2077 líneas al inicio de la ejecución; jobs `validate` y `deploy`, con `deploy` dependiente de `validate`.

## Mejora aplicada

Se actualizó la ficha ya existente:

- ID: `general-alvarado-licitacion-6-2026-puesta-en-valor-frente-maritimo-miramar`.
- Objeto: segundo llamado a la Licitación Pública 6/2026 para la puesta en valor del frente marítimo y la construcción de baños públicos en el frente costero de Miramar.
- Decreto de llamado: 2267/2026, de fecha 13/11/2026.
- Presupuesto oficial: ARS 386.017.911,12.
- Valor del pliego: ARS 1.000.000.
- Venta e inspección de pliegos: hasta el 02/12/2026, de 08:00 a 13:00.
- Recepción de ofertas: hasta el 03/12/2026 a las 09:45.
- Apertura programada: 03/12/2026 a las 10:00.
- Estado conservado: etapa `announced`, disponibilidad `open` al corte 01/12/2026. No se infieren adjudicación, contrato ni ejecución.
- Clasificación territorial: Partido de General Alvarado, sección Quinta (n.º 5), código de distrito electoral `039`.

### Fuentes primarias

- [Municipalidad de General Alvarado — segundo llamado LP 06/2026](https://mga.gov.ar/2o-llamado-a-licitacion-publica-no-06-2026/), publicado el 19/11/2026.
- [Boletín Oficial de la Provincia de Buenos Aires — edición 30366, 20/11/2026, sección oficial, página 78](https://boletinoficial.gba.gob.ar/secciones/14523/descargar#page=78).

La ficha ahora enlaza ambas fuentes y registra la verificación del 01/12/2026. Se aclaró que el presupuesto publicado no es monto adjudicado ni gasto ejecutado.

## Archivos modificados

- `data/pba-investment-opportunities.json`: actualización de la ficha existente; no se agregó otro registro.
- `tests/pba-general-alvarado-lp6-2026.test.js`: nueva regresión de fuente, cronograma, monto, código distrital, sección, filtros y CSV.
- `.github/workflows/static.yml`: incorporación del test al job `validate`.
- `research/runs/2026-12-01-ia-finder-general-alvarado-lp6-source-1038.md`: esta bitácora.

## Validaciones realizadas antes y después de integrar

- JSON del catálogo: válido.
- Registros: 150 declarados y 150 presentes.
- IDs: 150 únicos; no se agregaron ni duplicaron oportunidades.
- Catálogo maestro: exactamente una aparición del ID del proceso; no fue modificado.
- Padrón territorial: 135 municipios y ocho secciones; General Alvarado = código 039, Quinta.
- Fechas ISO, fechas de publicación/verificación, estados y URLs HTTPS: sin errores en los 150 registros.
- Fuentes primaria y complementaria de esta ficha: URLs distintas y válidas.
- Filtros ejecutados: municipio General Alvarado, sección Quinta, estado abierto, búsqueda sin diacríticos por «baños públicos» y búsqueda por Decreto 2267/2026; rechazo de sección Primera.
- Exportación CSV: una fila, URL primaria y fuente complementaria incluidas.
- Test nuevo: sintaxis compilada y ejecución íntegra de prevalidación aprobada.
- Workflow: el paso `Test IA Finder General Alvarado coastal public-works tender` quedó incluido una sola vez en `validate`; `deploy` conserva `needs: validate`, `actions/upload-pages-artifact@v3` y `actions/deploy-pages@v5`.

## Workflow y GitHub Pages

- Integración funcional: PR #135, squash SHA `420762a181a1a5f64ae187d67df82d1fa1cb8dbc`.
- La comparación confirmó que `main` apuntaba a ese SHA inmediatamente después de integrar.
- El estado combinado de commit no devolvió status checks.
- El conector de ejecuciones consultado solo expone ejecuciones disparadas por pull request y no devolvió una ejecución para este commit de `push` a `main`.
- Por lo tanto, el ID del run y los resultados de los jobs `validate` y `deploy` no pudieron verificarse con la interfaz disponible. No se declara CI ni despliegue exitoso.
- La URL pública [IA Finder Bs. As.](https://leandrocuellarok-netizen.github.io/mapafederal/investment-finder/) no pudo recuperarse mediante el verificador web. No se afirma verificación independiente del HTML servido.

## Brechas pendientes

- No se inspeccionó el pliego técnico completo.
- No se verificaron acta de apertura, oferentes, evaluación, adjudicación, contrato ni ejecución.
- La disponibilidad `open` describe el plazo de recepción vigente al corte 01/12/2026; debe revisarse nuevamente luego del 03/12/2026. El estado de la etapa seguirá siendo `announced` hasta obtener evidencia posterior.
- No se modificó `nodos-estrategicos/`, el catálogo maestro nacional ni módulos ajenos.
- La automatización anterior del mapa nacional permanece pausada y sin cambios.
- No se contactaron personas, no se enviaron mensajes, no se completaron formularios ni se adquirieron datos.

## Alcance de cierre

La mejora aporta una fuente municipal directa, un enlace más preciso al Boletín Oficial y una fecha de verificación actualizada sin inflar el catálogo. La validación funcional local está aprobada; la confirmación de CI y Pages queda pendiente de una consulta de ejecución que no estuvo disponible.


## Addendum de precisión del enlace al Boletín Oficial — 10:41 ART

Al revisar el límite entre páginas del PDF completo, se confirmó que el aviso de la LP 6/2026 aparece en la página impresa 78 (líneas 3697–3717); el encabezado de la página 79 comienza inmediatamente después, en la línea 3721. Se corrigieron el ancla del enlace, el nombre de la fuente y la regresión de `#page=79` a `#page=78`. El aviso municipal oficial permanece como fuente complementaria y confirma el mismo cronograma. No cambian monto, fechas, estado, jurisdicción ni cantidad de registros.

