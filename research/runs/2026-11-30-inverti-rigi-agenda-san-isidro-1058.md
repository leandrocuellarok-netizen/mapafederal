# Invertí en Argentina — Agenda oficial y pipeline sectorial RIGI

- Fecha y hora ART: 30/11/2026, 10:58.
- Sección principal: `nodos-estrategicos/` (Invertí en Argentina).
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD de `main` inspeccionado antes de escribir: `0379dfbbbdbc450189f56d715384f4430f65faee`.
- Rama de trabajo: `automation/inverti-rigi-agenda-2026-11-30`.
- SHA funcional de la rama: `93ea13e1f35ac29a31a773b0a4292d2e6dfc47ec` (último cambio de código antes de esta actualización de bitácora).
- PR #76: https://github.com/leandrocuellarok-netizen/mapafederal/pull/76 (integrada mediante squash).

## Cobertura y registros

Se actualizó la segunda Ronda de Negocios RIGI, prevista para el 02/12/2026:

- Sede confirmada: Hipódromo de San Isidro, Provincia de Buenos Aires.
- Acreditaciones: 08:00–09:30.
- Jornada: 08:00–18:00.
- Reuniones B2B: 10:00–18:00.
- La agenda oficial no informa su fecha de publicación; se registra la consulta del 30/11/2026 sin inventar fecha de emisión.
- El portal oficial consultado el 30/11 informa cerrada la inscripción de proveedores y compradores; la categoría participante admite inscripción hasta el 30/11 inclusive. No se publica hora exacta de cierre.

Se ampliaron las métricas sectoriales que el Ministerio comunicó el 11/11/2026:

- 14 proyectos RIGI aprobados: 11 de Oil & Gas y 3 de energía.
- Inversión comunicada para los aprobados: USD 49.000 millones en Oil & Gas y USD 706 millones en energía.
- 13 proyectos en evaluación: 11 de Oil & Gas y 2 de energía.
- Inversión comunicada para los proyectos en evaluación: USD 117.436 millones en Oil & Gas y USD 458 millones en energía.

Los conteos y montos de proyectos corresponden al anuncio del 11/11/2026, no a un padrón actualizado al 30/11. Los montos son inversión informada, no desembolsos ni ejecución material. Los 60 compradores y más de 2.000 proveedoras siguen siendo cifras anunciadas, no asistencia confirmada.

## Fuentes primarias

1. Ministerio de Economía, anuncio del 11/11/2026: https://www.argentina.gob.ar/noticias/ya-esta-abierta-la-inscripcion-para-la-segunda-ronda-de-negocios-rigi-con-foco-en
2. Argentina.gob.ar, agenda oficial consultada el 30/11/2026: https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/agenda-ronda-de-negocios-rigi-san-isidro-buenos-aires
3. Argentina.gob.ar, portal de la Ronda RIGI consultado el 30/11/2026: https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/ronda-de-negocios-rigi

## Archivos

- `data/rigi-supplier-ecosystem-2026.json`: sede, agenda, fuente con fecha de publicación no informada, estado de inscripción y seis métricas sectoriales adicionales.
- `assets/rigi-supplier-ecosystem.js`: validación de horarios y fuente de agenda; render de sede, agenda y fecha de publicación no informada.
- `nodos-estrategicos/index.html`: estilos responsive para el bloque de agenda.
- `assets/i18n.js`: traducciones al inglés de sede, agenda y métricas nuevas.
- `tests/rigi-supplier-ecosystem.test.js`: pruebas ampliadas para los 17 indicadores, cinco fuentes, horarios, sede, enlaces, traducciones y fechas.
- `research/runs/2026-11-30-inverti-rigi-agenda-san-isidro-1058.md`: esta bitácora.

No se modificaron los catálogos de oportunidades, nodos ni perfiles provinciales. IA Finder y los módulos ajenos permanecen intactos.

## Validaciones previas

- JSON: parseo correcto.
- 3 secciones, 17 métricas y 5 fuentes.
- IDs de secciones, métricas y fuentes únicos.
- Las 17 métricas están asignadas a una sección y vinculadas a fuentes existentes.
- URLs de fuentes únicas y HTTPS; URL de registro separada.
- Fecha de consulta y fechas de publicación controladas; la agenda admite publicación no informada solo con `publicationDateStatus: not_disclosed`.
- JavaScript del módulo RIGI: sintaxis comprobada.
- Catálogo de traducciones: sintaxis comprobada y nuevas claves sin duplicados.
- Script inline de la página: sintaxis comprobada.
- Prevalidación del módulo: el validador se ejecutó sobre el catálogo y el render se probó con fechas simuladas 30/11 y 03/12; los estados pasan de “Fecha límite hoy” a “Plazo finalizado” y de “Próximo encuentro” a “Fecha programada transcurrida; resultado no verificado”.
- Sintaxis del módulo RIGI, catálogo i18n, test y script inline de la página: comprobada.
- El test Node completo queda pendiente del workflow de GitHub Actions.

## Workflow y GitHub Pages

Workflow inspeccionado: `.github/workflows/static.yml`.

- Trigger: push a `main` y `workflow_dispatch`; no se dispara en la rama de trabajo.
- Job `validate`: incluye el paso `Test RIGI supplier ecosystem and event provenance`, que ejecuta `node --check assets/rigi-supplier-ecosystem.js` y `node tests/rigi-supplier-ecosystem.test.js`.
- Job `deploy`: depende de `validate`; ejecuta `Setup Pages`, `Upload artifact` y `Deploy to GitHub Pages`.
- Commit integrado en `main`: `ff10a13560d5f4a989abc63f16d4a306df2252b1`.
- Workflow #967 / run ID `46435755125`: `validate` completado con `success`; `Test RIGI supplier ecosystem and event provenance` completado con `success`; `deploy` completado con `success`.
- Pages: `Setup Pages`, `Upload artifact` y `Deploy to GitHub Pages` completados con `success`. Artefacto `github-pages`, ID `15385843776`, 2.092.527 bytes, no expirado.
- Estado del workflow: completado correctamente. La comprobación HTTP independiente de la URL pública no estuvo disponible desde este entorno; por eso se confirma el despliegue de GitHub Actions, pero no el renderizado servido por CDN.
- Comprobación HTTP independiente de la página pública: no disponible desde este entorno; no se afirma renderizado CDN sin una respuesta verificable.

## Brechas y siguiente paso

- La agenda oficial consultada no informa fecha de publicación.
- El portal no informa hora exacta de cierre de la categoría participante del 30/11.
- No se publican asistentes confirmados ni nómina individual de las 60 empresas compradoras en la fuente consultada.
- Las cifras de proyectos y montos RIGI son un corte del anuncio del 11/11/2026; no se extrapolan como situación actual al 30/11.
- No se infiere adjudicación, contratación, desembolso ni avance físico a partir de los montos informados.

La automatización anterior de mapa nacional permanece pausada e intacta.
