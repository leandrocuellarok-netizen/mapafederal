# IA Finder Bs. As. — licitación de agua potable en Alberti

- Inicio de ejecución: 2026-12-01 03:56 ART.
- Sección principal: `investment-finder/`; `nodos-estrategicos/` permanece sin cambios.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD de `main` inspeccionado antes de escribir: `99270e081d6a3347a1a3de760155314fb30d9251`.
- Últimos commits revisados: `99270e0` (documentación del panel INDEC), `86b5639` (panel de valor, precios y cantidades), `a4ead3b` (bitácora de evidencia industrial municipal), `f72cdcf` (corrección de nota/validador) y `ad0f3d9` (catálogo industrial).
- Archivos funcionales: `data/pba-investment-opportunities.json`; prueba `tests/pba-alberti-water-tender.test.js`; workflow `.github/workflows/static.yml`.
- Catálogo previo: esquema v1, 133 registros y 133 IDs únicos; sin registro del proceso `1003-0019-LPU26` en el catálogo PBA ni en el catálogo maestro.
- Mejora: un nuevo registro verificado para la Licitación Pública 57/2026 del Ministerio de Infraestructura y Servicios Públicos PBA, proceso `1003-0019-LPU26`, expediente `EX-2025-20223062-GDEBA-DPTLMIYSPGP`.
- Alcance: obra provincial localizada en Alberti; sección electoral Cuarta, distrito 002. La clasificación se contrastó con `data/pba-territories.json`.
- Presupuesto oficial base: ARS 4.668.836.455,90. La Resolución 293/2026 desglosa partidas adicionales que llevan el total presupuestario informado a ARS 5.322.473.559,73; el registro mantiene separado el presupuesto base del total con adicionales, sin presentarlo como adjudicado ni ejecutado.
- Objeto técnico: planta potabilizadora de agua de pozo sobre calle Belgrano, con operación municipal y producción mínima prevista de 200 m³/h.
- Cronograma verificado: visita programada 30/11/2026 11:00 (fecha transcurrida; no se verificó acta ni asistentes); consultas hasta 02/12/2026 16:00; ofertas hasta 14/12/2026 16:00; apertura 15/12/2026 12:00. Plazo previsto 540 días; anticipo previsto 5% sujeto a garantía; pliego gratuito.
- Estado: llamado publicado; la ficha del Ministerio indica “Con Fecha (Apertura)”. No se afirma adjudicación, contrato firmado ni inicio de obra.
- Fuentes primarias consultadas el 01/12/2026:
  - Ministerio de Infraestructura PBA, ficha oficial de Licitación Pública 57/2026: https://www.minfra.gba.gob.ar/licitacionesV2/bidding/show/1204/
  - Boletín Oficial PBA, edición 30364 del 18/11/2026, aviso en página 66: https://boletinoficial.gba.gob.ar/secciones/14517/descargar#page=66
  - SINDMA, Resolución 293/2026: https://normas.gba.gob.ar/ar-b/resolucion/2026/293/635674
  - Boletín Oficial PBA, Resolución 293-SSRHMIYSPGP-2026: https://boletinoficial.gba.gob.ar/secciones/14508/ver#page=6
- Conteo posterior previsto: 134 oportunidades; no se incrementa la cobertura municipal del panel, porque el contrato es de alcance provincial aunque su localización se filtre por Alberti.
- Pruebas añadidas: esquema y conteo; ID y proceso únicos; ausencia en el catálogo maestro; código/sección electoral; fechas y estados; monto base vs. total con adicionales; fuentes HTTPS únicas dentro de la ficha; filtros por sección, municipio, alcance, etapa, disponibilidad, verificación, búsqueda y localidad; exportación CSV con fuente y período.
- Brechas explícitas: no se verificaron acta/asistentes de visita, respuestas a consultas, oferentes, acta de apertura, adjudicación, contrato, subcontratos, avance físico ni elegibilidad de proveedores. Los requisitos completos deben comprobarse en el pliego oficial.
- Archivos fuera de alcance: ninguno; no se modificó `nodos-estrategicos/`, `data/pba-territories.json`, otras páginas ni módulos.
- Workflow exacto: `.github/workflows/static.yml`, `Deploy static content to Pages`; se añadió la prueba específica al job `validate`. La ejecución funcional y el job de Pages se completarán y documentarán tras integrar el cambio.
- Pages previo: último run de `main` inspeccionado, [46589433493](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46589433493), con jobs `validate=success` y `deploy=success`. La URL pública del submódulo no pudo recuperarse con el verificador HTTP en esta ejecución; no se afirma comprobación independiente del HTML servido.
- Automatización anterior del mapa nacional: permanece pausada, sin reanudación ni cambios de alcance.

