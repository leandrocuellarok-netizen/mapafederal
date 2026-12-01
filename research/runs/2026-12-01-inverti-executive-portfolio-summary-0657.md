# Invertí en Argentina — resumen ejecutivo de cartera documental

- Fecha y hora de auditoría: 2026-12-01 06:57 ART (UTC−3).
- Sección principal: `nodos-estrategicos/`.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD inicial auditado de `main`: `5cf9a850642dd17b4d4f454d1345607ceb6cd275`.
- Estado de integración y Pages: pendiente de PR, workflow y verificación posterior.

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

Se comprobó que el registro existente de Argentina LNG ya incorpora la FID aprobada el 27/11/2026, informada el 30/11 por YPF, junto con el tratamiento separado del financiamiento no cerrado. No se duplicó ni se modificó el registro. Referencia oficial: [Argentina.gob.ar — firma de la Decisión Final de Inversión, 30/11/2026](https://www.argentina.gob.ar/node/522911).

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
- Este archivo: bitácora de la ejecución.

## Validación, integración y Pages

- Validación local del contenido y de las aserciones: pendiente.
- PR: pendiente.
- SHA funcional en `main`: pendiente.
- Workflow exacto: `Deploy static content to Pages`, archivo `.github/workflows/static.yml`.
- Job `validate`: pendiente.
- Job `deploy`: pendiente; depende de `validate`.
- Verificación de artefacto/página publicada: pendiente.

## Brechas y límites

- El resumen es una agregación descriptiva del catálogo documental, no una predicción ni recomendación de inversión.
- Los nueve registros agrupados en otras etapas no se reclasifican.
- Los estados y montos siguen sujetos a las fuentes y fechas de cada ficha.
- No se contactaron personas, no se enviaron comunicaciones, no se completaron formularios ni se adquirieron datos.
- No se modificó `investment-finder/`, módulos ajenos ni la automatización pausada del mapa nacional.
