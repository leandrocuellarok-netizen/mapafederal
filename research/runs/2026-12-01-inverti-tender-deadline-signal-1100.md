# Invertí en Argentina — señal de plazos de licitación transcurridos

- Fecha y hora de corte: 01/12/2026, 11:00 ART.
- Sección intervenida: `nodos-estrategicos/`.
- HEAD inspeccionado: `9f90a04546b9ae317675f8c2b294bee5c6131606`.
- Foco: distinguir las fechas límite publicadas que ya pasaron del estado posterior del procedimiento.

## Resultado documental

El catálogo mantiene 186 oportunidades únicas y fecha de actualización `2026-12-01`. Sin cambiar estados ni agregar registros, el resumen ejecutivo calcula desde `validUntil` y el corte del catálogo:

- 14 licitaciones con fecha límite publicada anterior al 01/12/2026.
- 10 ya figuran como cerradas en el catálogo.
- 4 conservan disponibilidad desconocida porque no se verificó el resultado posterior.
- El indicador no convierte las cuatro en adjudicadas ni en cerradas; tampoco se suma al total de oportunidades.

### Cuatro casos con resultado posterior no confirmado

| Registro | Fecha límite publicada | Fuente documental |
|---|---:|---|
| Presidente Perón — LP 14/2026 | 26/11/2026 | [Boletín Oficial bonaerense, edición 30366](https://boletinoficial.gba.gob.ar/secciones/14523/descargar) |
| Escobar — LP 66/2026, Polideportivo Maschwitz | 30/11/2026 | [Boletín Oficial bonaerense, sección 14508](https://boletinoficial.gba.gob.ar/secciones/14508/ver) |
| Escobar — LP 69/2026, mobiliario urbano | 30/11/2026 | [Boletín Oficial bonaerense, sección 14508](https://boletinoficial.gba.gob.ar/secciones/14508/ver) |
| Armada — LP 0403/2026, electrobombas | 19/11/2026 | [Boletín Oficial nacional, aviso 2420339](https://www.boletinoficial.gob.ar/detalleAviso/tercera/2420339/20261112) y [Circular 1, aviso 2421052](https://www.boletinoficial.gob.ar/detalleAviso/tercera/2421052/20261125) |

Las fuentes y la fecha límite ya están documentadas en las fichas existentes. Para los cuatro casos no se verificaron actas de apertura, adjudicaciones ni prórrogas que permitan cambiar su estado posterior; la ficha conserva esa incertidumbre.

## Cambios

- `nodos-estrategicos/index.html`: indicador de plazos transcurridos, separado de disponibilidad; corte explícito por `investmentMetadata.updatedAt`; estilo responsive.
- `assets/i18n.js`: traducciones del indicador.
- `tests/investment-executive-summary.test.js`: conteo de 14/4, corte explícito, deduplicación y render.
- Este registro en `research/runs/`.

## Validación previa

Se inspeccionaron el catálogo JSON v2, el resumen y su prueba, la ficha Argentina LNG, el panel de proveedores RIGI, la interfaz de Invertí y el workflow `.github/workflows/static.yml`. La ejecución vigente en el HEAD base `9f90a04546b9ae317675f8c2b294bee5c6131606` tenía los jobs `validate` y `deploy` aprobados (workflow run [46659206005](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46659206005)). La prueba de resumen ejecutivo se ejecutará nuevamente en el PR.

## Despliegue

- SHA funcional: pendiente de merge.
- Workflow de validación y Pages: pendiente de ejecución.
- Pages público: pendiente de verificación HTTP independiente.

## Brechas

- No se comprobó el resultado de apertura, adjudicación, contrato o ejecución de los cuatro procedimientos.
- No se incorporaron nuevas convocatorias ni se infirió disponibilidad comercial.
- El indicador resume fechas límite del catálogo; no reemplaza el control individual de cada pliego.
- IA Finder no fue modificado.
- La automatización pausada del mapa nacional permanece sin cambios.


## Addendum de CI — 11:06 ART

El primer workflow del commit funcional `63af4f1a385cf556f9a2515babcaadb4a318baaf` (run [46663489190](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46663489190)) detectó una regresión del test: el extractor de la prueba seguía buscando la firma anterior de un solo parámetro, mientras que la función ahora recibe también la fecha de corte. El fallo ocurrió antes de ejecutar las aserciones de los nuevos conteos; la prueba funcional aislada confirmó 186 IDs únicos, 14 plazos transcurridos y 4 estados posteriores no confirmados.

Se corrigió únicamente el ancla del test para reconocer `buildInvestmentExecutiveSummary(records,asOf)`. No se cambió la lógica de producción ni el catálogo. La nueva ejecución de `validate` y `deploy` queda pendiente de este commit correctivo.


## Segundo ajuste de CI — 11:07 ART

La segunda ejecución, run [46663684376](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46663684376), superó el test del resumen ejecutivo y las validaciones anteriores, pero detectó otro extractor con la firma antigua en `tests/amba-i-transmission-project.test.js`. Ese test del panel AMBA I también leía el resumen ejecutivo desde el HTML y debía recibir el corte `catalog.updatedAt`.

Se actualizó su ancla y se añadieron aserciones de los indicadores derivados (14 plazos transcurridos; 4 con estado posterior no confirmado). No se modificó el registro AMBA I ni el catálogo de inversiones. La repetición completa de `static.yml` queda pendiente del commit correctivo.


## Cierre de ejecución — 11:08 ART

- PR [#137](https://github.com/leandrocuellarok-netizen/mapafederal/pull/137): integrado.
- Commit funcional integrado: `63af4f1a385cf556f9a2515babcaadb4a318baaf`.
- Correcciones de compatibilidad de pruebas: `6efa750282ea6da8e1cf35884fe96fc12da8fec3` y `b38ef8a44d4a0cc8ce50ae07da0312359be990ba`.
- HEAD de `main` al cierre funcional: `b38ef8a44d4a0cc8ce50ae07da0312359be990ba`.
- Workflow exacto: `.github/workflows/static.yml`, run [46663882244](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46663882244).
- Job `validate`: success. Pasaron la prueba del resumen ejecutivo, la prueba AMBA I que reutiliza ese resumen, las validaciones JSON/HTML/JavaScript y el resto de la batería del workflow.
- Job `deploy`: success. El paso oficial `Deploy to GitHub Pages` terminó correctamente.
- Verificación externa: el HTML de la subpágina no pudo recuperarse desde el verificador web ni desde la red del entorno; por eso queda sin comprobación HTTP independiente. El estado confirmado es el éxito del deployment de GitHub Pages.
- Conteos finales sin inflación: 186 oportunidades únicas; 14 fechas límite de licitación transcurridas; 4 con estado posterior no confirmado.
- Los primeros dos runs fallaron por extractores de pruebas que conservaban la firma anterior de la función; ambos se corrigieron y el tercer run completó validate y deploy con éxito.
- No se modificó IA Finder ni se alteró la automatización pausada del mapa nacional.

La próxima ejecución alterna el foco principal a IA Finder Bs. As.
