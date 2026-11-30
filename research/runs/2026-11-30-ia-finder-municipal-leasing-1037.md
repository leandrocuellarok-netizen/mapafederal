# IA Finder — Línea Municipios 2026 / Provincia Leasing

- Fecha y hora ART: 30/11/2026, 10:28–10:37.
- Sección principal: `investment-finder/` (IA Finder Bs. As.).
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD inspeccionado antes de escribir: `33d5180a3ddff924f248632fecd27cbb4e6b4290`.
- HEAD funcional integrado: `865c065352f4532768900f662bad3a0303b42464`.
- PR: [#75 integrado](https://github.com/leandrocuellarok-netizen/mapafederal/pull/75).

## Cobertura y registros

Se incorporó una ficha independiente de la Línea Municipios 2026 de Provincia Leasing:

- 13 municipios nombrados en la comunicación oficial del 28/09/2026.
- 7 secciones electorales representadas, con correspondencia contrastada contra el directorio territorial de 135 municipios.
- Monto agregado anunciado: ARS 7.855 millones (ARS 7.855.000.000).
- Destinos publicados: maquinaria; equipamiento de salud y seguridad; vehículos; bienes para obra pública; servicios urbanos.
- El importe se conserva como agregado. No se distribuye ni se imputa por municipio.
- La ficha registra convenios firmados, pero la ejecución permanece como no verificada.

Municipios y sección electoral:
- Adolfo Gonzales Chaves — Sexta.
- Alberti — Cuarta.
- Bolívar — Séptima.
- Coronel Pringles — Sexta.
- Las Flores — Quinta.
- Malvinas Argentinas — Primera.
- Magdalena — Tercera.
- Marcos Paz — Primera.
- Monte Hermoso — Sexta.
- Pergamino — Segunda.
- Roque Pérez — Séptima.
- Tres Arroyos — Sexta.
- Villarino — Sexta.

La nómina refleja los municipios nombrados en esa comunicación; no se presenta como padrón exhaustivo de todos los beneficiarios de la Línea Municipios 2026.

## Fuentes primarias

1. Provincia de Buenos Aires, comunicación del 28/09/2026: [Kicillof y Cuattromo firmaron convenios con municipios para la compra de bienes de capital](https://gba.gob.ar/comunicacion_publica/gacetillas/kicillof_y_cuattromo_firmaron_convenios_con_municipios_para_la_7). Consultada el 30/11/2026.
2. Junta Electoral PBA, Boletín Oficial del 09/04/2025, distritos y secciones electorales: https://boletinoficial.gba.gob.ar/secciones/13411/ver. Referencia ya incorporada en `data/pba-territories.json`; verificada en ese catálogo el 25/11/2026.
3. Datos Abiertos PBA, IDEBA / IGN, secciones electorales: https://catalogo.datos.gba.gob.ar/sl/dataset/secciones-electorales. Referencia ya incorporada en `data/pba-territories.json`; verificada en ese catálogo el 25/11/2026.

## Archivos

- `data/pba-municipal-leasing-2026.json` — nuevo catálogo, 13 registros, fuentes, secciones y cautelas.
- `assets/pba-municipal-leasing.js` — validación, filtro por municipio/sección, tabla y exportación CSV con protección contra inyección de fórmulas.
- `investment-finder/index.html` — panel responsive, controles accesibles y fuentes.
- `tests/pba-municipal-leasing.test.js` — prueba de datos, secciones, filtros, estados, CSV, fuentes e IDs HTML.
- `data/ai-modules.json` — capacidad documentada y próxima brecha de IA Finder.
- `.github/workflows/static.yml` — ejecución del nuevo test en el job de validación.

Se corrigieron dos colisiones preexistentes de identificadores HTML de bloques de estilos en la misma página para que los IDs queden únicos. No se modificó el contenido funcional de esos módulos.

## Validaciones

- JSON: parseo correcto.
- 13 IDs de registros y nombres municipales únicos.
- URLs de fuentes únicas y HTTPS.
- Fechas ISO y publicación/verificación consistentes.
- Secciones electorales contrastadas con `data/pba-territories.json` (135 municipios, 8 secciones).
- Búsqueda municipal y filtro por sección probados.
- Exportación CSV probada; celdas potencialmente ejecutables se neutralizan.
- Sintaxis del módulo JavaScript y scripts inline de la página: correcta.
- IDs HTML de la página: únicos.
- Catálogo bonaerense de oportunidades: permanece en 128 registros; el leasing se mantiene en un catálogo separado y no se duplicó como oportunidad o licitación.
- No se añadieron importes individuales, bienes, pagos, entregas ni estados operativos sin evidencia.

## Integración, workflow y Pages

- PR #75 integrado por squash.
- SHA funcional: `865c065352f4532768900f662bad3a0303b42464`.
- Workflow [#965](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46430090894), run ID `46430090894`: completado con éxito.
- Job `validate`: éxito (ID `141887226345`); incluido el paso “Test IA Finder municipal leasing agreements 2026”.
- Job `deploy`: éxito (ID `141887426853`); `Setup Pages`, `Upload artifact` y `Deploy to GitHub Pages` completados.
- Artefacto `github-pages`: ID `15384422603`, SHA-256 `6b190deb934a3192e182ed0116096db956e66dfcccea401b2c037fb879587d7d`.
- GitHub Actions confirma la ejecución exitosa del despliegue. La consulta HTTP independiente a la URL pública de IA Finder no estuvo disponible desde este entorno; por eso no se certifica el renderizado servido por CDN.

## Brechas y siguiente paso

- Obtener convenios, órdenes de compra, actas de recepción y documentación de ejecución para individualizar montos o bienes solo cuando exista respaldo municipal/oficial.
- La misma comunicación informa microcréditos a emprendedores en ocho municipios, pero su párrafo de convenios identifica seis municipios. Ese componente se excluyó hasta obtener una nómina oficial completa.
- La firma de convenios no prueba pago, entrega, recepción definitiva ni uso operativo.
- La próxima prioridad de la rotación es `nodos-estrategicos/` (Invertí en Argentina).

La automatización anterior de mapa nacional permanece pausada e intacta.
