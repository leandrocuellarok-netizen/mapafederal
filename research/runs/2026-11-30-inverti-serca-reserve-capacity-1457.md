# Invertí en Argentina — Servicio de Reserva de Confiabilidad Adicional (SerCA)

- Fecha y hora de ejecución: 30/11/2026, 14:57:52 ART.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD de entrada de `main`: `b466e9272557ca2960e5ecdc6369b6aa66ca5cd1`.
- Commits recientes revisados:
  - `b466e9272557ca2960e5ecdc6369b6aa66ca5cd1` — cierre de la ejecución Miramar/ArriBA Parques.
  - `c2683e6efcbc1fdc4564e833245b837ebfbb5194` — ficha industrial Miramar.
  - `d025b0123cbf12c1eb7ede0ba1984c5d85a30a05`, `5ad797a10935a7f562cb4b97e0542586a4a8afb9` y `662107dd5ffbe2309afcb974d5b9d007106550c7` — cambios previos de Foco Moreno, conservados sin modificación.
- Foco principal: `nodos-estrategicos/` — Invertí en Argentina.
- Inspección inicial: catálogo `data/investment-opportunities.json` (schemaVersion 2, 182 registros), directorio `data/strategic-nodes.json` (128 nodos), 24 perfiles provinciales, panel normativo RIGI, filtros, exportador CSV, pruebas y workflow `.github/workflows/static.yml`.
- Mejora: incorporación de SerCA como programa público nacional en estado `announced`, con disponibilidad `unknown` hasta que se publique una convocatoria específica.

## Fuentes primarias verificadas

- Boletín Oficial de la República Argentina, Secretaría de Energía, Resolución 325/2026, sancionada el 26/11/2026 y publicada el 27/11/2026: https://www.boletinoficial.gob.ar/detalleAviso/primera/350903/20261127
- Argentina.gob.ar, comunicación oficial del 27/11/2026: https://www.argentina.gob.ar/node/522651
- Argentina.gob.ar, texto original de la Resolución 325/2026: https://www.argentina.gob.ar/normativa/nacional/norma-432676/texto

## Información documentada

- La Resolución SE 325/2026 aprueba el Procedimiento de Gestión para incorporar el Servicio de Reserva de Confiabilidad Adicional (SerCA) y modifica la Resolución SE 400/2025.
- El artículo 11 actualizado contempla generación térmica, hidráulica, renovable y nuclear, además de unidades de almacenamiento BESS, con habilitación comercial posterior al 01/01/2025. El procedimiento admite proyectos térmicos, renovables, BESS y combinaciones; también contempla otras propuestas y promueve la admisibilidad hidráulica y nuclear.
- Cada convocatoria deberá determinar potencia firme objetivo, tecnologías, regiones, nodos de conexión, condiciones y requisitos.
- La referencia normativa de remuneración es USD 9.000/MW-mes disponible. Los acuerdos de servicio pueden extenderse hasta 15 años desde la habilitación comercial, según tecnología y convocatoria. La referencia de remuneración no se registra como monto de inversión.
- La nota oficial de Argentina.gob.ar describe convocatorias al menos cada seis meses; la resolución no fija esa periodicidad y deja la frecuencia a la autoridad convocante. La diferencia queda explicitada en la ficha.
- No se encontró en la resolución una primera convocatoria con potencia objetivo, región, nodo, requisitos ni plazo de presentación. Por ello, `opportunityStatus` permanece `unknown`; no se presenta como licitación abierta, proyecto aprobado ni contrato adjudicado.

## Cobertura y archivos

- Catálogo nacional de oportunidades: 182 → 183 registros (+1 programa público); IDs únicos.
- Programas públicos: 2 → 3.
- Nodos estratégicos: 128, sin cambios.
- Perfiles provinciales: 24, sin cambios.
- Archivos modificados:
  - `data/investment-opportunities.json`: ficha SerCA, fuente primaria, fuente complementaria, vigencia, estado, período y alcance de verificación.
  - `nodos-estrategicos/index.html`: contador estático 182 → 183; el contador dinámico sigue tomando el total desde el catálogo.
  - `tests/serca-energy-reserve-program.test.js`: nueva prueba de contrato, fechas, fuente, clasificación, filtros, exportación y estado no abierto.
  - `tests/agua-rica-rigi-approval.test.js` y `tests/midstream-gas-del-sur-rigi-approval.test.js`: aserciones de conteo alineadas a 183.
  - `.github/workflows/static.yml`: aserción del contador actualizada y nueva ejecución del test SerCA.
- No se modificaron IA Finder, el directorio de nodos, perfiles provinciales ni módulos ajenos.

## Pruebas y validación

- JSON parseable; schemaVersion 2 conservado; 183 registros; ID SerCA único y URL principal única.
- Fechas ISO, jurisdicción nacional sin provincia asignada, estado, etapa y campos requeridos validados.
- Filtros de alcance, sector, jurisdicción, etapa, disponibilidad y búsqueda comprobados.
- Exportación CSV: tipo `public_program`, fuente, fechas, período, estado `unknown` y monto vacío comprobados.
- JavaScript inline y contrato del exportador verificados.
- Workflow exacto: `Deploy static content to Pages`, `.github/workflows/static.yml`; dispara con `push` a `main` o `workflow_dispatch`. Job `validate`; job `deploy` depende de `validate`, usa `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3` y `actions/deploy-pages@v5` con entorno `github-pages`.
- PR [#86](https://github.com/leandrocuellarok-netizen/mapafederal/pull/86), integrada mediante squash.
- SHA funcional integrado en `main`: `69677ba5414b3c6c0cadcb2e0593cefd1ca99b3d`.
- Workflow #993: [run 46480307006](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46480307006), sobre el SHA funcional; `validate=success`, incluida la prueba `Test SerCA energy reserve capacity program`; `deploy=success`, con el paso `Deploy to GitHub Pages` en `success`.
- Artefacto Pages: `github-pages`, ID `15407008206`, 2.469.378 bytes.
- El repositorio informa `has_pages=true`; GitHub Actions confirma la carga del artefacto y el despliegue en el entorno `github-pages`.
- Verificación HTTP independiente: no completada. La consulta de la URL pública de Pages devolvió un error interno; por tanto, se confirma el despliegue de Actions y la generación del artefacto, pero no se certifica el renderizado servido por CDN.

## Brechas y siguiente paso

- Pendiente de publicación: primera convocatoria SerCA, potencia objetivo, tecnologías elegidas, regiones y nodos prioritarios, plazos, condiciones particulares y requisitos de conexión.
- Pendiente de evidencia: proyectos admitidos, ofertas recibidas, adjudicaciones, habilitación comercial, disponibilidad efectiva y remuneración liquidada.
- La referencia de USD 9.000/MW-mes no es un retorno garantizado ni un presupuesto de inversión.
- La próxima prioridad de la rotación es IA Finder Bs. As.
- La automatización anterior del mapa nacional permanece pausada e intacta.
