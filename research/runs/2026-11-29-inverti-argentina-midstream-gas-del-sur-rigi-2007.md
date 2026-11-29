# Bitácora — Invertí en Argentina — Midstream de Gas del Sur / RIGI

- Fecha y hora ART: 2026-11-29 20:07
- Sección principal: Invertí en Argentina (`nodos-estrategicos/`)
- HEAD de entrada de `main`: `c4b6f89305d1558504b1c9cf319cdd973f4778a8`.
- Pull request integrado: [#54](https://github.com/leandrocuellarok-netizen/mapafederal/pull/54), mediante squash merge.
- SHA de integración en `main`: `9beab48a869c14404d4670bbb0b22403a20ef66d`.
- Rama de trabajo: `automation/2026-11-29-midstream-gas-del-sur-rigi-1959`; HEAD previo al merge: `2f21299c4706c75da7e44f30f0c487a470985bfd`.
- El HEAD de entrada no quedó detrás de `main`; la comparación de la rama informó `ahead_by=5`, `behind_by=0`. No se sobrescribieron cambios concurrentes.

## Cobertura y registro

- Catálogo federal anterior: 180 oportunidades.
- Nuevo registro: 1 proyecto de inversión interprovincial.
- Catálogo resultante: 181 oportunidades.
- Nodos estratégicos conservados: 128.
- Perfiles jurisdiccionales conservados: 24.
- Provincias vinculadas por el nuevo corredor: Neuquén y Buenos Aires.
- No se incorporó un monto como capital abierto a terceros ni se marcó disponibilidad comercial como abierta.

### Proyecto incorporado

- ID: `midstream-gas-del-sur-polyduto-tratayen-bahia-blanca-rigi-2026`.
- Titular/VPU: Midstream de Gas del Sur S.A.
- Estado: `approved` — aprobado por RIGI mediante Resolución 1976/2026.
- Disponibilidad: `unknown`; la aprobación normativa no es una convocatoria de proveedores ni una oferta de capital.
- Alcance: nacional/interprovincial; `jurisdiction=null` para no atribuir un corredor a una sola provincia. Etiqueta de presentación: Neuquén · Buenos Aires.
- Monto declarado: USD 1.849.581.183,36 en activos computables. No equivale a desembolsos ejecutados.
- Infraestructura: poliducto de 577 km y 20 pulgadas entre Tratayén y General Daniel Cerri; planta de fraccionamiento de 90.000 barriles diarios; tres ductos de transferencia de 16 km; almacenamiento, despacho y vinculación con el Puerto de Bahía Blanca.
- Productos: propano, butano y gasolina natural, predominantemente para exportación.
- Adhesión al RIGI: 14/10/2026. Resolución publicada: 13/11/2026.
- Plan: USD 499.351.994 de inversión inicial computable durante el primer año y USD 606.974.509 durante el segundo, contados desde la notificación. Fecha límite publicada para cumplir el monto mínimo: 31/07/2027.
- No se asignaron fechas de inicio de obra ni de puesta en marcha: la resolución consultada no las informa.

## Fuentes primarias

1. [Boletín Oficial de la República Argentina — Resolución 1976/2026, edición 36.032, 13/11/2026](https://www.boletinoficial.gob.ar/detalleAviso/primera/350287/20261113).
2. [Argentina.gob.ar — Resolución 1976/2026, resumen oficial](https://www.argentina.gob.ar/normativa/nacional/norma-432183).

## Archivos modificados

1. `data/investment-opportunities.json`: una ficha nueva, con monto, etapa, alcance, fechas, fuente, lectura territorial y límites de verificación.
2. `nodos-estrategicos/index.html`: filtro por etiqueta de jurisdicción/corredor; visualización de localización y lectura territorial; contenido dinámico escapado con `escapeHtml`; contador actualizado de 180 a 181.
3. `tests/midstream-gas-del-sur-rigi-approval.test.js`: prueba focalizada de fuente, monto, fechas, estado, alcance interprovincial, filtros y sintaxis del JavaScript de la página.
4. `.github/workflows/static.yml`: contador esperado actualizado a 181 y test focalizado conectado al job `validate`.
5. `research/runs/2026-11-29-inverti-argentina-midstream-gas-del-sur-rigi-2007.md`: esta bitácora.

No se modificaron IA Finder Bs. As., el directorio de nodos, los perfiles exportadores ni los módulos ajenos.

## Validaciones realizadas antes de integrar

- JSON: parseo correcto; 181 registros.
- IDs: 181 únicos.
- URL de la Resolución 1976/2026: única dentro del catálogo.
- Contrato de oportunidad: `investment_project`, alcance `national`, jurisdicción nula, etapa `approved`, disponibilidad `unknown`, monto USD finito, fechas y fuente HTTPS.
- Filtros: coincidencia por alcance nacional, etiqueta Neuquén · Buenos Aires, etapa aprobada, disponibilidad desconocida y búsqueda por Bahía Blanca.
- La ficha no inventa ventana de convocatoria: `validFrom=null` y `validUntil=null`.
- JavaScript inline de `nodos-estrategicos/index.html`: compilación sintáctica correcta.
- Test focalizado: compilación sintáctica correcta.
- Workflow: el test nuevo está registrado en el job `validate`; la aserción del contador espera 181.
- La comparación de archivos de la PR mostró únicamente los cuatro archivos funcionales enumerados arriba.

## Workflow y GitHub Pages

- Workflow exacto: `.github/workflows/static.yml`.
- Nombre: `Deploy static content to Pages`.
- Disparadores observados en el archivo: push a `main` y `workflow_dispatch`.
- Job `validate`: incluye validaciones de catálogos, filtros, exportaciones, JavaScript, SEO/GEO y pruebas específicas; se agregó el test Midstream.
- Job `deploy`: depende de `validate`, prepara Pages, sube el artefacto del sitio y ejecuta `actions/deploy-pages@v5`.
- Última ejecución confirmada antes de esta mejora: run [#924 / 46316689647](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46316689647), con SHA `c4b6f89305d1558504b1c9cf319cdd973f4778a8`; jobs `validate` y `deploy` SUCCESS. Los logs de checkout confirman ese SHA.
- Para el nuevo SHA `9beab48a869c14404d4670bbb0b22403a20ef66d`, la consulta de estados combinados no devolvió estados y el conector disponible no permitió recuperar el ID de la ejecución push ni los jobs correspondientes. Por ello, la ejecución actual de `validate` y `deploy` queda pendiente de confirmación.
- La comprobación HTTP independiente de la URL publicada no estuvo disponible. No se afirma que la nueva versión ya esté renderizada en Pages.

## Brechas y cautelas

- No se verificaron FID, desembolsos, inicio ni avance físico de obra, contratos, adjudicaciones a proveedores, condiciones de acceso de terceros ni capacidad de transporte disponible.
- La resolución menciona la eventual prestación complementaria de servicios de transporte a terceros, pero no se verificaron condiciones de acceso ni capacidad comercial.
- Los perfiles exportadores provinciales permanecen en período OPEX 2025. INDEC ya publicó el informe OPEX del primer semestre de 2026 (02/09/2026); queda pendiente leer y cotejar los cuadros provinciales completos antes de actualizar las 24 fichas. No se mezclaron períodos en esta ejecución.
- No se incorporaron nodos geográficos ni se alteró el proyecto nacional pausado.
- La automatización anterior del mapa nacional permanece pausada y no fue reanudada ni modificada.
