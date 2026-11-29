# IA Finder Bs. As. — BOPBA edición 30370

- Fecha y hora: 2026-11-29 15:00 ART.
- Repositorio: `leandrocuellarok-netizen/mapafederal`, rama `main`.
- HEAD observado antes de escribir: `4693c2506bb32a5823e42843c535cdc9bee7898c`.
- Commit de datos y bitácora inicial: `e98d987128edab5f784826c29bae1bbaf94a7ff7`.
- Commit de ajuste de prueba de dependencia: `528829de0752290465c949ee58a6629d514eb917`.
- Foco de esta ejecución: IA Finder Bs. As.; Invertí en Argentina quedó sin cambios.
- Fuente principal: Boletín Oficial de la Provincia de Buenos Aires, edición 30370, 27/11/2026: https://boletinoficial.gba.gob.ar/secciones/14533/ver

## Cobertura y registros incorporados

Se agregaron tres llamados distintos, sin duplicar IDs ni inferir fechas límite ausentes:

1. OPISU — Licitación Pública 1/2027, construcción de espacio polideportivo en Salliqueló. Presupuesto oficial ARS 802.914.181,03; ofertas hasta el 14/12/2026 a las 14:00; apertura a las 15:00. Clasificación: sección Sexta. Estado: abierto según el aviso.
2. Municipalidad de Escobar — LP 70/2026, materiales para mantenimiento de alumbrado. Presupuesto oficial ARS 976.664.912,36 IVA incluido; apertura 16/12/2026. El aviso no expresa por separado el cierre de ofertas; estado: disponibilidad no confirmada. Clasificación: Primera.
3. Municipalidad de Almirante Brown — LP 59/2026, mantenimiento de CCTV y red de comunicaciones híbrida. Presupuesto oficial máximo ARS 1.161.000.000; apertura 17/12/2026. El aviso no expresa por separado el cierre de ofertas; estado: disponibilidad no confirmada. Clasificación: Tercera.

El catálogo pasa de 98 a 101 oportunidades. Se mantienen 135 municipios y ocho secciones electorales. Los tres registros comparten la URL de la misma edición oficial, porque los avisos aparecen en una única publicación; sus IDs y datos de contratación son independientes.

## Archivos y validación

- `data/pba-investment-opportunities.json`: tres altas, actualización de corte y nota de tratamiento conservador de vigencias.
- `tests/pba-boletin-14533-procurement.test.js`: test de IDs, campos, fuente, fechas, montos, estado y correspondencia municipio/sección.
- `.github/workflows/static.yml`: incorporación del nuevo test al job `validate`.
- `data/events.json`: corrección mínima de dependencia de publicación. El validador global bloqueaba Pages porque la 2.ª Semana de IA (25–27/11) seguía marcada como próxima. Se la marca `completed` por cierre de la ventana programada, aclarando expresamente que no se infieren asistencia, resultados ni acuerdos.
- Catálogos JSON parseados y comprobados antes de escribir; 101 registros, 101 IDs únicos y tres nuevas clasificaciones territoriales cotejadas contra el directorio oficial de 135 municipios y ocho secciones. El workflow confirmó la validación integral.

## GitHub Actions y Pages

- Ejecución previa del commit `4693c2506bb32a5823e42843c535cdc9bee7898c`: run 46292504633, job `validate` falló en `Validate geographic and editorial JSON` por el evento vencido; `deploy` fue omitido.
- Workflow exacto: `.github/workflows/static.yml` — `Deploy static content to Pages`.
- Run 46293572276, asociado a `528829de0752290465c949ee58a6629d514eb917`: `validate` SUCCESS y `deploy` SUCCESS. El nuevo test `Test Buenos Aires Official Gazette edition 30370 opportunities` pasó; también pasaron las pruebas de JSON, JavaScript, filtros PBA, exportación CSV, SEO/GEO y el resto de la suite.
- El job `Deploy to GitHub Pages` terminó SUCCESS; el log de `actions/deploy-pages@v5` informó `Reported success!` y evaluó el entorno `https://leandrocuellarok-netizen.github.io/mapafederal/`.
- La lectura HTTP directa de `/investment-finder/` y `/nodos-estrategicos/` no estuvo disponible desde esta sesión. Por eso se confirma el despliegue de Pages por el job, pero no se afirma una comprobación externa de renderizado/HTTP de ambas rutas.

## Brechas

- Intendentes y signos políticos de los 135 municipios siguen pendientes de verificación oficial individual; no se completan por inferencia.
- En LP 70/2026 de Escobar y LP 59/2026 de Almirante Brown falta en el aviso el plazo expreso de presentación de ofertas; se mantiene estado desconocido y `validUntil: null`.
- No se verificaron pliegos completos, elegibilidad de oferentes, adjudicaciones, contratos ni ejecución de los tres llamados.
- No se modifica Invertí en Argentina en esta ejecución.
