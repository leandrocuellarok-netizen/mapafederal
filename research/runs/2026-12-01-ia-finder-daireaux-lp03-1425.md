# IA Finder Bs. As. — Licitación Pública 03/2026 de Daireaux

- Fecha y hora de ejecución: 2026-12-01 14:25 ART.
- Sección principal: IA Finder Bs. As. (`investment-finder/`).
- Sección Invertí en Argentina (`nodos-estrategicos/`): inspeccionada; sin modificaciones.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD inicial auditado: `7ad6ecc5565503277d473388bd1ca1115070b7d6`.
- Workflow `46704668754`: `validate` detectó que el conteo de municipios sin localización debía bajar de 77 a 76; no se ejecutó `deploy`. Workflow de corrección `46704902592`: volvió a detectar tres aserciones agregadas heredadas (sumas de municipios cubiertos, localizados y sin localización) que aún esperaban los totales anteriores. Se alinean ahora con 44, 59 y 76, respectivamente; el job `deploy` tampoco se ejecutó en esa corrida. El resultado final de validación y Pages se documentará tras la integración.

## Hallazgo y registro

Se incorpora una oportunidad municipal nueva, no presente en el catálogo PBA ni en el catálogo maestro:

- ID: `daireaux-licitacion-03-2026-repavimentacion-avenida-julio-argentino-roca`.
- Procedimiento: Licitación Pública 03/2026, expediente 4022-18.255/2026.
- Objeto: repavimentación de avenida Julio Argentino Roca.
- Jurisdicción: Partido de Daireaux, Provincia de Buenos Aires.
- Clasificación electoral: distrito 032, Sección Sexta.
- Presupuesto estimado: ARS 412.117.600.
- Pliego: sin costo.
- Presentación de ofertas: 16/12/2026 hasta las 11:00.
- Apertura: 16/12/2026 a las 11:00, en el Palacio Municipal, Levalle 150.
- Estado documental: llamado anunciado y recepción futura según edicto oficial consultado el 01/12/2026.
- No se infieren tramo exacto, cantidades, requisitos técnicos, capacidad mínima, subcontratos, adjudicación ni ejecución.

## Fuentes primarias

1. [Municipalidad de Daireaux — edicto oficial, PDF](https://daireaux.gob.ar/wp-content/uploads/2026/11/REPAVIMENTACION-AVENIDA-JULIO-ARGENTINO-ROCA.pdf).
2. [Boletín Oficial PBA — edición 30369, 26/11/2026](https://boletinoficial.gba.gob.ar/secciones/14530/ver#page=135).
3. [Junta Electoral PBA — escrutinio definitivo 2025, distrito 032](https://www.juntaelectoral.gba.gov.ar/escrutinio-definitivo-2025/concejales_distri/2025032.pdf#page=1).

## Cobertura resultante

- Catálogo PBA: 154 oportunidades, 154 IDs únicos.
- Nuevo registro: 1; no existía en el catálogo maestro.
- Municipios con registros de alcance municipal: 44 de 135.
- Municipios sin registros de alcance municipal: 91.
- Municipios con registros territorialmente localizados de cualquier alcance: 59.
- Municipios con registros provinciales exclusivamente: 15.
- Municipios sin localización territorial: 76.
- Registros municipales: 122.
- Sección Sexta: 6 municipios con registros municipales; 7 con registros localizados de cualquier alcance; 1 con registros provinciales exclusivamente.

La cobertura representa registros documentados, no presencia o ausencia real de actividad económica u obras.

## Archivos modificados

- `data/pba-investment-opportunities.json`: ficha Daireaux y contador sincronizado.
- `data/ai-modules.json`: capacidad y próximo paso del módulo IA Finder.
- `tests/pba-daireaux-repaving-tender.test.js`: nueva prueba de fuentes, importes, fechas, clasificación, filtros y exportación.
- `tests/pba-municipal-coverage.test.js`: cobertura municipal y sección Sexta.
- `tests/pba-bahia-blanca-sendero-parque.test.js`, `tests/pba-general-alvarado-lp6-2026.test.js`, `tests/pba-salliquelo-opisu-polideportivo.test.js` y `tests/pba-bopba-30371-expansion.test.js`: conteo esperado actualizado de 153 a 154.
- `.github/workflows/static.yml`: ejecución de la nueva prueba.

No se modificó `nodos-estrategicos/`, otros módulos ni la automatización pausada del mapa nacional.

## Pruebas, SHA y publicación

- Validación JSON, esquema, IDs, conteo y clasificación territorial: aprobada por el workflow final.
- Pruebas funcionales de filtros, cobertura municipal, Daireaux, las licitaciones PBA existentes, exportación CSV y trazabilidad: aprobadas.
- Los workflows `46704668754` y `46704902592` fallaron en aserciones heredadas de cobertura (primero el conteo de municipios sin localización; luego las sumas agregadas de municipios cubiertos/localizados/sin localización). Se corrigieron de forma acotada en los PR #149 y #150.
- Workflow final `46705145827`: todos los pasos de `validate` y el job `deploy` terminaron en `success`.
- GitHub Pages: deployment exitoso según el job oficial; la lectura HTTP independiente de la subpágina no estuvo disponible.

## Integración y correcciones

- PR [#148](https://github.com/leandrocuellarok-netizen/mapafederal/pull/148): ficha, prueba y manifiesto integrados.
- PR [#149](https://github.com/leandrocuellarok-netizen/mapafederal/pull/149): corrección del total de municipios sin localización (76).
- PR [#150](https://github.com/leandrocuellarok-netizen/mapafederal/pull/150): corrección de las sumas agregadas (44 cubiertos, 59 localizados y 76 sin localización).
- SHA de la integración funcional: `e52425aec8ebb899c944eee384cc132ad32d7ab4`; SHA final al terminar las correcciones y la validación: `2cb823ddefcfeaf092f7ac08bc8685da5739f33a`.

## Brechas y seguimiento

- Obtener y revisar el pliego completo y las circulares antes de describir requisitos técnicos, cantidades o capacidad mínima.
- Tras el 16/12/2026, verificar acta de apertura, oferentes, evaluación, adjudicación, contrato e inicio de obra en fuentes oficiales.
- No inferir subcontratos ni presentar el presupuesto estimado como adjudicado o ejecutado.
