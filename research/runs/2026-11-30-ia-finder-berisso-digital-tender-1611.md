# IA Finder Bs. As. — Licitación digital de estaciones de bombeo en Berisso

- Fecha y hora de cierre de ejecución: 2026-11-30 16:11 ART
- Sección principal: `investment-finder/`
- HEAD inicial de `main`: `d4b8dfaf139cddd719de85ae3b55f2fe048f9d14`
- HEAD funcional de `main`: `002f32e0fc2990a9690c686c2323dca65ec88a0e`
- Estado: catálogo integrado; validación y despliegue de GitHub Pages confirmados por el workflow #997.

## Cobertura y registro incorporado

Se agregó un registro nuevo y no duplicado para la Licitación Pública bonaerense `1003-0017-LPU26`, procedimiento `55/2026`, expediente `EX-2026-18323459-GDEBA-DPTLMIYSPGP`.

- Municipio: Berisso.
- Sección electoral: Tercera (n.º 3), contrastada con `data/pba-territories.json`.
- Objeto: operación y mantenimiento de nueve estaciones de bombeo: Génova, Watzenborn, Barrio Universitario y seis estaciones del terraplén costero.
- Presupuesto oficial de obra: ARS 5.814.145.373.
- Conceptos adicionales aprobados en la Resolución 817/2026: ARS 58.141.453,73 para dirección e inspección y ARS 174.424.361,19 para reserva legal. Total presupuestario informado por la resolución: ARS 6.046.711.187,92. Se mantienen separados del presupuesto base de obra.
- Plazo previsto: 1.096 días corridos desde el acta de inicio.
- Anticipo financiero previsto: 5% del monto contractual, sujeto a garantía.
- Visita de obra: 27/11/2026 a las 10:00 (fecha transcurrida).
- Consultas: hasta 30/11/2026 a las 16:00 (plazo vencido al corte de verificación de esta ejecución).
- Presentación de ofertas: hasta 10/12/2026 a las 16:00.
- Apertura: 11/12/2026 a las 12:00, mediante PBA Contrataciones.
- Pliegos: consulta y descarga gratuita en el portal electrónico.
- Estado registrado: `announced` / `open` al corte de verificación; no se afirma adjudicación, contrato ni ejecución.

El proceso fue identificado por el Ministerio como su primer llamado de obra pública publicado mediante el sistema PBA Contrataciones. La ficha separa el cierre de consultas del cierre de presentación de ofertas para evitar presentar el trámite como totalmente vencido.

## Fuentes primarias verificadas el 30/11/2026

1. [Boletín Oficial PBA, edición 30362, 16/11/2026 — Licitación Pública 1003-0017-LPU26](https://boletinoficial.gba.gob.ar/secciones/14512/ver).
2. [Resolución 817-MIYSPGP-2026, Boletín Oficial PBA, edición 30358, 06/11/2026](https://boletinoficial.gba.gob.ar/secciones/14496/descargar).
3. [Ministerio de Infraestructura PBA — ficha de licitación 55/2026](https://www.minfra.gba.gob.ar/licitacionesV2/bidding/show/1202/).
4. [PBA Contrataciones — licitaciones de apertura próxima](https://pbacontrataciones.minfra.gba.gob.ar/ListarAperturaProxima.aspx).
5. [Ministerio de Infraestructura PBA — publicación del primer llamado 100% digital](https://gba.gob.ar/infraestructura/noticias/infraestructura_se_public%C3%B3_la_primera_licitaci%C3%B3n_100_digital).

## Registros y archivos

- Catálogo PBA: 129 → 130 oportunidades.
- IDs: 130/130 únicos.
- Duplicación en el catálogo maestro `data/investment-opportunities.json`: no detectada.
- Universo territorial preservado: 135 municipios en ocho secciones electorales.
- Archivos funcionales:
  - `data/pba-investment-opportunities.json`
  - `data/ai-modules.json`
  - `tests/pba-berisso-digital-tender.test.js`
  - `.github/workflows/static.yml`
- Pruebas históricas ajustadas por el nuevo total:
  - `tests/pba-bonaerense-research-scholarships.test.js`
  - `tests/pba-boletin-14533-procurement.test.js`

## Pruebas y correcciones

- Workflow #995: falló inicialmente porque la prueba nueva resolvía mal la ruta relativa de `assets/investment-export.js`. Corregido en PR #89.
- Workflow #996: la prueba de BBI27 detectó que dos pruebas históricas todavía esperaban 129 registros. Se actualizaron ambas expectativas a 130 en PR #90.
- Workflow #997: `validate` SUCCESS y `deploy` SUCCESS.
- La prueba específica de Berisso verificó catálogo, unicidad, cronograma, estado, fuentes HTTPS, sección Tercera, filtros y exportación CSV.
- También pasaron las pruebas de BBI27, Boletín 14533, cobertura municipal, filtros, catálogos industriales y demás pruebas incluidas en el workflow.

## GitHub Pages

- PR funcional #88: integrado.
- PR de corrección de ruta #89: integrado.
- PR de actualización de conteos #90: integrado.
- SHA funcional final: `002f32e0fc2990a9690c686c2323dca65ec88a0e`.
- Workflow [#997](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46492303952).
- Job `validate`: success.
- Job `deploy`: success.
- Artefacto `github-pages`: generado, 2.473.814 bytes.
- La acción `deploy-pages@v5` informó `Reported success!` y creó el deployment para el SHA funcional.
- URL de Pages informada por el entorno: https://leandrocuellarok-netizen.github.io/mapafederal/

La verificación HTTP independiente del CDN no pudo completarse desde este entorno: la apertura web devolvió un error interno y la resolución DNS externa no estuvo disponible en el contenedor. Por eso se confirma el resultado de despliegue reportado por GitHub Actions, pero no se certifica una comprobación independiente del HTML servido.

## Brechas y próximos hitos

- No se revisó íntegramente el pliego técnico ni sus anexos.
- No se verificaron oferentes, evaluación, adjudicación, contrato, desembolsos ni ejecución física.
- No se confirmó la elegibilidad de subcontratistas o proveedores indirectos.
- El próximo control documental es el acta de apertura del 11/12/2026; luego corresponde verificar adjudicación y contrato.
- Mantener separado el presupuesto oficial de obra del total presupuestario que incorpora dirección, inspección y reserva legal.
- No modificar la cobertura política municipal sin fuentes vigentes por municipio.
- La automatización anterior del mapa nacional permanece pausada y no fue modificada.

## Estado final

Mejora principal completada en IA Finder Bs. As. El registro queda visible mediante el catálogo existente, sus filtros territoriales y la exportación CSV; no se incorporó backend, IA conversacional ni predicción.
