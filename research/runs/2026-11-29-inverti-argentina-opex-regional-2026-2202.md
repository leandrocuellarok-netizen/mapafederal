# Bitácora — Invertí en Argentina — Pulso regional OPEX 1S 2026

- Fecha y hora ART: 2026-11-29 22:02:05.
- Sección principal: Invertí en Argentina (`nodos-estrategicos/`).
- HEAD de entrada de `main`: `08377d169c957fb129976ad7387a850161ab4ac0`.
- Commits recientes revisados: `73b03cf2e84001e71c0c03dc579c95d743cea878` (caso Arriba Parques General Belgrano), `e4342adca72385aaa3d7f2867794e46a22411572` (IA Finder), `81136a6d0edd7e07838140d1d981825c5e9942e6` (documentación Midstream) y `9beab48a869c14404d4670bbb0b22403a20ef66d` (proyecto Midstream).
- Pull request integrado: [#56](https://github.com/leandrocuellarok-netizen/mapafederal/pull/56), squash merge.
- Commit funcional integrado: `08377d169c957fb129976ad7387a850161ab4ac0`.
- Rama: `automation/2026-11-29-opex-regional-2026-2156`.
- Comparación antes de la PR: 4 commits ahead, 0 behind; no se sobrescribieron cambios concurrentes.

## Cobertura y mejora incorporada

- Catálogo de nodos estratégicos: 128 registros, sin cambios.
- Catálogo nacional de oportunidades: 181 registros, sin cambios.
- Perfiles jurisdiccionales: 24 registros, conservados en período OPEX 2025.
- Nuevo corte estadístico regional: primer semestre de 2026, publicado por INDEC el 02/09/2026.
- Regiones y variación interanual de exportaciones de bienes:
  - Pampeana: +15,2%.
  - Patagonia: +51,7%.
  - Noroeste (NOA): +68,2%.
  - Cuyo: +14,1%.
  - Noreste (NEA): +14,6%.

El nuevo panel se presenta como contexto regional reciente, no como ranking provincial. No se infieren valores absolutos por provincia ni se extrapolan las tasas regionales a cada jurisdicción. Los 24 perfiles provinciales siguen mostrando el último corte homogéneo que fue cotejado en este repositorio: año 2025.

## Fuente primaria

1. [INDEC — Origen provincial de las exportaciones (OPEX)](https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-2-79), informe de bienes del primer semestre de 2026, publicado el 02/09/2026. La página oficial informa variaciones positivas en las cinco regiones y señala como próxima publicación el informe anual OPEX 2026 previsto para el 09/03/2027.

## Archivos modificados

1. `data/opex-regional-2026.json`: cinco variaciones regionales, período, publicación, fuente HTTPS, IDs únicos, estado de verificación y alcance explícito.
2. `nodos-estrategicos/index.html`: panel responsive con carga del catálogo, escape de texto, validación de URL HTTPS y metadatos visibles.
3. `tests/opex-regional-2026.test.js`: prueba de valores, cobertura regional, IDs, período, fuente, trazabilidad y conexión con el render.
4. `.github/workflows/static.yml`: integración del nuevo test en el job `validate`.
5. `research/runs/2026-11-29-inverti-argentina-opex-regional-2026-2202.md`: esta bitácora.

## Validaciones y GitHub Pages

- JSON del nuevo catálogo: parseado correctamente.
- Cinco regiones e IDs: únicos; tasas finitas y cotejadas.
- Fuente: HTTPS y dominio oficial `www.indec.gob.ar`.
- Período, fecha de publicación, fecha de verificación y alcance: presentes.
- HTML/JavaScript inline: el job completo de validación lo comprobó.
- Responsive: grilla de cinco columnas, tres en tablet y dos en móvil.
- Renderizado: escape HTML y validación HTTPS de la fuente.
- Test `tests/opex-regional-2026.test.js`: SUCCESS.
- Workflow exacto: `.github/workflows/static.yml` — `Deploy static content to Pages`.
- Run [#929 / 46332339960](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46332339960), para SHA `08377d169c957fb129976ad7387a850161ab4ac0`.
- Job `validate`: SUCCESS.
- Job `deploy`: SUCCESS.
- Paso `Deploy to GitHub Pages`: SUCCESS; `actions/deploy-pages@v5` informó `Reported success!` y creó el deployment para el SHA integrado.
- Entorno informado por Actions: https://leandrocuellarok-netizen.github.io/mapafederal/.

La apertura HTTP independiente de `/nodos-estrategicos/` y del JSON publicado no estuvo disponible en el navegador de verificación. Se confirma el éxito del job oficial de Pages, pero no se afirma una inspección externa independiente del renderizado.

## Brechas y cautelas

- En este ciclo se verificó el resumen regional oficial, no se pudo extraer/cotejar el cuadro provincial completo de OPEX 1S 2026. No se reemplazaron los 24 valores de 2025 por cifras provinciales tomadas de fuentes secundarias.
- No se incorporaron complejos exportadores ni destinos provinciales; requieren su propio contraste y período homogéneo.
- El dato 1S 2026 es un corte semestral cerrado, no una proyección ni un dato anual.
- Próxima referencia de actualización: informe anual OPEX 2026 previsto por INDEC para el 09/03/2027.
- No se modificaron módulos fuera de Invertí en Argentina, ni se alteró IA Finder Bs. As.
- La automatización nacional pausada permanece intacta; no fue reanudada ni se alteró su alcance.
