# Bitácora — Invertí en Argentina: vencimientos de licitaciones

- Fecha y hora de ejecución: 30/11/2026, 19:00 ART.
- Sección priorizada: `nodos-estrategicos/` — Investment Finder federal.
- HEAD inicial de `main`: `0090c8746f15c0f65aa5232162a374a9540e5f95`.
- HEAD final con datos y pruebas: `67e4369461eb01364da1c15dc49879043067fdea`.
- PR de datos: [#95](https://github.com/leandrocuellarok-netizen/mapafederal/pull/95). Correcciones de regresión: [#96](https://github.com/leandrocuellarok-netizen/mapafederal/pull/96), [#97](https://github.com/leandrocuellarok-netizen/mapafederal/pull/97) y [#98](https://github.com/leandrocuellarok-netizen/mapafederal/pull/98).

## Cambio principal

Se revalidaron tres licitaciones con fecha límite de recepción de ofertas el 30/11/2026. Al control de las 19:00 ART, las tres ventanas de presentación habían vencido y pasaron de `open` a `closed`:

1. Malvinas Argentinas — LP 50/2026, seis pórticos metálicos: recepción hasta las 11:00; apertura prevista a las 12:00.
2. Fuerza Aérea Argentina — LP 0140/2026, plataforma Cloud PBX: presentación y apertura electrónica a las 11:00.
3. Armada Argentina — LP 0541/2026, impermeabilización de la terraza del Hospital Naval Buenos Aires: presentación y apertura electrónica a las 10:00.

El cambio de estado se refiere exclusivamente al cierre del período de recepción de ofertas. Se conservó `stage=announced`: no se infirió evaluación, cantidad de oferentes, adjudicación, contrato ni ejecución. No se obtuvo el acta electrónica de COMPR.AR ni el acta de apertura municipal.

## Fuentes primarias consultadas

- Boletín Oficial de la Provincia de Buenos Aires, edición 30366, 20/11/2026, sección oficial, página 80: [LP 50/2026, segundo llamado](https://boletinoficial.gba.gob.ar/secciones/14523/descargar#page=80). Recepción hasta el 30/11/2026 a las 11:00; apertura a las 12:00.
- Boletín Oficial de la República Argentina, 18/11/2026: [Fuerza Aérea, LP 0140/2026](https://www.boletinoficial.gob.ar/detalleAviso/tercera/2420760/20261118). Presentación y apertura a las 11:00 del 30/11.
- Boletín Oficial de la República Argentina, 19/11/2026: [Armada, LP 0541/2026](https://www.boletinoficial.gov.ar/detalleAviso/tercera/2420816/20261119). Presentación y apertura a las 10:00 del 30/11.

## Catálogo y validaciones

- `data/investment-opportunities.json`: 183 registros, `schemaVersion=2`, 183 IDs únicos.
- Estados luego de la actualización: 113 `open`, 60 `unknown`, 10 `closed`.
- No quedan registros `open` con `validUntil <= 2026-11-30`.
- Los tres registros modificados tienen `verification.checkedAt=2026-11-30` y mantienen sus importes y jurisdicciones originales.
- El HTML y el exportador ya reconocen `closed`; el filtro y la etiqueta existentes se conservaron. No hizo falta modificar la interfaz ni sus estilos.
- Se detectaron 13 grupos preexistentes de `sourceUrl` repetidas entre registros, principalmente enlaces a ediciones o descargas de boletines que contienen varios avisos. No se añadieron URLs ni se alteraron esos vínculos compartidos en esta ejecución; queda pendiente normalizar enlaces a página/aviso individual cuando la fuente lo permita.
- Pruebas de regresión relevantes: `tests/boletin-14523-procurement.test.js` y `tests/boletin-36039-procurement.test.js`. Validación integral del catálogo, exportación, filtros y módulos completada por el workflow.

## Workflow y publicación

- Workflow: `.github/workflows/static.yml`.
- Ejecuciones iniciales con fallos de aserciones desactualizadas: [46523246026](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46523246026), [46523425567](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46523425567) y [46523600081](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46523600081). Se corrigieron las expectativas y expresiones de prueba, sin revertir el cierre temporal respaldado por las fuentes.
- Ejecución final: [46523731838](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46523731838) — validación `success`; job `deploy` `success`; paso `Deploy to GitHub Pages` `success`.
- SHA validado y desplegado: `67e4369461eb01364da1c15dc49879043067fdea`.
- La herramienta de lectura externa no pudo abrir directamente la URL pública de GitHub Pages; por eso se registra el éxito del job de despliegue, sin afirmar una comprobación HTTP independiente.

## Brechas y próxima prioridad

- Consultar las actas de apertura y los resultados oficiales de las tres contrataciones cuando estén disponibles; hasta entonces, mantener la etapa `announced`.
- Mejorar la unicidad de enlaces de fuente mediante anclas de página o avisos individuales verificables, sin romper la trazabilidad de las ediciones compartidas.
- Próxima ejecución: alternar el foco principal a `investment-finder/` (IA Finder Bs. As.), sin modificar otros módulos.
