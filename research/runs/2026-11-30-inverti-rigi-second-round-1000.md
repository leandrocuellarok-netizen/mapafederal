# Bitácora — Invertí en Argentina: segunda Ronda RIGI y trazabilidad de obras

- Fecha y hora ART: 30/11/2026, 10:00:52 (inicio de ejecución).
- Sección principal: `nodos-estrategicos/`.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD inspeccionado antes de escribir: `63a3e622ce8297c02d968bf62b51aaa0256d58ad`.
- SHA funcional integrado: `51731dfff046278f8a11fd9ddf4e526975864a48` (PR #73).
- PR funcional: https://github.com/leandrocuellarok-netizen/mapafederal/pull/73

## Cobertura y cambios

1. Se agregó la segunda Ronda de Negocios RIGI, anunciada para el 02/12/2026, con sede todavía «a designar».
2. La convocatoria oficial anuncia 60 empresas compradoras y más de 2.000 proveedores. Son cifras anunciadas, no confirmación de asistencia, nóminas publicadas ni reuniones garantizadas.
3. Se separaron dos vías de participación:
   - Reuniones B2B: inscripción de compradores/proveedores cerrada el 16/11/2026.
   - Asistencia general como participante: fecha límite publicada 30/11/2026 inclusive; incluye charlas, paneles, networking y espacios institucionales, pero no reuniones B2B.
   - La fuente no publica hora exacta de cierre. El portal oficial fue consultado el 30/11/2026.
4. El panel quedó en 3 secciones, 11 métricas y 4 fuentes, con fechas, estado temporal, notas de alcance, traducciones y enlace al portal oficial.
5. Se corrigió Midstream de Gas del Sur: `stage=under_construction`, porque la Resolución 1976/2026 recoge que el cronograma del plan presentado por MGS declara inicio de construcción en mayo de 2026. La ficha atribuye expresamente el dato al plan aprobado y aclara que no equivale a inspección física independiente.
6. PGS conserva `under_construction`, pero su etiqueta y alcance también aclaran que el inicio de mayo de 2026 proviene del cronograma presentado, no de una inspección independiente.
7. Los estados de oportunidad de PGS y MGS permanecen `unknown`: la aprobación RIGI o el cronograma de obra no prueban contratos abiertos para terceros.

## Fuentes primarias consultadas

- Argentina.gob.ar, anuncio de la segunda Ronda RIGI, publicado 11/11/2026: https://www.argentina.gob.ar/noticias/ya-esta-abierta-la-inscripcion-para-la-segunda-ronda-de-negocios-rigi-con-foco-en
- Portal oficial de la ronda, estado de inscripción consultado 30/11/2026: https://www.argentina.gob.ar/economia/industria-comercio-y-pyme/ronda-de-negocios-rigi
- Boletín Oficial de la República Argentina, Resolución 1976/2026, MGS, publicada 13/11/2026: https://www.boletinoficial.gov.ar/detalleAviso/primera/350287/20261113
- Boletín Oficial de la República Argentina, Resolución 1977/2026, PGS, publicada 13/11/2026: https://www.boletinoficial.gov.ar/detalleAviso/primera/350288/20261113

## Archivos funcionales

- `data/rigi-supplier-ecosystem-2026.json`
- `assets/rigi-supplier-ecosystem.js`
- `nodos-estrategicos/index.html`
- `assets/i18n.js`
- `tests/rigi-supplier-ecosystem.test.js`
- `data/investment-opportunities.json`
- `tests/midstream-gas-del-sur-rigi-approval.test.js`
- `.github/workflows/static.yml`

## Registros y conteos

- Panel de proveedores RIGI: 3 secciones, 11 métricas, 4 fuentes.
- Catálogo federal de oportunidades: 182 registros; sin altas ni bajas en esta ejecución.
- IDs de oportunidades: únicos en el catálogo.
- Nodos estratégicos: 128, sin cambios.
- Perfiles provinciales: 24, sin cambios.
- No se duplicaron proyectos ni se inflaron conteos.

El catálogo federal conserva 13 grupos preexistentes de URLs de fuente compartidas por varias licitaciones distintas publicadas dentro de una misma sección/edición del Boletín Oficial. Los IDs y objetos son diferentes; no se fabricaron fragmentos de URL para aparentar unicidad. Queda como brecha obtener enlaces individualizados cuando el Boletín los exponga.

## Pruebas y validaciones

- JSON de ambos catálogos: parseo correcto.
- Panel RIGI: IDs de secciones/métricas/fuentes, vínculos métrica-fuente, fechas, secuencia de inscripción, HTTPS y URL de inscripción no duplicada: validados.
- JavaScript del panel, traducciones y scripts inline de la página: sintaxis comprobada.
- Render del panel: comprobado con DOM de prueba; se muestran estado del evento, cierres B2B/participante y enlace oficial.
- `tests/rigi-supplier-ecosystem.test.js`: ejecutado en harness de prevalidación; pasó después de corregir una frase de cautela para alinear la aserción.
- `tests/midstream-gas-del-sur-rigi-approval.test.js`: ejecutado en harness de prevalidación; pasó con filtro `under_construction`, fecha y alcance de verificación.
- Workflow `.github/workflows/static.yml`: inspeccionado. El job `validate` contiene ambas pruebas. El job `deploy` depende de `validate`, prepara Pages, sube el artefacto con `actions/upload-pages-artifact@v3` y despliega con `actions/deploy-pages@v5`.
- La validación local/harness no sustituye la ejecución oficial de GitHub Actions.

## Workflow y GitHub Pages

- PR #73 fue integrado; SHA funcional: `51731dfff046278f8a11fd9ddf4e526975864a48`.
- `get_commit_combined_status` no devolvió estados de commit.
- La consulta de ejecuciones disponible no expuso ejecuciones de tipo `push`; no se obtuvo ID de run ni detalle del job `deploy`.
- Verificación HTTP independiente de https://leandrocuellarok-netizen.github.io/mapafederal/nodos-estrategicos/ no disponible en esta ejecución.
- Estado de workflow/Pages: **no confirmado**. No se afirma despliegue exitoso ni renderizado público.

## Brechas pendientes

- La sede definitiva y la nómina de compradoras no estaban publicadas en la fuente consultada.
- La asistencia real y las reuniones efectivamente realizadas no están verificadas.
- La hora exacta del cierre de inscripción general no está publicada.
- El inicio de construcción de MGS y PGS es una declaración de cronograma incluida en el plan aprobado; no hay inspección física independiente ni avance porcentual verificado.
- No se verificaron contratos, adjudicaciones a proveedores, desembolsos ni oportunidades de capital para terceros.
- Las URLs compartidas de boletines oficiales requieren enlaces individualizados si el organismo los publica.

## Alcance preservado

No se modificó IA Finder Bs. As. ni módulos ajenos a Invertí en Argentina y sus dependencias de validación/traducción. La automatización nacional pausada no fue reanudada ni alterada.
