# IA Finder Bs. As. — cobertura municipal y territorial de oportunidades

- Fecha de trabajo: 2026-12-01, 06:32 ART (UTC−3).
- Integración funcional en `main`: 2026-12-01, 06:42 ART.
- Sección principal: `investment-finder/`.
- Alcance: mejorar la lectura de cobertura documental sin modificar el catálogo, los conteos de oportunidades ni otras secciones.
- HEAD inicial auditado: `ff8cdb7d6cd9cea42e4dccd37d900ad7fbcb2129`.
- HEAD funcional final de `main`: `ebb9c8c5b458db87f1952aa9f40771f96a980348`.

## Auditoría de entrada

Se inspeccionaron:
- `investment-finder/index.html`, su CSS, funciones de carga, filtros y renderizado de cobertura.
- `data/pba-investment-opportunities.json`: schemaVersion 1, 136 oportunidades, 105 de alcance municipal y 31 de alcance provincial.
- `data/pba-territories.json`: 135 municipios y ocho secciones electorales.
- `tests/pba-municipal-coverage.test.js`.
- `.github/workflows/static.yml`: workflow `Deploy static content to Pages`, jobs `validate` y `deploy`; el segundo depende del primero. El test de cobertura se ejecuta mediante `node tests/pba-municipal-coverage.test.js`.

Commits recientes revisados:
- `88c8542d8d2b79a5e1e1e685e281aca4324b92e8`: incorporación de licitaciones municipales BOPBA 30371.
- `d0dbe30b907d77fe6e72d4beb2ee3d58fa9acca7`: corrección del test de cobertura tras esos registros.
- `ff8cdb7d6cd9cea42e4dccd37d900ad7fbcb2129`: bitácora de la edición BOPBA 30371.

## Mejora

El panel anterior medía exclusivamente procedimientos de alcance municipal. Eso dejaba fuera del indicador de cobertura a municipios donde el catálogo sí registra proyectos provinciales con ubicación territorial explícita.

La función `buildPbaMunicipalCoverage` ahora calcula por separado:
- Municipios con al menos un registro de alcance municipal: **37 de 135**.
- Municipios con registros localizados de cualquier alcance: **53 de 135**.
- Municipios adicionales con registros provinciales localizados y sin registro municipal: **16**.
- Municipios sin registro territorial localizado en el catálogo: **82**.
- Registros únicos de alcance municipal: **105**.

Los 31 registros provinciales contienen localización explícita para 22 municipios; seis de esos municipios también tienen registros municipales, por lo que aportan 16 municipios adicionales. Siete registros provinciales no tienen municipio explícito y no se imputan a ninguna localidad.

### Desglose por sección

| Sección | Alcance municipal | Cualquier alcance localizado | Solo provincial adicional | Total |
|---|---:|---:|---:|---:|
| Primera | 13 | 16 | 3 | 24 |
| Segunda | 3 | 5 | 2 | 15 |
| Tercera | 9 | 11 | 2 | 19 |
| Cuarta | 2 | 5 | 3 | 19 |
| Quinta | 4 | 8 | 4 | 27 |
| Sexta | 3 | 5 | 2 | 22 |
| Séptima | 2 | 2 | 0 | 8 |
| Octava / Capital | 1 | 1 | 0 | 1 |

La interfaz presenta cuatro indicadores, un desglose por sección con ambas medidas y una nota metodológica. El diseño utiliza cuatro columnas en escritorio y dos en pantallas de hasta 850 px.

## Fuentes y trazabilidad

Los cálculos se basan en las clasificaciones municipales y fuentes individuales ya almacenadas en `data/pba-investment-opportunities.json`, cruzadas con el padrón de `data/pba-territories.json`. No se crearon oportunidades ni se modificaron fuentes de registros existentes.

Como contraste puntual de un registro provincial con localización municipal:
- [OPISU — listado oficial de licitaciones de obra](https://adquisiciones.opisu.gba.gob.ar/obras).
- [OPISU — SDO 1/2027, espacio polideportivo de Salliqueló](https://adquisiciones.opisu.gba.gob.ar/ver/183): figura «Con Fecha (Apertura)», con presentación hasta el 14/12/2026 a las 14:00 y apertura a las 15:00. El registro ya existía; no se duplicó.

El indicador de 82 municipios sin localización debe interpretarse como brecha del catálogo, no como ausencia de actividad, licitaciones o inversión. La nómina oficial de agrupamientos industriales continúa pendiente de cotejo fila por fila.

## Archivos y pruebas

Archivos funcionales modificados:
- `investment-finder/index.html`: función de cobertura, cuatro KPIs, desglose por sección y CSS responsive.
- `tests/pba-municipal-coverage.test.js`: pruebas de las nuevas métricas, sumas por sección, renderizado y contenido metodológico.

Validaciones previas a la integración:
- JSON de oportunidades parseable; 136 registros y 136 IDs únicos.
- Padrón territorial: 135 municipios, ocho secciones.
- Resultado del cálculo: 37 municipales, 53 con ubicación total, 16 adicionales provinciales y 82 sin ubicación.
- Sumas por sección conciliadas con 135 municipios.
- JavaScript inline y sintaxis del test comprobados.
- Renderizador ejecutado con los datos reales del catálogo.
- IDs HTML únicos en la página inspeccionada.
- No se alteraron filtros, exportador CSV ni datos de oportunidades.

## Integración, workflow y Pages

- PR funcional: [#120](https://github.com/leandrocuellarok-netizen/mapafederal/pull/120), integrada por squash.
- Commit funcional en `main`: `ebb9c8c5b458db87f1952aa9f40771f96a980348`.
- Workflow exacto inspeccionado: `.github/workflows/static.yml`, `Deploy static content to Pages`.
- Jobs previstos: `validate` (incluye `Test IA Finder municipal opportunity coverage`) y `deploy`.
- El conector no devolvió un run de push asociado al SHA y el estado combinado del commit no expuso checks. No se obtuvo ID de ejecución ni detalle de los jobs `validate` y `deploy`.
- La URL pública de IA Finder tampoco pudo recuperarse desde el verificador web. Por lo tanto, la integración en `main` está confirmada, pero la validación completa de Actions y la publicación de Pages quedan **sin verificar**. No se declara despliegue exitoso.

## Brechas y alcance preservado

- 82 municipios no tienen una oportunidad con localización explícita en este catálogo; no es evidencia de inexistencia de actividad.
- Siete registros provinciales no identifican municipio.
- La nómina nominal de agrupamientos industriales no pudo cotejarse fila por fila.
- No se modificó `nodos-estrategicos/`, ningún módulo ajeno ni la automatización pausada del mapa nacional.
- No se contactaron personas, no se enviaron comunicaciones, no se completaron formularios ni se adquirieron datos.
