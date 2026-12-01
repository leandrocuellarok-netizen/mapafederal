# IA Finder Bs. As. — BOPBA edición 30371: licitaciones municipales

- Fecha y hora de ejecución: 2026-12-01 06:04 ART (UTC−3).
- Sección principal: `investment-finder/` — IA Finder Bs. As.
- Alcance de cambios: catálogo bonaerense de oportunidades, pruebas y workflow de validación. Sin cambios en `nodos-estrategicos/` ni en otros módulos funcionales.
- HEAD inicial auditado: `4ead4076785da2aef092e1a24ccc2ae33785d908`.
- SHA funcional final validado: `d0dbe30b907d77fe6e72d4beb2ee3d58fa9acca7`.

## Cobertura y registros

Se revisó el catálogo existente de 134 oportunidades, el directorio territorial de 135 municipios y ocho secciones, la interfaz `investment-finder/index.html`, el exportador `assets/investment-export.js`, las pruebas relacionadas y `.github/workflows/static.yml`.

Se incorporaron dos registros nuevos y se actualizó una ficha existente:

1. La Matanza — Licitación Pública 147/2026: ampliación de un aula y dependencia en el Jardín de Infantes N.º 983, Rafael Castillo. Presupuesto oficial ARS 254.087.643,14; valor del pliego ARS 255.000; apertura 11/12/2026 a las 10:00.
2. Almirante Brown — Licitación Pública 58/2026: mantenimiento y soporte de alarmas con sirena de perifoneo y flash estroboscópico. Presupuesto oficial publicado hasta ARS 555.403.920; pliego ARS 555.403,92; retiro de pliegos hasta 14/12/2026 a las 13:30; apertura 17/12/2026 a las 10:00.
3. La Matanza — Licitación Pública 146/2026: se conservó el ID existente y se actualizó la verificación con la reiteración de la edición 30371, enlazando también el aviso inicial de la edición 30368. No se creó un duplicado.

La Licitación Pública 59/2026 de Almirante Brown ya estaba en el catálogo y se preservó sin duplicación.

- Catálogo PBA: 136 registros totales (antes: 134).
- Registros municipales: 105 (antes: 103).
- Cobertura municipal con al menos un registro: 37 de 135 municipios; 98 permanecen sin oportunidad documentada en este catálogo. La cobertura territorial no aumentó porque La Matanza y Almirante Brown ya tenían registros.

## Fuentes primarias

- [Boletín Oficial PBA, edición 30371, 30/11/2026 — La Matanza, página impresa 87](https://boletinoficial.gba.gob.ar/secciones/14536/descargar#page=90).
- [Boletín Oficial PBA, edición 30371, 30/11/2026 — Almirante Brown, página impresa 89](https://boletinoficial.gba.gob.ar/secciones/14536/descargar#page=92).
- [Boletín Oficial PBA, edición 30368 — aviso inicial de la LP 146/2026](https://boletinoficial.gba.gob.ar/secciones/14528/ver#page=39).

## Archivos

- `data/pba-investment-opportunities.json`: actualización de LP 146/2026 e incorporación de LP 147/2026 y LP 58/2026; `opportunityCount` actualizado a 136.
- `tests/pba-bopba-30371-municipal-procurement.test.js`: nuevo test de IDs, esquema, importes, fechas, trazabilidad, clasificación territorial, filtros y exportación.
- `tests/pba-municipal-coverage.test.js`: ajuste del conteo municipal de 103 a 105; los municipios cubiertos siguen siendo 37.
- `tests/pba-alberti-water-tender.test.js`, `tests/pba-berisso-digital-tender.test.js`, `tests/pba-san-isidro-concrete-tender.test.js`, `tests/pba-bonaerense-research-scholarships.test.js` y `tests/pba-boletin-14533-procurement.test.js`: actualización de aserciones de conteo de 134 a 136.
- `.github/workflows/static.yml`: incorporación del paso de prueba para BOPBA edición 30371.

## Validaciones y publicación

- JSON parseable; 136 registros y 136 IDs únicos.
- IDs nuevos no duplicados en el catálogo PBA ni en el catálogo maestro; la LP 146/2026 conserva su ID compartido existente.
- Jurisdicciones verificadas contra `data/pba-territories.json`: La Matanza (distrito 061) y Almirante Brown (distrito 003), ambas en Tercera Sección.
- Fechas ISO, estados y fuentes HTTPS comprobados.
- Filtros por municipio, sección, estado y verificación; exportación CSV con fuente y fecha de verificación.
- La primera ejecución del workflow falló porque `tests/pba-municipal-coverage.test.js` todavía esperaba 103 registros municipales. Se corrigió la aserción a 105; la cobertura de 37 municipios no se alteró.
- PR funcional: [#117](https://github.com/leandrocuellarok-netizen/mapafederal/pull/117).
- PR de corrección de cobertura: [#118](https://github.com/leandrocuellarok-netizen/mapafederal/pull/118).
- Workflow final: [46616310767](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46616310767).
- Job `validate`: success. Job `deploy`: success. Paso `Deploy to GitHub Pages`: success; el log de Pages informó `Reported success!`.
- Artefacto `github-pages` generado: 2.541.452 bytes.
- URL de entorno reportada por el workflow: https://leandrocuellarok-netizen.github.io/mapafederal/

## Brechas y límites de verificación

- Los avisos de LP 147/2026 y LP 58/2026 no especifican por separado el plazo límite de presentación de ofertas. Por eso `validUntil` permanece nulo y `opportunityStatus` se mantiene como `unknown`; no se infirió un cierre.
- No se revisaron los pliegos técnicos completos ni se verificaron requisitos de elegibilidad, oferentes, adjudicación, contrato o ejecución.
- La LP 146/2026 conserva el campo de vigencia existente hasta su fecha de apertura; la ficha aclara que el aviso no publica por separado el cierre de recepción de ofertas.
- GitHub Actions confirmó el despliegue de Pages y generó el artefacto, pero la consulta HTTP independiente del HTML público no estuvo disponible en esta ejecución.

## Alcance preservado

La automatización anterior del mapa nacional permanece pausada y sin cambios. No se contactaron personas, no se enviaron comunicaciones, no se completaron formularios ni se adquirieron datos.
