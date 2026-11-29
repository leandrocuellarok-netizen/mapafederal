# Bitácora — IA Finder Bs. As. — BOPBA edición 30370

- Fecha y hora ART: 2026-11-29 19:01
- Sección principal: IA Finder Bs. As. (`investment-finder/`)
- Alcance de esta ejecución: ampliación del catálogo bonaerense de compras y obras públicas con avisos del Boletín Oficial de la Provincia de Buenos Aires, edición 30370, sección 14533, publicada el 27/11/2026.
- HEAD de entrada de `main`: `9bde1fac9b6aaf195903c913f1745b38bfdb52bb`.
- SHA del merge incorporado a `main`: `1f10508d951c5b04bbf0083d0bd19f322599c2ab`.
- Pull request: [#53](https://github.com/leandrocuellarok-netizen/mapafederal/pull/53).
- Commit de datos en la rama de trabajo: `31b45d35dccc60198f545981efc1641aacea197e`.
- Commit de prueba en la rama de trabajo: `96f816c44ae7871152677a679cc585061386a96d`.

## Cobertura y registros

- Catálogo anterior: 101 oportunidades.
- Nuevas oportunidades incorporadas: 27.
- Catálogo final: 128 oportunidades, con `opportunityCount` sincronizado.
- Registros de la edición 30370 respaldados por la misma URL oficial: 31 (27 nuevos, 3 incorporados previamente y la actualización de trazabilidad de la LPI 1/2026 BID de Ruta Provincial 11).
- Municipios con nuevos registros: 16.
- Cobertura territorial de referencia preservada: 135 municipios y 8 secciones electorales.
- Nuevos registros con disponibilidad explícitamente abierta: 9.
- Nuevos registros con disponibilidad `unknown`: 18. No se infirió apertura cuando el aviso no define un cierre verificable o la ventana de pliegos todavía es futura.
- Se actualizaron los datos de la LPI 1/2026 BID de Ruta Provincial 11: la edición 30370 confirma recepción física hasta el 01/12/2026 a las 10:00 y apertura a las 10:30. Se conserva como antecedente la publicación de la edición 30368.

La tanda incluye infraestructura hídrica, agua y saneamiento, obras urbanas, transporte, salud, alimentación, seguridad, iluminación, vivienda, tecnología y servicios públicos. Entre los proyectos de mayor presupuesto publicado figuran la Presa de Regulación del Arroyo Pergamino (ARS 71.320.633.076,39) y la adecuación del Canal Llambías en Trenque Lauquen (ARS 1.662.633.216,79). Los importes son presupuestos oficiales publicados, no adjudicaciones ni gasto ejecutado.

## Fuentes

- [Boletín Oficial de la Provincia de Buenos Aires — edición 30370, sección 14533](https://boletinoficial.gba.gob.ar/secciones/14533/ver), páginas 106 a 116.
- Directorio territorial interno: `data/pba-territories.json`, utilizado para asignar municipios y secciones electorales. No se modificó en esta ejecución.

## Archivos modificados

1. `data/pba-investment-opportunities.json`: 27 registros nuevos, actualización de fuente y verificación de Ruta 11, contador sincronizado.
2. `tests/pba-boletin-14533-procurement.test.js`: cobertura de los 27 IDs, importes, estados, fechas, municipios, secciones y trazabilidad.
3. `research/runs/2026-11-29-bopba-30370-ia-finder-procurement-1901.md`: esta bitácora.

No se modificaron `nodos-estrategicos/`, catálogos nacionales ni módulos ajenos a IA Finder.

## Validaciones

- JSON del catálogo: parseo correcto.
- Conteo: 128 declarados y 128 registros reales.
- IDs: 128 únicos.
- Fechas, importes ARS, estados y jurisdicciones: validados.
- Correspondencia municipal y electoral: validada contra el padrón de 135 municipios y 8 secciones.
- URL oficial: HTTPS. La URL de la edición se comparte intencionalmente entre avisos del mismo ejemplar; los IDs de oportunidad son únicos.
- Prueba específica de BOPBA 30370: ejecutada en GitHub Actions con resultado SUCCESS.
- Filtros territoriales, catálogo industrial, exportación CSV, protección de fórmulas, manifiesto y validaciones generales: SUCCESS.
- Compilación y ejecución de la lógica de la prueba específica en un arnés JavaScript local de la sesión: SUCCESS.

## Workflow y Pages

- Workflow exacto: `.github/workflows/static.yml`.
- Nombre: `Deploy static content to Pages`.
- Ejecución: [run #923 / 46316540504](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46316540504).
- SHA probado: `1f10508d951c5b04bbf0083d0bd19f322599c2ab`.
- Job `validate`: SUCCESS.
- Job `deploy`: SUCCESS.
- La consulta directa de la página publicada mediante el navegador disponible no pudo obtener respuesta HTTP; por eso el resultado del job de Pages se registra como exitoso, pero el renderizado externo no se declara comprobado de forma independiente.

## Brechas y cautelas

- Dieciocho nuevas oportunidades conservan disponibilidad `unknown` por ausencia de una fecha límite verificable o porque el período de adquisición de pliegos aún no había comenzado.
- No se verificaron adjudicaciones, contratos firmados, desembolsos ni ejecución física de los proyectos.
- El aviso de Puerto Rosales localizado en la edición no se incorporó: la correspondencia del lugar con el directorio municipal y la sección electoral requiere reconciliación antes de asignarlo. No se inventó una jurisdicción.
- No se completaron nombres de intendentes ni signos políticos: no formaban parte de la evidencia de esta tanda.
- La automatización nacional pausada permanece intacta y no fue reanudada.
