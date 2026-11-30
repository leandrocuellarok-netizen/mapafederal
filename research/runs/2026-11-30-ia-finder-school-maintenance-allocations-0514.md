# Bitácora — IA Finder: asignaciones distritales de mantenimiento escolar 2026

- Fecha y hora ART: 2026-11-30 05:14
- Foco principal: `investment-finder/` — IA Finder Bs. As.
- HEAD previo de `main`: `2a9d95203fe72aaffa675a858723dcd8674ffdbb`
- Rama de trabajo: `automation/ia-finder-school-maintenance-2026`
- PR: [#64 integrado por squash](https://github.com/leandrocuellarok-netizen/mapafederal/pull/64)
- Commit funcional integrado: `c84127ea0026f7dbf389f633877065f237334e96`
- Correcciones de aserciones del test: `9be77da3cfb4b0f39f19c766271e780e80df16c7` y `d070110ad6fb83114fe5bb486ce9450fe9ada229`
- HEAD de `main` al cierre: `d070110ad6fb83114fe5bb486ce9450fe9ada229`
- Workflow #948: [falló en la primera aserción de integración del helper](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46379668930); el código funcional y los tests previos de IA Finder pasaron.
- Workflow #949: [falló en una segunda aserción de texto de alcance](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46379756379); se ajustó el test al texto efectivo del panel.
- Workflow #950: [VALIDATE + DEPLOY SUCCESS](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46379857999). El job `validate` terminó en success; el job `deploy` terminó en success y el paso `Deploy to GitHub Pages` completó correctamente.
- Verificación HTTP independiente de la página servida por GitHub Pages: intentada, pero la URL pública no fue accesible desde el verificador web de esta ejecución. No se certifica el renderizado servido por CDN.

## Mejora incorporada

Nuevo catálogo `data/pba-school-maintenance-allocations-2026.json` con el detalle de asignaciones autorizadas por la RESOC-2026-4774-GDEBA-DGCYE a Consejos Escolares para mantenimiento preventivo y correctivo de infraestructura edilicia escolar.

### Cobertura y conciliación

- 64 distritos enumerados en el anexo.
- 64 municipios únicos, vinculados al nombre canónico y a la sección electoral del catálogo de 135 partidos.
- Cobertura documental: 64/135 (47,4%).
- Total de las filas: ARS 1.183.468.191.
- Total del artículo 1: ARS 1.183.468.191. Conciliación exacta.
- IDs y municipios únicos; importes positivos; correspondencia territorial y secciones electorales validadas.
- Mayores asignaciones del anexo: La Matanza ARS 191.483.579; La Plata ARS 90.477.876; Moreno ARS 80.685.989; Lomas de Zamora ARS 75.214.517; Almirante Brown ARS 66.055.410.

### Alcance jurídico y cautelas

La resolución fue promulgada el 16/09/2026; la ficha SINDMA indica última actualización 23/10/2026 y no muestra fecha ni número de publicación en el Boletín Oficial. La suma se asigna a Consejos Escolares para mantenimiento preventivo y correctivo de infraestructura edilicia.

La asignación autorizada no demuestra que la transferencia haya sido efectivizada, que exista gasto rendido, que una obra determinada se haya ejecutado ni que haya una licitación abierta. El artículo 2 supedita las órdenes de pago al cumplimiento del artículo 12 de la RESOC-2020-2508-GDEBA-DGCYE. El artículo 4 admite por única vez facturas anteriores únicamente por contrataciones efectivamente ejecutadas, documentadas y aún no abonadas.

Los 71 distritos que no aparecen en este anexo no se interpretan como asignación cero. No se extrapolaron importes ni se generaron oportunidades de contratación.

## Interfaz y validación

- Panel responsive con búsqueda por municipio, filtro por sección electoral y orden por monto o nombre.
- Exportación CSV con municipio, etiqueta del anexo, sección, importe, destinatario, estado, norma, fuentes y fecha de verificación.
- Helper puro `assets/pba-school-allocations.js` para validar estructura, sumas, IDs, URLs HTTPS, municipios y secciones; y para filtrar/exportar.
- Test dedicado `tests/pba-school-maintenance-allocations.test.js`, incorporado al workflow `.github/workflows/static.yml`.
- En el workflow #950: test nuevo de asignaciones, pruebas de territorio, cobertura municipal, inteligencia industrial, RPIE, sintaxis inline y restantes validaciones completadas con success.
- Job de Pages #950: `Setup Pages`, `Upload artifact`, espera de metadatos y `Deploy to GitHub Pages` completados con success.

## Fuentes primarias

- SINDMA PBA, RESOC 4774/2026: https://normas.gba.gob.ar/ar-b/resolucion-conjunta/2026/4774/629878
- Texto original de la resolución: https://normas.gba.gob.ar/documentos/BLpdZGhM.pdf
- Anexo oficial de asignación por Consejo Escolar: https://normas.gba.gob.ar/anexos/descargar/rBMy2eYB.pdf
- Catálogo territorial de municipios y secciones utilizado para la correspondencia: `data/pba-territories.json`

## Archivos del cambio funcional

- `data/pba-school-maintenance-allocations-2026.json`
- `assets/pba-school-allocations.js`
- `investment-finder/index.html`
- `tests/pba-school-maintenance-allocations.test.js`
- `.github/workflows/static.yml`

## Próximo paso

La siguiente ejecución de la rotación corresponde a `nodos-estrategicos/` — Invertí en Argentina. La sección no fue modificada en este ciclo. La automatización anterior de mapa nacional permanece pausada e intacta.
