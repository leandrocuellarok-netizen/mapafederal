# Bitácora — Invertí en Argentina: composición exportadora provincial OPEX 2025

- Fecha y hora ART: 2026-11-30 00:13
- Sección principal: `nodos-estrategicos/`
- HEAD previo: `8d05817afcc648d4cc17d1fa8599a788f35a3ef0`
- PR: [#58](https://github.com/leandrocuellarok-netizen/mapafederal/pull/58), integrado mediante squash.
- Commit funcional en main: `64d77989bc8ade8802510c96669736ab96a41a41`

## Cobertura incorporada

- 24 jurisdicciones existentes, sin altas ni duplicaciones.
- 4 grandes rubros por jurisdicción: PP, MOA, MOI y CyE.
- 96 valores sectoriales en millones de USD, redondeados según el informe OPEX 2025.
- Página de referencia del cuadro provincial para cada jurisdicción (páginas 6 a 22 del informe).
- Se preservaron los totales, variaciones interanuales y participaciones nacionales existentes.

## Fuentes primarias

- INDEC, *Origen provincial de las exportaciones. Bienes. Año 2025*, publicado el 10/03/2026: https://www.indec.gob.ar/uploads/informesdeprensa/opex_03_26929F77A2CA.pdf
- INDEC, página de OPEX y calendario de publicación: https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-2-79

## Archivos modificados

- `data/provincial-profiles.json`: desglose por rubro, página de fuente, metodología y verificación fechada.
- `nodos-estrategicos/index.html`: filtro por rubro predominante, barras apiladas accesibles, ficha Markdown y exportación CSV con desglose y procedencia.
- `tests/opex-regional-2026.test.js`: controles para las 24 jurisdicciones, los 96 valores, páginas fuente, filtro y exportaciones.

## Pruebas y validaciones

- JSON parseado.
- 24 jurisdicciones únicas y 24 URLs de fichas complementarias únicas.
- Cuatro valores numéricos no negativos por jurisdicción.
- Suma de rubros conciliada con el total provincial dentro de ±1 millón USD, diferencia atribuible al redondeo de la publicación.
- Páginas de fuente verificadas entre 6 y 22.
- Sintaxis de los scripts inline y del test comprobada antes del commit.
- Workflow: `.github/workflows/static.yml`, ejecución [#933](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46345670506).
- Job `validate`: SUCCESS, incluido el test OPEX ampliado y la comprobación de JavaScript inline.
- Job `deploy`: SUCCESS; paso `Deploy to GitHub Pages`: SUCCESS.
- GitHub Actions confirmó el despliegue del artefacto de Pages. La comprobación HTTP independiente de la URL publicada no estuvo disponible desde este entorno.

## Brechas y límites

- El informe OPEX del primer semestre de 2026, publicado el 02/09/2026, ofrece en su página pública tasas de variación para cinco regiones; no se incorporaron valores absolutos provinciales 2026 sin poder cotejar la tabla provincial completa en una fuente primaria accesible.
- El corte provincial completo que se muestra en estas fichas continúa siendo el año 2025. El INDEC informa como próxima publicación OPEX el 09/03/2027 para el período anual 2026.
- Los rubros están redondeados a millones de USD; algunos subtotales pueden diferir del total provincial por redondeo.
- Las exportaciones de bienes no equivalen al PBG, al empleo, al tamaño total del mercado ni a una recomendación de inversión.
- No se modificaron el catálogo de oportunidades, el directorio de nodos, IA Finder Bs. As. ni la automatización nacional pausada.
