# Invertí en Argentina — Ampliación AMBA I

- Fecha y hora ART: 2026-12-01 09:11
- Sección principal: `nodos-estrategicos/`
- Repositorio: `leandrocuellarok-netizen/mapafederal`
- PR integrado: [#130](https://github.com/leandrocuellarok-netizen/mapafederal/pull/130)
- SHA funcional en main: `a6f0a63968c0250728ec2d4ab7cebaec0aded7b7`

## Cobertura y cambio

Se incorporó un registro nuevo: `amba-i-transmision-electrica-concesion-2026`.

El catálogo quedó en 186 oportunidades y 186 IDs únicos. Resumen recalculado desde el catálogo:

| Etapa | Registros |
|---|---:|
| Anunciados | 160 |
| Aprobados | 5 |
| En construcción | 10 |
| En operación | 2 |
| Otras etapas | 9 |

| Disponibilidad comercial | Registros |
|---|---:|
| Abiertas según fuente | 113 |
| No confirmada | 63 |
| Cerradas | 10 |
| Vencidas | 0 |

El registro AMBA I se clasifica como `announced` y `unknown`: la resolución aprueba cálculos tarifarios y convoca una audiencia, pero no acredita adjudicación, contrato, inicio físico ni convocatoria de proveedores.

## Fuentes primarias y datos verificados

- [Boletín Oficial — Resolución ENReGE 971/2026, publicada el 20/11/2026](https://www.boletinoficial.gob.ar/detalleAviso/primera/350615/20261120)
- [Argentina.gob.ar — texto completo de la Resolución 971/2026](https://www.argentina.gob.ar/normativa/nacional/norma-432434/texto)

Verificación documental al 01/12/2026:

- CAPEX de referencia: USD 798.653.187. Incluye supervisión de la transportista; excluye adquisición anticipada de equipamientos y un aporte financiero adicional de USD 55.000.000.
- Tarifa COP máxima: USD 1.666.783.563 sin IVA. Se mantiene separada del CAPEX y no se presenta como inversión ejecutada.
- Tarifa TI anual de referencia: ARS 33.727.151.987 a valores de noviembre de 2026. No se presenta como inversión inicial.
- Infraestructura: 10 lotes, dos etapas, 52 meses estimados de construcción y 84 meses de remuneración por lote.
- Inicio considerado en el cálculo: agosto de 2027. Habilitación comercial prevista para la etapa 1: 01/03/2031.
- Licitación identificada: Pública Nacional e Internacional de Etapa Múltiple N.º 34-0003-LPU26. No se verificó llamado con pliego ni adjudicación.
- Audiencia pública: 16/12/2026 a las 10:00. Registro de participantes: 01/12/2026 a 13/12/2026. Es participación en audiencia, no inscripción de proveedores.

La resolución considera el tratamiento fiscal del RIGI en el cálculo de la tarifa; no es una resolución de adhesión del proyecto al régimen.

## Archivos modificados

- `data/investment-opportunities.json`: ficha AMBA I, fuentes, período, monto y dos hitos.
- `nodos-estrategicos/index.html`: contador estático actualizado a 186; el conteo dinámico sigue leyendo el catálogo.
- `.github/workflows/static.yml`: aserción del contador actualizada y nuevo test AMBA I agregado.
- `tests/amba-i-transmission-project.test.js`: prueba de fuente, etapa, disponibilidad, CAPEX, tarifas, audiencia, filtros, resumen y CSV.
- Pruebas existentes de Agua Rica, Diablillos, Midstream de Gas del Sur, San Matías Pipeline, SerCA y resumen ejecutivo: expectativas actualizadas a 186; una aserción heredada de Diablillos se alineó con la redacción vigente de su ficha.

No se modificó `investment-finder/` ni módulos externos a las secciones solicitadas, salvo el workflow y pruebas necesarios para validar Invertí.

## Pruebas y validación previa

- JSON parseable y esquema versión 2.
- 186 IDs únicos; la URL primaria nueva aparece una sola vez.
- Fechas, estados, alcance, jurisdicción y monto del registro nuevo comprobados.
- Filtros por texto, alcance, sector, territorio, etapa y disponibilidad comprobados.
- Resumen ejecutivo: 186 registros, 160 anunciados y 63 con disponibilidad no confirmada.
- Exportación CSV: 26 columnas; ubicación, monto, base y fuente del registro comprobados.
- JavaScript inline de la página compilado sin errores.
- Siete pruebas Node existentes/nuevas ejecutadas en un harness de prevalidación con dependencias simuladas: todas pasaron. Esto no sustituye el resultado del runner de GitHub Actions.

Se identificaron 109 referencias principales compartidas preexistentes en el catálogo, principalmente URLs de ediciones del Boletín Oficial bonaerense que contienen varios avisos distintos. No representan IDs duplicados; no se alteraron en esta ejecución. La fuente principal específica de AMBA I es única.

## Workflow y GitHub Pages

Se releyó `.github/workflows/static.yml` después de la integración:

- Evento: `push` a `main`.
- Job de validación: `validate`.
- Job de publicación: `deploy`, dependiente de `validate`.
- Publicación: `actions/deploy-pages@v5`.

El identificador y resultado de la ejecución de Actions para el SHA funcional no pudieron recuperarse mediante las consultas disponibles: el estado combinado del commit devolvió una lista vacía y la consulta de runs disponible solo devuelve ejecuciones disparadas por pull request. La lectura externa de la URL de Pages tampoco estuvo disponible.

Por lo tanto, el despliegue de este SHA queda **pendiente de verificación independiente**. No se declara Pages exitoso ni se afirma que el HTML publicado ya refleje la ficha.

- URL objetivo: https://leandrocuellarok-netizen.github.io/mapafederal/nodos-estrategicos/
- SHA funcional: `a6f0a63968c0250728ec2d4ab7cebaec0aded7b7`

## Brechas pendientes

1. Confirmar el resultado del job `validate` y del job `deploy` del SHA funcional.
2. Verificar la página servida por GitHub Pages y la presencia del registro AMBA I en el HTML/catálogo publicado.
3. Seguir la audiencia del 16/12 y el resultado del proceso licitatorio; no anticipar adjudicación ni proveedores.
4. Resolver progresivamente las referencias compartidas a ediciones del BOPBA con enlaces específicos por aviso cuando el portal oficial los provea.

La automatización pausada del mapa nacional permanece sin cambios.
