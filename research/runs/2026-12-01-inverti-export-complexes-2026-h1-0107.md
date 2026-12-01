# Bitácora — Invertí en Argentina: complejos exportadores del primer semestre de 2026

- Fecha y hora ART: 2026-12-01 01:07
- Foco principal: \`nodos-estrategicos/\`
- HEAD previo de \`main\`: \`8925d42c6371556cd354a094f8aed503ab642865\`
- Rama de trabajo: \`automation/inverti-export-complexes-2026-h1-0107\`
- PR: pendiente de creación e integración.
- Commit funcional: pendiente.
- Workflow de validación y Pages: pendiente de ejecución tras integrar.
- Estado de Pages: pendiente de verificación HTTP independiente.

## Mejora incorporada

Nuevo panel nacional de complejos exportadores del INDEC para el primer semestre de 2026.

- 37 complejos numerados, con exportaciones en millones de USD y variación interanual.
- Participación publicada por INDEC para los diez principales; participación derivada y marcada con \`≈\` para los otros 27.
- IHH y cantidad de destinos para los diez principales, según cuadro 2.
- Tres categorías agregadas se conservan separadas y no se suman al conteo de 37.
- Filtros por texto y agrupación funcional, orden por monto, crecimiento o caída, y exportación CSV con trazabilidad.
- KPIs nacionales: USD 49.511 millones de exportaciones, 93,6% cubierto por complejos, 78,4% explicado por los diez principales y variación interanual de 24,6%.

## Fuentes primarias

- INDEC, *Complejos exportadores. Primer semestre de 2026*, publicado el 26/08/2026; Informe Técnico Vol. 10, n.º 51; Comercio exterior Vol. 10, n.º 4.
- Página oficial de Comercio exterior: https://www.indec.gob.ar/indec/web/Nivel3-Tema-3-2
- Archivo bibliográfico oficial: https://biblioteca.indec.gob.ar/bases/minde/complejos_08_26.pdf
- Cuadros oficiales XLS: https://www.indec.gob.ar/ftp/cuadros/economia/complejos_cuadros_26_08_26.xls
- Contexto OPEX provincial, sin atribución de complejos a provincias: https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-2-79

El informe fue consultado en una reproducción del documento del INDEC; los enlaces de la interfaz y de la exportación apuntan a los repositorios y cuadros oficiales del organismo.

## Archivos modificados

- \`data/export-complexes-2026-h1.json\`: catálogo nacional, 37 complejos, 3 categorías agregadas, métricas y procedencia.
- \`assets/export-complexes.js\`: validación, filtros y serialización CSV.
- \`nodos-estrategicos/index.html\`: panel responsive, KPIs, tabla filtrable, fuentes y exportación.
- \`tests/export-complexes-2026-h1.test.js\`: pruebas de esquema, IDs, URLs, fechas, ranking, HHI, filtros, exportación y UI.
- \`.github/workflows/static.yml\`: paso CI dedicado al nuevo catálogo.
- Este archivo de bitácora.

## Validaciones y límites

- Se preserva el alcance nacional del informe; no se distribuyen valores por provincia.
- Los datos del primer semestre de 2026 son provisorios y los montos están redondeados a millones de USD.
- Las participaciones derivadas se marcan explícitamente y no se presentan como cifras publicadas por INDEC.
- Las categorías agregadas no inflan el conteo de 37 complejos.
- El IHH y la cantidad de destinos solo se muestran para los diez principales en esta vista.
- No se infieren rentabilidad, elegibilidad, contratos, inversión ejecutada ni oportunidades comerciales abiertas.
- IA Finder Bs. As. y la automatización pausada del mapa nacional permanecen intactos.

## Cierre técnico

- SHA funcional: pendiente.
- Workflow exacto: pendiente.
- Jobs \`validate\` y \`deploy\`: pendientes.
- Pages: pendiente de verificación independiente.
- Brechas: no existe desglose provincial de los complejos en este informe; los datos son provisorios; los detalles de concentración para los restantes complejos requieren ampliar el panel desde el informe completo.
