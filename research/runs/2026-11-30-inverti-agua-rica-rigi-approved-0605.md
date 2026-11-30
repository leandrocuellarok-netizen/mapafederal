# Bitácora — Invertí en Argentina: Agua Rica y etapas RIGI

- Fecha y hora ART: 2026-11-30 06:05
- Foco principal: `nodos-estrategicos/`
- HEAD previo de `main`: `67305c09ce15d58b3d54757f1a24be3d030c2838`
- Rama de trabajo: `automation/inverti-agua-rica-rigi-20261130-0605`
- PR [#65](https://github.com/leandrocuellarok-netizen/mapafederal/pull/65) integrado; correcciones de CI en PR [#66](https://github.com/leandrocuellarok-netizen/mapafederal/pull/66) y alineación del contador en PR [#67](https://github.com/leandrocuellarok-netizen/mapafederal/pull/67).

## Mejora incorporada

Se amplió el catálogo federal de proyectos con la aprobación RIGI de Agua Rica y se corrigió la clasificación normativa de Bajo del Choique–La Invernada.

### Agua Rica — Catamarca

- Nuevo registro único: `catamarca-agua-rica-minera-agua-rica-rigi-2026`.
- Resolución 1854/2026 del Ministerio de Economía, publicada el 27/10/2026.
- Adhesión al RIGI: 30/09/2026.
- Sector: minería; cobre, oro, plata y molibdeno.
- Inversión en activos computables declarada: USD 3.310.574.165.
- Inversión total declarada: USD 6.393.631.995.
- Construcción estimada: 01/11/2027; operación estimada: 01/10/2031.
- Producción media anual aproximada declarada: 160.000 toneladas de concentrado de cobre; vida útil prevista: 23 años.
- Plan de proveedores: 54% del monto previsto para pagos a proveedores, bienes y obras correspondería a proveedores locales, según la presentación de la empresa.

La ficha clasifica el proyecto como `approved` por su aprobación RIGI, pero mantiene `opportunityStatus: unknown`: la aprobación no acredita FID, desembolsos, obra iniciada, contratos ni una convocatoria abierta. El 54% es una previsión del plan, no compras efectivamente realizadas.

### Corrección de Bajo del Choique–La Invernada

La Resolución 1808/2026 fue sancionada el 15/10/2026 y publicada el 19/10/2026. El registro estaba clasificado como `announced` pese a que el resumen normativo oficial aprueba la adhesión al RIGI como PEELP. Se corrigió a `approved`, se agregó la etiqueta normativa y se actualizó la verificación al 30/11/2026. No se lo reclasificó como obra en construcción ni como operativo.

## Fuentes primarias

- Boletín Oficial, Resolución 1854/2026 — Agua Rica: https://www.boletinoficial.gob.ar/detalleAviso/primera/349616/20261027
- Boletín Oficial, Resolución 1808/2026 — Bajo del Choique–La Invernada: https://www.boletinoficial.gob.ar/detalleAviso/primera/349233/20261019
- Argentina.gob.ar, resumen oficial de la Resolución 1808/2026: https://www.argentina.gob.ar/normativa/nacional/norma-431356

## Archivos

- `data/investment-opportunities.json`: catálogo actualizado de 181 a 182 registros; sin IDs duplicados.
- `nodos-estrategicos/index.html`: contador visible actualizado a 182.
- `tests/agua-rica-rigi-approval.test.js`: prueba de aprobación, montos declarados, cronograma, proveedores, clasificación, filtro y exportación.
- `tests/midstream-gas-del-sur-rigi-approval.test.js`: conteo alineado a 182.
- `.github/workflows/static.yml`: prueba dedicada de Agua Rica y aserción del contador actualizada.
- `research/runs/2026-11-30-inverti-agua-rica-rigi-approved-0605.md`: esta bitácora.

## Validaciones y publicación

- JSON parseado; contrato `schemaVersion: 2` conservado.
- 182 oportunidades y 182 IDs únicos; 128 nodos y 24 perfiles provinciales sin cambios.
- Fuente oficial HTTPS, fechas ISO y jurisdicción Catamarca comprobadas.
- Etapa RIGI `approved` separada de disponibilidad `unknown`.
- PR #65: commit de integración `b9e008ea699f6363d4394c7643688fde44dfd46d`.
- PR #66: corrección de normalizador de búsqueda, commit `1aa9fa0978c4f34a411758fe063156e218d3de0d`.
- PR #67: contador y pruebas alineados a 182, commit final `b8bd626a19b26e4620349c535e83265090816e24`.
- Workflow final [#46388863716](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46388863716): job `validate` SUCCESS; job `deploy` SUCCESS; paso exacto `Deploy to GitHub Pages` SUCCESS.
- GitHub Actions confirmó la publicación del artefacto Pages. La comprobación HTTP independiente de la URL pública no estuvo disponible desde este entorno.

## Brechas

- La resolución recoge montos, producción, cronograma y proveedores declarados en el plan aprobado; no son resultados ejecutados.
- No se verificaron FID, desembolsos, avance de construcción, producción, contratos, adjudicaciones ni proveedores seleccionados.
- No se identificó una convocatoria abierta específica para proveedores de Agua Rica.
- No se modificaron los 128 nodos ni los 24 perfiles provinciales.
- IA Finder Bs. As. y la automatización nacional pausada permanecen intactos.

## Próxima prioridad

Alternar el foco a `investment-finder/` en la próxima ejecución horaria. La automatización nacional anterior continúa pausada.

## Incidencias de integración y correcciones

- Workflow inicial del commit de integración: [#46388226745](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46388226745). El test nuevo de búsqueda tenía un normalizador de prueba incorrecto; la consulta quedaba vacía y la prueba devolvía todos los proyectos aprobados. Se corrigió en el PR [#66](https://github.com/leandrocuellarok-netizen/mapafederal/pull/66).
- Segundo workflow: [#46388578731](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46388578731). El test específico de Agua Rica pasó; el test previo de Midstream detectó que aún esperaba 181 oportunidades. Se actualizó el contador visible, la aserción del workflow y el test de Midstream a 182, sin cambiar sus registros ni su clasificación.
- Ajuste final integrado en PR [#67](https://github.com/leandrocuellarok-netizen/mapafederal/pull/67). Workflow [#46388863716](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46388863716): `validate` SUCCESS, `deploy` SUCCESS y paso `Deploy to GitHub Pages` SUCCESS. La bitácora se cerró en el commit `77c98e7d38f7f5cc217ca11dbe356f4dd5c69318`; su workflow [#46389095418](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46389095418) también completó `validate` y `deploy` con SUCCESS. La comprobación HTTP independiente de la página pública siguió sin estar disponible.
