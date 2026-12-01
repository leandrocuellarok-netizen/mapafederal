# Invertí en Argentina — resumen ejecutivo de cartera documental

- Fecha y hora de auditoría: 2026-12-01 06:57 ART (UTC−3).
- Sección principal: `nodos-estrategicos/`.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD inicial auditado de `main`: `5cf9a850642dd17b4d4f454d1345607ceb6cd275`.
- Integración funcional: 2026-12-01 07:10 ART; cierre de validación y despliegue: 2026-12-01 07:14 ART.
- PR funcional: [#121](https://github.com/leandrocuellarok-netizen/mapafederal/pull/121), integrado.
- PR de ajuste de prueba responsive: [#122](https://github.com/leandrocuellarok-netizen/mapafederal/pull/122), integrado.
- PR de sincronización del test PBA preexistente: [#123](https://github.com/leandrocuellarok-netizen/mapafederal/pull/123), integrado.
- SHA funcional: `54ae126414296ef2ac5058a1e8b52454c1869f97`.
- SHA final de `main` al cerrar la validación: `cd9ee1404d3518f790e2a8f23e61f7247f6a0e8d`.

## Auditoría de entrada

Se inspeccionaron el HEAD de `main`, commits recientes, `nodos-estrategicos/index.html`, `data/investment-opportunities.json`, `data/strategic-nodes.json`, `data/provincial-profiles.json`, `data/rigi-regulatory-updates.json`, `data/rigi-supplier-ecosystem-2026.json`, `assets/rigi-supplier-ecosystem.js`, `assets/i18n.js`, pruebas existentes y `.github/workflows/static.yml`.

Commits recientes revisados:
- `5cf9a850642dd17b4d4f454d1345607ceb6cd275` — bitácora de cobertura territorial de IA Finder.
- `ebb9c8c5b458db87f1952aa9f40771f96a980348` — mejora de cobertura territorial de IA Finder.
- `ff8cdb7d6cd9cea42e4dccd37d900ad7fbcb2129` — bitácora de oportunidades BOPBA.

## Estado de datos verificado

`data/investment-opportunities.json`:
- schemaVersion: 2; actualizado: 2026-11-30.
- Registros: 184; IDs únicos: 184.
- Etapas: 159 anunciados; 4 aprobados; 10 en construcción; 2 en operación; 9 en preparación, factibilidad u otras etapas.
- Disponibilidad: 113 abiertas según fuente; 61 no confirmadas; 10 cerradas; 0 vencidas.

La etapa del proyecto y la disponibilidad de una oportunidad son dimensiones distintas. El estado `open` no equivale a contrato adjudicado ni a capital disponible.

Se comprobó que el registro existente de Argentina LNG ya incorpora la FID aprobada por las sociedades del proyecto el 27/11/2026, informada por YPF el 30/11, junto con el tratamiento separado del financiamiento aún no cerrado. No se duplicó ni se modificó el registro. Argentina.gob.ar informó el 30/11 la firma pública de la FID y comunicó una cifra redondeada de USD 51.000 millones; la Resolución 2027/2026 del Boletín Oficial consigna USD 50.750 millones en activos computables. Se conservan los distintos alcances y bases, sin homogeneizarlos. Fuentes: [Argentina.gob.ar — firma de la Decisión Final de Inversión, 30/11/2026](https://www.argentina.gob.ar/node/522911) y [Boletín Oficial — Resolución 2027/2026](https://www.boletinoficial.gob.ar/detalleAviso/primera/350818/20261126).

El panel de la Segunda Ronda de Negocios RIGI ya tiene corte documental al 01/12/2026: evento programado para el 02/12, sede, agenda, programa técnico y registro cerrado. No se reabrió ni se presentó asistencia como confirmada.

## Mejora principal

Se agrega un resumen ejecutivo dinámico al inicio del Investment Finder:
- Seis tarjetas con total y distribución por etapa.
- Banda independiente de disponibilidad documental.
- Fecha de corte tomada de `updatedAt` del catálogo.
- Cálculo sobre IDs únicos para evitar inflar conteos.
- Aclaraciones visibles: anuncio no equivale a aprobación; aprobación no implica desembolso; obra y operación conservan su alcance documental.
- Diseño responsive y accesibilidad mediante regiones `aria-live`.
- Traducciones para los nuevos rótulos y notas.

No se modifican registros, importes, estados, nodos ni perfiles provinciales.

## Archivos previstos

- `nodos-estrategicos/index.html`: panel, cálculo y renderizado del resumen; estilos responsive.
- `assets/i18n.js`: traducciones del nuevo resumen.
- `tests/investment-executive-summary.test.js`: conteos, IDs, etapas, disponibilidad, corte, render y sintaxis.
- `.github/workflows/static.yml`: ejecución del test dedicado dentro de `validate`.
- Este archivo: bitácora de la ejecución, actualizada después de la validación y despliegue.

## Validación, integración y Pages

- Validación previa en entorno de ejecución: JSON del catálogo parseado; 184 IDs únicos; suma de etapas y disponibilidad conciliada; helper y render ejecutados con datos reales; JavaScript inline, traducciones y test compilados.
- Primera ejecución `46623920792`: `validate` falló en la aserción responsive demasiado rígida del test nuevo; PR #122 ajustó la prueba, sin modificar la interfaz.
- Segunda ejecución `46624081571`: el test nuevo de Invertí pasó; falló una aserción antigua de `tests/pba-municipal-coverage.test.js` que esperaba una nota metodológica anterior. PR #123 alineó esa única aserción con el texto vigente; no se modificó el módulo IA Finder ni sus datos.
- Workflow final: [46624326007](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46624326007), SHA `cd9ee1404d3518f790e2a8f23e61f7247f6a0e8d`.
- Archivo exacto: `.github/workflows/static.yml`; workflow `Deploy static content to Pages`.
- Job `validate` (ID `142561933477`): `success`; las 58 pruebas/validaciones del job completaron correctamente, incluida `Test Invertí executive portfolio summary` y la prueba PBA corregida.
- Job `deploy` (ID `142562066348`): `success`; artefacto `github-pages` ID `15474072135`, SHA-256 `a6b30ab493720575201acb872a57da5ca0b879f0ab7addb39bc935723e81584c`.
- `actions/deploy-pages@v5` creó el deployment para el SHA `cd9ee1404d3518f790e2a8f23e61f7247f6a0e8d` y reportó `Reported success!`. URL de entorno informada por el job: `https://leandrocuellarok-netizen.github.io/mapafederal/`.
- La consulta HTTP independiente de la subpágina `nodos-estrategicos/` no fue accesible desde el verificador web; por eso la publicación queda confirmada por el job de Pages, pero el HTML servido no pudo inspeccionarse independientemente.

## Brechas y límites

- El resumen es una agregación descriptiva del catálogo documental, no una predicción ni recomendación de inversión.
- Los nueve registros agrupados en otras etapas no se reclasifican.
- Los estados y montos siguen sujetos a las fuentes y fechas de cada ficha.
- No se contactaron personas, no se enviaron comunicaciones, no se completaron formularios ni se adquirieron datos.
- Se modificó una sola aserción del test PBA preexistente para restablecer la validación global; no se alteraron la interfaz ni los datos de `investment-finder/`.
- La automatización pausada del mapa nacional permanece intacta.
