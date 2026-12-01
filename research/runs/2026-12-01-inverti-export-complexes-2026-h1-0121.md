# Bitácora — Invertí en Argentina: complejos exportadores 1S 2026

- Fecha/hora ART de la corrección: 2026-12-01 01:21.
- Sección principal: \`nodos-estrategicos/\`.
- HEAD previo a la corrección: \`14addba6c2ce9db5a1be7b7faf3afde228ea8bff\`.
- PR original: [#108](https://github.com/leandrocuellarok-netizen/mapafederal/pull/108), integrado con SHA \`14addba6c2ce9db5a1be7b7faf3afde228ea8bff\`.
- Incidencia: un commit posterior de la rama original se creó sobre el árbol base de \`main\`, por lo que el merge final conservó el panel y el test, pero no los archivos JSON, helper, workflow ni bitácora. El primer workflow \`46574928943\` terminó en éxito, pero no ejecutó la prueba específica ni certificó la carga del panel.
- Corrección: esta rama reincorpora el catálogo, el helper y el paso de validación faltantes; preserva la página y el test ya integrados.
- PR correctivo: pendiente.
- SHA correctivo: pendiente.
- Workflow de validación y Pages: pendiente.
- Comprobación HTTP de la página: pendiente.

## Cobertura y registros

- 37 complejos exportadores numerados del informe INDEC para el primer semestre de 2026.
- 3 categorías complementarias del cuadro 4, separadas del conteo de 37.
- Diez principales: participación oficial, IHH y cantidad de destinos según cuadros 1 y 2.
- Otros 27: monto y variación interanual del cuadro 4; participación derivada solo en la interfaz y marcada con \`≈\`.
- Totales de control: USD 49.511 millones exportados; complejos 93,6%; diez principales 78,4%; variación interanual 24,6%.
- Estado estadístico: provisorio. Montos redondeados a millones de USD.

## Fuentes primarias

- INDEC, *Complejos exportadores. Primer semestre de 2026*, 26/08/2026; Informe Técnico Vol. 10, n.º 51; Comercio exterior Vol. 10, n.º 4.
- Página oficial de Comercio exterior: https://www.indec.gob.ar/indec/web/Nivel3-Tema-3-2
- Archivo bibliográfico oficial: https://biblioteca.indec.gob.ar/bases/minde/complejos_08_26.pdf
- Cuadros oficiales XLS: https://www.indec.gob.ar/ftp/cuadros/economia/complejos_cuadros_26_08_26.xls
- Contexto OPEX: https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-2-79

Para lectura tabular se consultó una reproducción del informe del INDEC; los enlaces de la interfaz y del CSV conservan las referencias del organismo. No se atribuyen los complejos a provincias.

## Archivos de esta corrección

- \`data/export-complexes-2026-h1.json\`: catálogo nacional y metadatos de verificación.
- \`assets/export-complexes.js\`: contrato, validación, filtros y CSV seguro.
- \`.github/workflows/static.yml\`: prueba dedicada con \`node --check\` y \`node tests/export-complexes-2026-h1.test.js\`.
- \`nodos-estrategicos/index.html\` y \`tests/export-complexes-2026-h1.test.js\` ya integrados por PR #108; se preservan sin reescribir.
- Este archivo de bitácora.

## Pruebas requeridas

- JSON válido; 37 IDs únicos y 3 categorías separadas.
- Fechas ISO, URLs HTTPS únicas, fuente, período, alcance y estado provisorio.
- Ranking de los diez principales, HHI y destinos.
- Filtros por texto y agrupación; orden por monto, crecimiento y caída.
- CSV con metadatos de fuente y neutralización de fórmulas.
- Integración HTML, controles accesibles y JavaScript inline.
- Workflow: jobs \`validate\` y \`deploy\`; inspección del paso específico y del job de Pages.

## Límites

- El informe de complejos es nacional; no ofrece una distribución provincial automática.
- Las cifras de 2026 son provisorias.
- El IHH y la cantidad de destinos se muestran en el panel para los diez principales; el resto conserva el enlace al informe completo.
- No se infieren oportunidades comerciales abiertas, elegibilidad, rentabilidad ni contratos.
- IA Finder Bs. As. permanece intacto.
- La automatización anterior del mapa nacional continúa pausada y sin cambios.

## Cierre

- SHA funcional: pendiente.
- SHA de la corrección: pendiente.
- Workflow exacto y resultados: pendientes.
- Pages publicado y HTTP verificado: pendiente.
- Brecha principal: falta un desglose provincial oficial de complejos para el primer semestre de 2026.
