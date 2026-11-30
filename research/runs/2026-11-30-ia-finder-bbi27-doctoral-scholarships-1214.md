# IA Finder — Becas Bonaerenses de Investigación BBI27

- Fecha: 30/11/2026
- Horario ART: inicio 11:57; cierre técnico del cambio 12:14
- Sección: `investment-finder/` — IA Finder Bs. As.
- Foco principal: incorporar la convocatoria BBI27 como oportunidad pública provincial de formación doctoral e investigación aplicada.

## Cobertura incorporada

- 1 programa provincial nuevo: Becas Bonaerenses de Investigación BBI27.
- 24 becas doctorales anunciadas.
- 14 universidades participantes: UNAB, UNAHUR, UNCPBA, UNGS, UNLu, UNLaM, UNSAM, UNAJ, UNMDP, UNM, UNLa, UNQ, UPSO y UPE.
- Apertura: 16/11/2026. Cierre: 15/12/2026 a las 23:59.
- Estado verificado al 30/11/2026: abierta según la CIC.
- Presentación por SIGEVA-CIC; las bases indican que solo se consideran válidas las postulaciones en estado «enviado».
- Elegibilidad: egresados argentinos o extranjeros residentes en PBA, título de grado obtenido dentro de los cinco años previos; las bases admiten hasta cuatro materias pendientes, pero exigen graduación para tomar posesión. El lugar de trabajo debe ser una institución científico-tecnológica reconocida radicada en PBA.
- Inicio posible de las becas: 2027.
- No se asignaron municipios ni secciones electorales: el alcance se conserva como provincial.
- No se cargó monto de estipendio: el enlace de valores disponible no acredita un importe específico y actualizado para BBI27.
- La ficha aclara que es formación doctoral, no subsidio a empresas ni financiamiento directo de proyectos productivos.

## Fuentes primarias

1. Anuncio CIC, publicado el 16/11/2026: https://www.cic.gba.gob.ar/abre-una-nueva-convocatoria-de-becas-bonaerenses-de-investigacion/
2. Página de convocatoria BBI27, con fechas, SIGEVA y documentación: https://www.cic.gba.gob.ar/convocatorias/becas-bonaerenses-de-investigacion-bbi27/
3. Bases y condiciones BBI27 (PDF, 10 páginas): https://www.cic.gba.gob.ar/wp-content/uploads/2026/11/BBI27-Becas-Bonaerenses-Bases.docx-1.pdf

## Registros y archivos

- Catálogo PBA: `data/pba-investment-opportunities.json`.
- Registro añadido: `cic-becas-bonaerenses-investigacion-bbi27-2026`.
- Conteo actualizado: 128 → 129 oportunidades.
- Página: `investment-finder/index.html`.
- Exportación: `assets/investment-export.js`, nueva columna «Fuentes complementarias» con validación HTTPS.
- Prueba: `tests/pba-bonaerense-research-scholarships.test.js`.
- Workflow: `.github/workflows/static.yml`, nuevo paso de prueba BBI27.
- Prueba de regresión ajustada: `tests/pba-boletin-14533-procurement.test.js`, separa la fecha de actualización del catálogo (30/11) de la fecha de verificación de esa edición oficial (29/11).

## Experiencia de búsqueda y exportación

- La búsqueda ahora incluye períodos, fechas de vigencia, relevancia territorial y etiquetas/URLs de fuentes complementarias.
- La etiqueta de enlaces secundarios se generalizó a «Fuentes complementarias».
- La exportación CSV de la ficha BBI27 incorpora las dos fuentes secundarias oficiales, además de la fuente principal.
- No se modificaron los filtros de cobertura municipal ni los conteos de municipios.

## Validación, SHA y Pages

- PR #77: registro BBI27, exportación y prueba específica.
- PR #78: búsqueda por período, vigencia y fuentes complementarias.
- PR #79: acotación del test CSV al registro BBI27.
- PR #80: actualización del fixture del Boletín Oficial 30370 sin alterar su fecha real de verificación.
- SHA funcional final de `main`: `858bf150046847334c05a29423f3d9c51637a9a9`.
- Workflow `Deploy static content to Pages`: https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46447943363
- Job `validate` (ID `141950293501`): success.
- Job `deploy` (ID `141950574733`): success.
- Paso exacto `Deploy to GitHub Pages`: success.
- Artefacto `github-pages`: generado, 2.094.920 bytes.
- URL objetivo: https://leandrocuellarok-netizen.github.io/mapafederal/investment-finder/
- Verificación independiente HTTP/CDN: no disponible en esta ejecución. Se confirma el job de despliegue y el artefacto, pero no se certifica el HTML servido por CDN.

## Pruebas y correcciones de CI

- El primer intento falló porque el test buscó «SIGEVA» en campos que el filtro todavía no indexaba. Se amplió la búsqueda a período, vigencia, relevancia y fuentes secundarias.
- El segundo intento reveló 27 registros preexistentes sin campo `name` al intentar exportar el catálogo completo. El test BBI27 se limitó a exportar el registro nuevo y sus fuentes; la brecha histórica quedó registrada y no se inventaron títulos.
- El tercer intento detectó un fixture que equiparaba `updatedAt` del catálogo con la fecha de verificación del Boletín Oficial. Se separaron ambas fechas y se actualizó el conteo esperado a 129.
- Ejecución final #46447943363: todos los pasos de validación exitosos; despliegue Pages exitoso.
- La prueba de cobertura municipal, la prueba BOPBA 30370, la sintaxis JavaScript inline, el test BBI27 y el resto del workflow pasaron.

## Brechas pendientes

1. Hay 27 registros históricos del catálogo PBA sin campo `name`. La exportación de todos los registros puede fallar cuando alguno de ellos queda incluido. No se completaron con títulos inferidos; requieren revisión individual contra su fuente oficial.
2. El monto del estipendio BBI27 no quedó verificado con una tabla específica y actualizada; permanece sin informar.
3. La distribución de las 24 becas por universidad y municipio no está publicada en las fuentes consultadas; no se infiere.
4. La respuesta HTTP/CDN de GitHub Pages no pudo comprobarse independientemente, aunque Actions confirmó artefacto y despliegue.

## Límites de actuación

No se contactaron personas, no se enviaron mensajes, no se completaron formularios y no se realizaron inscripciones. No se modificó `nodos-estrategicos/` ni se reanudó o alteró la automatización nacional pausada.
