# Bitácora — Invertí en Argentina: índices de valor, precios y cantidades

- Fecha y hora ART: 2026-12-01 03:14:42.
- Sección: `nodos-estrategicos/` — Invertí en Argentina.
- Foco alternado: corresponde Invertí en Argentina; la ejecución anterior trabajó sobre IA Finder Bs. As.
- HEAD inicial de `main`: `a4ead3b506c1db6f7ff0a9f3ecfec0816adb4440`.
- PR: [#111](https://github.com/leandrocuellarok-netizen/mapafederal/pull/111), fusionado mediante squash.
- SHA funcional final: `86b56391434c776d088716fce960e55d633b5146`.

## Cobertura y fuente

Se amplió el pulso nacional del Intercambio Comercial Argentino (ICA) de octubre de 2026 con el Cuadro 5, página 9, del informe técnico del INDEC.

Fuente primaria: [INDEC — Intercambio comercial argentino. Bienes. Octubre de 2026](https://www.indec.gob.ar/uploads/informesdeprensa/ica_11_262BEEC7410A.pdf). Publicación: 2026-11-19. Consulta y verificación: 2026-12-01.

Se incorporaron:
- 4 rubros exportadores.
- 7 usos económicos de importación.
- 2 períodos comparables: octubre y acumulado enero-octubre de 2026.
- Índices de valor, precio y cantidad, expresados como variaciones interanuales.
- Variación del índice de términos del intercambio.

## Indicadores incorporados

| Grupo | Período | Valor | Precio | Cantidad |
|---|---|---:|---:|---:|
| Exportaciones | Octubre | +26,4% | +19,7% | +5,6% |
| Importaciones | Octubre | -6,7% | +12,8% | -17,3% |
| Exportaciones | Enero-octubre | +22,1% | +12,2% | +8,9% |
| Importaciones | Enero-octubre | -2,9% | +8,6% | -10,6% |

Términos del intercambio: +6,1% en octubre y +3,3% en enero-octubre.

El desglose sectorial reproduce los cuatro rubros exportadores y los siete usos de importación del Cuadro 5. Para “Resto de importaciones”, el INDEC no informa índices de precio ni cantidad: se registran como `null` y se muestran como “No publicado”; no se imputan valores.

## Archivos modificados

- `data/ica-national-pulse-2026.json`: datos, páginas de fuente, fecha de actualización y alcance de verificación.
- `nodos-estrategicos/index.html`: panel responsive, selector mensual/acumulado, resúmenes y tablas.
- `assets/i18n.js`: traducciones del panel y de las notas metodológicas.
- `tests/ica-national-pulse-2026.test.js`: validación de cifras, períodos, IDs, valores no publicados, trazabilidad, traducciones e integración.

No se modificaron IA Finder ni módulos ajenos a Invertí en Argentina.

## Pruebas y publicación

- JSON: parseado.
- IDs del desglose: únicos y alineados con los IDs del catálogo base.
- Nuevos IDs HTML: únicos.
- JavaScript inline, diccionario de traducciones y test: sintaxis validada.
- Prueba ejecutada en entorno aislado con los archivos del branch: aprobada.
- Workflow: [Deploy static content to Pages — run 46588932343](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46588932343), ejecución #1030, evento `push`, SHA `86b56391434c776d088716fce960e55d633b5146`.
- Job `validate`: éxito. Paso “Test national October 2026 trade pulse”: éxito.
- Job `deploy`: éxito. “Setup Pages”, “Upload artifact” y “Deploy to GitHub Pages”: éxito. Log final: `Reported success!`.
- URL de entorno informada por GitHub Pages: https://leandrocuellarok-netizen.github.io/mapafederal/.
- Artefacto Pages: ID `15458042347`. Se descargó e inspeccionó el artefacto publicado: `nodos-estrategicos/index.html` contiene el panel, el selector de períodos y el renderizador.

## Brechas y límites

- La lectura HTTP independiente de la URL pública no estuvo disponible en esta ejecución (el navegador devolvió error interno y el entorno de contenedor no resolvió DNS). Se confirma el éxito del job de Pages y la presencia del panel en el artefacto desplegado, pero no se certifica una lectura externa del CDN.
- Los índices son nacionales y no se asignan a provincias. Los perfiles provinciales OPEX siguen siendo la fuente para análisis territorial provincial.
- Los índices de valor, precio y cantidad son medidas distintas; no deben sumarse ni interpretarse como márgenes o rentabilidad.
- Se detectaron dos IDs duplicados preexistentes en otras zonas de la página (`regional-opex` y `provincial-opex-2026`). No se modificaron por no formar parte de esta mejora; los nuevos IDs del panel sí son únicos.
- La automatización anterior del mapa nacional permanece pausada y sin cambios.

## Próxima ejecución

Corresponde IA Finder Bs. As., alternando el foco principal.
