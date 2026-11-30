# Invertí en Argentina — ecosistema proveedor RIGI

- Fecha y hora de ejecución: 2026-11-30 08:03 ART (America/Argentina/Buenos_Aires).
- Foco principal: `nodos-estrategicos/`.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD auditado antes de la mejora: `b33db588db23d139b211988a82b565860eb70164`.
- HEAD integrado de la mejora: `670d605bee63994f0cbe920d927e8964d1f98af4`.
- PR: [#70](https://github.com/leandrocuellarok-netizen/mapafederal/pull/70), integrado por squash.

## Auditoría inicial

Se revisaron `main`, commits recientes, `nodos-estrategicos/index.html`, `data/investment-opportunities.json`, `data/strategic-nodes.json`, `data/provincial-profiles.json`, el pulso ICA, el radar normativo RIGI, las pruebas y `.github/workflows/static.yml`.

Línea de base comprobada:
- 182 oportunidades documentadas en `investment-opportunities.json`, schemaVersion 2; IDs únicos.
- 128 nodos estratégicos.
- 24 perfiles jurisdiccionales.
- Los estados de disponibilidad y las etapas de los registros existentes se conservaron sin modificaciones.
- Último workflow previo: #947, con jobs `validate` y `deploy` exitosos.

## Mejora incorporada

Se creó un panel de contexto comercial del ecosistema proveedor RIGI, sin inflar el catálogo de oportunidades ni presentar métricas de evento como contratos disponibles.

Archivos:
- `data/rigi-supplier-ecosystem-2026.json`: 2 secciones, 9 métricas y 3 fuentes oficiales.
- `assets/rigi-supplier-ecosystem.js`: carga y renderizado seguro mediante nodos DOM; validación de IDs, fechas, relaciones fuente-métrica-sección y URLs HTTPS.
- `nodos-estrategicos/index.html`: panel responsive dentro de la sección Invertí.
- `assets/i18n.js`: traducciones ES/EN para el panel.
- `tests/rigi-supplier-ecosystem.test.js`: controles de contrato, duplicados, fechas, fuentes y cautelas.
- `.github/workflows/static.yml`: nuevo paso automatizado para ejecutar la prueba.

## Datos y alcance

La primera Ronda de Negocios RIGI se realizó en Rosario el 29/10/2026. La publicación oficial informó 43 proyectos estratégicos representados y alrededor de 2.000 PyMEs y proveedores participantes. Otra publicación oficial reprodujo declaraciones ministeriales sobre más de 2.500 PyMEs inscriptas, 2.100 reuniones organizadas, 50 rondas, 48 proyectos presentados al RIGI y 20 jurisdicciones con proveedores.

Una nota previa del 18/09/2026 informó más de 1.200 proveedores ofreciendo bienes y servicios a proyectos aprobados y que el 86% de lo invertido se destinaba a empresas nacionales. Ese porcentaje se conserva como declaración institucional; la publicación no detalla denominador ni metodología.

Fuentes primarias:
- [Argentina.gob.ar — balance de la primera Ronda RIGI, 29/10/2026](https://www.argentina.gob.ar/noticias/la-secretaria-general-de-la-presidencia-participo-de-la-primera-ronda-de-negocios-rigi)
- [Argentina.gob.ar — declaraciones del ministro de Economía, 29/10/2026](https://www.argentina.gob.ar/node/519484)
- [Argentina.gob.ar — anuncio previo de la ronda, 18/09/2026](https://www.argentina.gob.ar/noticias/la-primera-ronda-de-negocios-rigi-reunira-28-grandes-inversores-con-proveedores-de-todo-el-pais)

## Validación, commit y publicación

- Preflight: JSON válido; 9 métricas; 3 URLs HTTPS únicas; IDs únicos; fechas válidas; cada métrica enlazada a una fuente presente en su sección.
- Formato: aproximaciones y umbrales conservados (`≈ 2.000`, `> 2.500`, `> 1.200`); porcentaje mostrado como `86%`.
- Prueba específica: `Test RIGI supplier ecosystem and event provenance`, exitosa.
- Workflow #46405538175: [ejecución](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46405538175).
- Job `validate`: success.
- Job `deploy`: success; paso `Deploy to GitHub Pages`: success.
- La apertura HTTP independiente de GitHub Pages no estuvo disponible en el verificador externo; no se certifica renderizado desde CDN.

## Brechas pendientes

- Las fuentes no publican el listado nominal de las 20 jurisdicciones con proveedores; no se imputaron provincias.
- No se dispone aquí de la nómina completa de proyectos, empresas proveedoras, asistentes ni reuniones individuales.
- Las métricas de evento y las declaraciones ministeriales no acreditan contratos, adjudicaciones, órdenes de compra ni demanda abierta.
- El 86% no incluye metodología ni denominador en la nota consultada.
- Los 48 proyectos presentados no se trataron como proyectos aprobados.
- No se modificaron los 182 registros de oportunidades, los 128 nodos ni los 24 perfiles provinciales.

Próxima prioridad de la rotación: IA Finder Bs. As. La automatización nacional anterior permanece pausada y sin cambios.
