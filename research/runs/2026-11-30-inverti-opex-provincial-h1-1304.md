# Bitácora — Invertí en Argentina: OPEX provincial, primer semestre de 2026

- Inicio de ejecución: 30/11/2026 13:04:21 ART.
- Integración funcional: 30/11/2026 13:09:40 ART.
- Corrección de regresión y cierre de validación: 30/11/2026 13:11:49 ART.
- Sección principal: `nodos-estrategicos/` — Invertí en Argentina.
- Alcance: exclusivamente perfiles exportadores provinciales y dependencias de visualización/validación del panel federal OPEX.

## Cobertura incorporada

Se integraron los 24 registros jurisdiccionales del cuadro 1 del informe OPEX del INDEC para el primer semestre de 2026, agrupados en cinco regiones:

| Región | Jurisdicciones |
|---|---:|
| Pampeana | 6 |
| Patagonia | 5 |
| NOA | 6 |
| Cuyo | 3 |
| NEA | 4 |
| **Total** | **24** |

Cada registro incluye exportaciones de bienes en millones de USD FOB, variación interanual, participación nacional, participación regional, jurisdicción y referencia al cuadro fuente.

- Suma de las 24 jurisdicciones: USD 47.951 millones.
- Extranjero y plataforma continental: USD 919 millones.
- Indeterminado: USD 641 millones.
- Total país: USD 49.511 millones.
- Conciliación: 47.951 + 919 + 641 = 49.511.
- Mayor volumen provincial: Buenos Aires, USD 15.965 millones.
- Mayor variación interanual: Catamarca, +119,6%.
- Menor variación interanual: Formosa, -3,3%.

Los importes y variaciones están marcados como provisorios por el INDEC. La suma y los rankings se derivan del cuadro oficial; no se interpretan como PBG, inversión, empleo, rentabilidad ni atractivo inversor.

## Fuentes primarias

1. INDEC, *Origen provincial de las exportaciones. Bienes. Primer semestre de 2026*, publicado el 02/09/2026, cuadro 1, página impresa 4 de 28: https://biblioteca.indec.gob.ar/bases/minde/opex_09_26.pdf
2. Página temática OPEX del INDEC: https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-2-79

Verificación documental: 30/11/2026. Los 24 totales jurisdiccionales, variaciones, participaciones y conciliación fueron cotejados con el cuadro 1 del PDF.

## Archivos modificados

- `data/opex-provincial-2026-h1.json` — nuevo catálogo, 24 jurisdicciones, cinco regiones, estado provisional, períodos, fuentes y conciliación.
- `assets/opex-provincial-2026.js` — visor responsive, búsqueda, filtro regional, ordenamiento, resumen ejecutivo y exportación CSV con protección frente a fórmulas.
- `nodos-estrategicos/index.html` — integración del panel y aclaración de la diferencia entre el corte semestral 2026 y las composiciones anuales 2025.
- `tests/opex-provincial-2026-h1.test.js` — validación de esquema, cobertura, IDs, fechas, fuentes, conciliación, rankings y CSV.
- `.github/workflows/static.yml` — ejecución del nuevo test y comprobaciones de integración.
- `tests/opex-regional-2026.test.js` — actualización de una aserción anterior que suponía que el detalle individual solo existía para 2025; ahora verifica el panel provincial 2026.

No se modificaron IA Finder, el catálogo nacional de oportunidades, los 128 nodos existentes ni las 182 oportunidades registradas.

## Pruebas y correcciones

- Workflow #974, run ID `46458641446`, SHA funcional `44ade47878895cd8f1cb3a9c95e4bb6dac8ab96f`: falló en `Test OPEX regional first semester 2026` porque la prueba conservaba una aserción textual anterior (`No reemplaza los 24 perfiles provinciales`). El panel regional había sido actualizado para remitir a la nueva tabla provincial.
- PR #83: se actualizó la prueba de regresión para comprobar el nuevo texto y la existencia del panel y su módulo. No se alteraron los datos para ocultar el fallo.
- Workflow #975, run ID `46458876929`, SHA final de validación `198422ada2df9c8f434c8e18bd8420c814c57fe7`: `validate` exitoso y `deploy` exitoso.
- Test `Test OPEX regional first semester 2026`: aprobado.
- Test `Test OPEX provincial first semester 2026`: aprobado.
- `node --check assets/opex-provincial-2026.js`: ejecutado dentro del workflow.
- Validación JSON, IDs únicos, 24 jurisdicciones, cinco regiones, fechas, URLs HTTPS oficiales y conciliación: aprobadas.
- Exportación CSV y protección contra fórmulas: aprobadas.

## Git y GitHub Pages

- PR #82: https://github.com/leandrocuellarok-netizen/mapafederal/pull/82
- PR #83: https://github.com/leandrocuellarok-netizen/mapafederal/pull/83
- Commit funcional integrado: `44ade47878895cd8f1cb3a9c95e4bb6dac8ab96f`.
- Commit de corrección de prueba: `198422ada2df9c8f434c8e18bd8420c814c57fe7`.
- HEAD de `main` al cierre de la validación: `198422ada2df9c8f434c8e18bd8420c814c57fe7`.
- Workflow exacto: `.github/workflows/static.yml`, SHA `efc19e237ed35c1f7bf49d652e92a3c9603c1151`.
- Run #975: https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46458876929
- Job `validate`, ID `141989292640`: success.
- Job `deploy`, ID `141989492742`: success.
- Paso `Deploy to GitHub Pages`: success.
- Artefacto `github-pages`, ID `15397169439`, tamaño 2.102.410 bytes, no expirado.

GitHub Actions confirmó la generación del artefacto y la finalización exitosa del job de despliegue. La verificación HTTP independiente de `https://leandrocuellarok-netizen.github.io/mapafederal/nodos-estrategicos/` no pudo completarse: el navegador y la resolución DNS del entorno no accedieron al host. Por lo tanto, no se certifica el renderizado servido por CDN en esta ejecución.

## Brechas y próximos pasos

- El OPEX semestral 2026 aporta totales, variaciones y participaciones por provincia; no se incorporaron en este panel las canastas de productos ni los destinos específicos de cada jurisdicción.
- La composición por grandes rubros de las tarjetas existentes conserva el corte anual 2025 y está identificada como tal.
- Los valores del primer semestre de 2026 son provisorios; el INDEC anuncia el próximo OPEX anual 2026 para el 09/03/2027.
- No se infieren proyectos, contratos, inversión ejecutada ni oportunidades comerciales a partir de exportaciones.
- La automatización anterior del mapa nacional permanece pausada y no fue reanudada ni modificada.
