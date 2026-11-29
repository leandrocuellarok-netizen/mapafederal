# IA Finder Bs. As. — Agrupamientos industriales y Arriba Parques

- Fecha y hora: 2026-11-29 17:01 ART.
- Repositorio: `leandrocuellarok-netizen/mapafederal`, rama `main`.
- HEAD previo a la mejora: `50df20e791f6fdd294f423df5d3a3163d0d7d754`.
- SHA de la mejora incorporada a `main`: `edd82035ca7cfc074a9be3ebb2766b6326aa985c`.
- Foco principal: IA Finder Bs. As. Invertí en Argentina no fue modificado.
- Estrategia de integración: cambios preparados en una rama de trabajo y fast-forward a `main` con `expected_sha`; no se sobrescribieron cambios concurrentes.

## Cobertura y hallazgo

Se incorporó una ficha de inteligencia industrial basada en la página oficial del Programa Arriba Parques, consultada el 29/11/2026:

- La página informa 202 agrupamientos industriales en 111 municipios.
- Desglose publicado: 95 con Decreto Provincial y 107 con Disposición Previa.
- Distribución territorial publicada: 60% en el interior y 40% en el AMBA.
- La página no indica la fecha del corte estadístico ni ofrece en ese apartado un padrón nominal por municipio.

Se preservó una discrepancia documental: la comunicación oficial del 28/08/2025 informó 204 agrupamientos, 100 con decreto y 104 con disposición previa. No se infieren altas, bajas ni cambios de habilitación a partir de la diferencia entre publicaciones. La interfaz identifica el origen y la fecha de consulta.

El catálogo Datos Abiertos PBA de agrupamientos aprobados por decreto declara último cambio el 20/05/2026, frecuencia anual y licencia Creative Commons Attribution 4.0. La vista previa del CSV no estuvo disponible durante la consulta. Por esa razón no se importaron registros individuales, no se inventaron nombres ni se asignaron agrupamientos a municipios.

## Programa Arriba Parques

La página oficial describe dos componentes:

- Obras: ANR con tope publicado de ARS 60.000.000 y financiación de hasta el 90% del proyecto; el municipio solicitante debe comprometer al menos el 10% de contraparte. El agrupamiento presenta su pedido ante el municipio y este administra, desembolsa y rinde los fondos.
- Asistencia técnica: financiación de hasta el 100% del proyecto de estudios. Incluye prefactibilidad, aptitud hidráulica y ambiental, planos de subdivisión y reglamentos de administración. Para esta línea, el municipio selecciona universidades del RUPAT.
- El programa excluye maquinaria y gastos corrientes u operativos. La ficha no lo presenta como subsidio directo a empresas ni como convocatoria abierta de contratación para proveedores.
- Disponibilidad: `unknown`. La página no informa fecha de cierre, saldo presupuestario ni ventanilla de postulación. El tope de ARS 60 millones se conserva como monto publicado, sin afirmar actualización normativa posterior.

## Archivos modificados

- `data/pba-industrial-intelligence.json`: nuevo conjunto estructurado con indicadores, programa, fuentes, períodos y límites de verificación.
- `investment-finder/index.html`: sustitución del indicador industrial anterior por la cifra publicada de 202; incorporación de desglose, discrepancia histórica, fuentes y ficha visual de Arriba Parques con estado de disponibilidad no confirmado.
- `data/ai-modules.json`: dependencia nueva del módulo IA Finder y próximo paso actualizado.
- `tests/pba-industrial-intelligence.test.js`: pruebas de cifras, consistencia, fuentes únicas HTTPS, estado, vigencia, condiciones del programa e interfaz.
- `.github/workflows/static.yml`: incorporación del test específico al job `validate`.

## Validaciones previas a CI

- JSON parseado correctamente.
- Total de agrupamientos consistente: 95 + 107 = 202.
- IDs y URLs de fuentes únicos; las cinco URLs son HTTPS.
- Fechas de publicación y actualización separadas de las fechas de consulta; se conserva `publishedAt: null` donde la fuente no publica fecha.
- Estado del programa `unknown`; no se inventan fechas de vigencia ni disponibilidad.
- Se verificaron en el HTML los identificadores de interfaz, el cargador del nuevo JSON y la eliminación de la cifra anterior 203.
- El diff contra el HEAD previo contiene exclusivamente los cinco archivos enumerados.

## Workflow y GitHub Pages

- Workflow exacto: `.github/workflows/static.yml`, nombre `Deploy static content to Pages`.
- Jobs definidos: `validate` y `deploy`; el test nuevo quedó incorporado al job `validate`.
- El estado del run asociado al SHA final y el resultado individual del job `deploy` no pudieron recuperarse desde las herramientas disponibles en esta ejecución. La consulta de estados combinados no devolvió registros y la consulta de runs por commit solo expuso ejecuciones disparadas por pull request. No se afirma CI exitoso.
- URLs objetivo: https://leandrocuellarok-netizen.github.io/mapafederal/investment-finder/ y https://leandrocuellarok-netizen.github.io/mapafederal/data/pba-industrial-intelligence.json
- La comprobación HTTP externa de ambas rutas no estuvo disponible. Publicación/renderizado quedan sin confirmar; no se afirma despliegue.

## Brechas pendientes

- Inspeccionar el CSV nominal cuando la vista previa o descarga esté disponible; validar nombres, municipios, tipo, decreto y estado antes de crear fichas individuales.
- Resolver la diferencia entre el conteo 202 de la página del programa consultada el 29/11/2026 y el conteo 204 de la comunicación del 28/08/2025, sin interpretar variaciones no explicadas.
- Obtener fecha oficial de corte estadístico de los 202 agrupamientos y confirmar si el tope nominal de ARS 60 millones fue actualizado por normativa posterior.
- Verificar convocatoria, saldo y ventanilla vigentes antes de marcar Arriba Parques como abierto.
- No se completaron autoridades ni signos políticos municipales por falta de evidencia vigente y específica en esta mejora.
- La cobertura territorial se mantiene en 135 municipios y ocho secciones; el catálogo bonaerense de oportunidades se mantiene en 101 registros, sin altas en esta ejecución.
