# IA Finder Bs. As. — Códigos oficiales de distrito y trazabilidad electoral

- Fecha y hora ART: 2026-12-01 00:01 (hora de inicio de la revisión; cierre y SHA se completarán tras el workflow).
- Sección: `investment-finder/` exclusivamente.
- HEAD inspeccionado antes de escribir: `eeabab32148c0735fb61cd4b08c5e679eb9f3557`.
- Foco: incorporar el código oficial de distrito en las 135 fichas municipales y mostrar las fuentes electorales en la ficha y el panel de trazabilidad.
- Cobertura: 135/135 municipios; 8 secciones; 135 códigos únicos; sin cambios en nombres de intendentes ni signos políticos.
- Fuentes primarias:
  - Boletín Oficial PBA, edición del 07/04/2025, tabla de secciones electorales, páginas impresas 52–55: https://boletinoficial.gba.gob.ar/secciones/13404/ver#page=55
  - Junta Electoral PBA, resolución de aprobación del escrutinio definitivo 2025, firmada el 26/09/2025: https://www.juntaelectoral.gba.gov.ar/docs/resolucion-aprueba-escrutinio-2025.pdf
  - Datos Abiertos PBA / IDEBA / IGN, ficha de secciones electorales: https://catalogo.datos.gba.gob.ar/dataset/secciones-electorales
- Registros: 135 fichas enriquecidas con `districtCode` y `electoralSourceIds`; no se agregaron oportunidades ni se alteraron conteos.
- Archivos: `data/pba-territories.json`, `investment-finder/index.html`, `tests/pba-municipal-coverage.test.js`.
- Pruebas previstas: códigos 001–135 únicos; correspondencia nombre-código; distribución por sección (24/15/19/19/27/22/8/1); Moreno 079/Primera; Escobar 035/Primera; La Plata 063/Capital; enlaces HTTPS y `noopener noreferrer`; renderizado de ficha; sanitización existente; compilación de JavaScript inline; pruebas de cobertura municipal, filtros y exportación existentes.
- Brecha: el recurso CSV IDEBA/IGN indica actualización en noviembre de 2026 (último cambio 04/11/2026), pero la descarga no estuvo disponible para cotejo fila por fila. La clasificación se verificó con la tabla oficial BOP 2025 y el escrutinio definitivo 2025; no se afirma auditoría del CSV 2026. Intendencias y signos políticos siguen pendientes de verificación independiente.
- SHA de cambios: pendiente de integración.
- Workflow / job de Pages: pendiente de ejecución en `main`.
- Pages: no se afirma despliegue hasta comprobar el job y la página publicada.
