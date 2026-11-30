# Invertí en Argentina — FID y financiamiento de Argentina LNG

- Fecha y hora de ejecución: 30/11/2026, 17:11 ART.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD de entrada de `main`: `59ea11492f9c18e4609a75b5c4a02617765d260b`.
- Commits recientes revisados:
  - `59ea11492f9c18e4609a75b5c4a02617765d260b` — bitácora de la ejecución Berisso de IA Finder.
  - `002f32e0fc2990a9690c686c2323dca65ec88a0e` — ajuste de conteos de oportunidades bonaerenses.
  - `1a495c63346a226c2a9fc398aced701bceb30090` — corrección del helper de la prueba Berisso.
  - `69677ba5414b3c6c0cadcb2e0593cefd1ca99b3d` — incorporación del programa SerCA a Invertí.
- Foco principal: `nodos-estrategicos/` — Invertí en Argentina. La ejecución anterior había trabajado sobre IA Finder Bs. As.; se respeta la alternancia.
- HEAD final de datos e interfaz, antes de esta bitácora: `37c041e89de8718fee7bdd5d23763a61ffa7707d`.
- Inspección inicial: `nodos-estrategicos/index.html` (SHA `d8cd2b43de7c296f2e3988147c12bae563cbfc05`), `data/investment-opportunities.json` (SHA `8055493adea445de7866a7883291961e25f7eb7c`, schemaVersion 2, 183 registros), `data/strategic-nodes.json` (128 nodos), `data/provincial-profiles.json` (24 perfiles), `data/rigi-regulatory-updates.json` (3 registros), prueba Argentina LNG y workflow `.github/workflows/static.yml` (2042 líneas). Se inspeccionaron filtros, exportador CSV, validaciones y el job de Pages. La ejecución previa #998 había completado validate y deploy con éxito.
- Mejora principal: actualización de la ficha existente de Argentina LNG, sin duplicar registros ni modificar el monto de USD 50.750 millones en activos computables aprobado por la Resolución 2027/2026.

## Fuentes primarias verificadas

- Boletín Oficial de la República Argentina, Resolución 2027/2026, edición 36.040, publicada el 26/11/2026: https://www.boletinoficial.gob.ar/detalleAviso/primera/350818/20261126
- YPF S.A., comunicación regulatoria Form 6-K presentada el 30/11/2026 ante la SEC/CNV: https://www.sec.gov/Archives/edgar/data/904851/000155485526002449/MainDocument.htm
- Eni, anuncio de la Decisión Final de Inversión (FID), 30/11/2026: https://www.eni.com/en-IT/media/press-release/2026/11/pr-eni-ypf-xrg-announce-investment-argentina-lng.html
- Argentina.gob.ar, comunicación oficial sobre la firma de la FID, 30/11/2026: https://www.argentina.gob.ar/noticias/milei-encabezo-el-anuncio-de-inversion-del-proyecto-argentina-lng-marcara-un-antes-y-un

## Información documentada

- YPF informó a la CNV que MIDCO ARLNG I S.A. y UPCO ARLNG I S.A. aprobaron la FID el 27/11/2026. La comunicación se presentó el 30/11/2026.
- La FID habilita la ejecución de las inversiones previstas. No se registra como inicio físico de obra ni como certificación de avance.
- YPF estima el Ready for Start Up entre 2030 y 2031. El proyecto contempla dos unidades FLNG con capacidad agregada de 12 MTPA y una inversión estimada cercana a USD 50.750 millones.
- La participación informada por YPF es 36% para YPF, 32% para Eni y 32% para XRG.
- El cierre del financiamiento de largo plazo se prevé durante 2027. YPF informó cartas de alta confianza de bancos por hasta USD 4.500 millones para el tramo no cubierto por agencias de crédito a la exportación. También informó que busca una facilidad puente de USD 4.000 a 5.000 millones y que recibió cartas de alta confianza para esa facilidad.
- Las cartas de alta confianza no se contabilizan como crédito cerrado ni como desembolso. La facilidad puente sigue en búsqueda.
- La ficha conserva `stage=approved` por la aprobación RIGI/PEELP y `opportunityStatus=unknown`: la FID no publica una convocatoria abierta, adjudicación a proveedores ni capital disponible para terceros.
- Se añadieron hitos estructurados, estado financiero y enlaces complementarios visibles en la ficha. Los enlaces se validan con `safeUrl` y los textos se escapan antes de renderizarse.

## Cobertura y archivos

- Catálogo nacional de oportunidades: 183 registros, sin variación de conteo.
- Registro Argentina LNG: 1, sin duplicados; ID existente preservado.
- Nodos estratégicos: 128, sin cambios.
- Perfiles provinciales: 24, sin cambios.
- Archivos funcionales modificados:
  - `data/investment-opportunities.json`: fecha de verificación, FID, cronograma de puesta en marcha, financiación y fuentes.
  - `nodos-estrategicos/index.html`: render de hitos, estado financiero y fuentes complementarias con enlaces saneados.
  - `tests/argentina-lng-rigi-approval.test.js`: regresión de hito, financiación, fuentes, filtros y exportación.
- Esta bitácora se agrega en `research/runs/2026-11-30-inverti-argentina-lng-fid-1711.md`.
- No se modificaron IA Finder, el directorio de nodos, los perfiles provinciales ni módulos ajenos.

## Pruebas y publicación

- JSON parseable; `schemaVersion=2`; 183 registros; IDs únicos; Argentina LNG aparece una sola vez.
- URLs complementarias del registro únicas y HTTPS; fechas ISO y estado de oportunidad conservador.
- La prueba `tests/argentina-lng-rigi-approval.test.js` valida el hito FID, la financiación, la clasificación, las fuentes, los filtros y la exportación.
- `Check inline JavaScript syntax`: success.
- Workflow exacto: `Deploy static content to Pages`, `.github/workflows/static.yml`.
- PR #92 integró la actualización de datos e interfaz. PR #93 y PR #94 corrigieron dos aserciones textuales de la prueba; ambas correcciones quedaron integradas antes de la validación final.
- Workflow #1001: https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46503155021
  - SHA probado: `37c041e89de8718fee7bdd5d23763a61ffa7707d`.
  - Job `validate=success`; incluida la prueba Argentina LNG.
  - Job `deploy=success`; paso `Deploy to GitHub Pages=success`.
  - Artefacto `github-pages`, ID `15418747254`, tamaño 2.478.183 bytes.
  - GitHub Actions reportó éxito del despliegue y URL base: https://leandrocuellarok-netizen.github.io/mapafederal/
- Verificación HTTP independiente de la página específica: no completada; el navegador de esta ejecución no pudo acceder a la URL de GitHub Pages. Se confirma el éxito del job de despliegue, pero no se certifica por separado el render servido por CDN.

## Brechas y siguiente paso

- Pendiente de evidencia: inicio físico de obras, desembolsos, cierre financiero, contratos y adjudicaciones de proveedores, habilitaciones comerciales y disponibilidad de capital para terceros.
- El RFSU 2030-2031 es una previsión informada, no una fecha de operación ya alcanzada.
- La facilidad puente de USD 4.000 a 5.000 millones está en búsqueda; las cartas bancarias no equivalen a desembolsos.
- Próximo foco de la rotación: IA Finder Bs. As.
- La automatización anterior del mapa nacional permanece pausada e intacta.
