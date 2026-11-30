# IA Finder Bs. As. — ficha operativa del RPIE

- Fecha y hora ART: 2026-11-30 03:19
- Foco principal: IA Finder Bs. As. (`investment-finder/`)
- Repositorio: `leandrocuellarok-netizen/mapafederal`
- HEAD inspeccionado antes de la mejora: `bad0ea0c27957f2e712c06c58d3dbf432829fc1c`
- HEAD funcional de `main` al validar la mejora: `763272f3d4d66114701fb54389eba4bece029ebd`
- Commit inicial de esta bitácora: `8889724434b5174953efd118040a441edd9c5a55`

## Mejora incorporada

Se agregó una ficha operativa estructurada del Régimen Provincial de Inversiones Estratégicas (RPIE), con simulador local de tramo base. El objetivo fue pasar de una descripción resumida del incentivo a una guía de preevaluación y trazabilidad documental.

### Cobertura añadida

- Sujetos y sectores alcanzados.
- Tipos de proyecto: nueva planta/inversión, ampliación con incremento mínimo del 30% de capacidad teórica sin reducción de empleo y nuevo proceso con inversión superior al 30% del activo fijo sin reducción de empleo.
- Antigüedad máxima del proyecto: seis meses al momento de la solicitud.
- Ejecución mínima del 40% de la inversión comprometida: tres años para el rango USD 5M–50M y dos años para proyectos superiores a USD 50M.
- Tramos base y máximos publicados:
  - USD 5M–50M: hasta 30% por cinco años; máximos aplicables publicados de 65% y quince años.
  - USD 50M–200M: hasta 25% por cuatro años; máximos aplicables publicados de 60% y catorce años.
  - Más de USD 200M: hasta 20% por tres años; máximos aplicables publicados de 55% y trece años. El brochure indica que estos proyectos pueden solicitar estabilidad fiscal extendida de hasta treinta años.
- Condiciones adicionales de empleo, sustitución de importaciones, innovación, localización, exportaciones, políticas de género y sostenibilidad. El simulador no suma adicionales ni estima una exención efectiva.
- Programa de desarrollo de proveedores para proyectos superiores a USD 50M: al menos 50% del monto destinado a pagos a proveedores debe asignarse a empresas radicadas en Buenos Aires. El brochure distribuye el compromiso en 30% dentro de los primeros dos años desde el inicio efectivo y 20% restante dentro de los tres años posteriores al inicio de operaciones.
- Registro de Desarrollo de Proveedores Bonaerenses: destinatarios, beneficios posibles, documentación y advertencia de que la inscripción no garantiza contratos.
- Ruta de solicitud mediante Portal PBA, Delegación Digital y Mesa de Entradas Digital.
- Informes de avance semestrales o según acto de adhesión, dentro de treinta días hábiles del período, y obligación de información hasta tres años después del inicio de operaciones.

## Fuentes oficiales consultadas

Todas fueron revisadas el 30/11/2026:

1. Portal oficial RPIE: https://inversiones.gba.gob.ar/rpie.php
2. Brochure oficial RPIE, versión identificada por el nombre del archivo como 2026-06-01 (el PDF no muestra fecha de publicación explícita): https://inversiones.gba.gob.ar/assets/downloads/info_estrategica/RPIE%20(espa%C3%B1ol).pdf
3. Ley provincial 15.510, publicada el 27/11/2024: https://normas.gba.gob.ar/ar-b/ley/2024/15510/473023
4. Decreto 2731/2025, publicado el 03/11/2025: https://normas.gba.gob.ar/ar-b/decreto/2025/2731/546712
5. Resolución 36/2026, Reglamento Operativo RPIE, publicada el 13/02/2026: https://normas.gba.gob.ar/ar-b/resolucion/2026/36/568350
6. Resolución 1/2026 sobre el Registro de Desarrollo de Proveedores, publicada el 31/03/2026: https://normas.gba.gob.ar/ar-b/resolucion/2026/1/576600
7. Resolución Normativa ARBA 9/2026, publicada el 19/02/2026: https://normas.gba.gob.ar/ar-b/resolucion/2026/9/569059
8. Registro oficial de Proveedores Bonaerenses: https://www.gba.gob.ar/produccion/registro_proveedores_RPIE
9. Instructivo oficial de solicitud: https://inversiones.gba.gob.ar/assets/downloads/RPIE_Instructivo%20completo%20para%20la%20web.pdf

## Cautelas y brechas

- El portal y el brochure informan un plazo de presentación hasta noviembre de 2027; no se publica un día exacto en el brochure consultado.
- La tabla oficial de beneficios utiliza USD 50M como límite del primer tramo y comienzo del segundo. El simulador detiene la clasificación en ese monto y pide confirmación formal, sin asignar un tramo.
- La Ley 15.510 invita a los municipios a adherir. No se presume que los 135 municipios hayan adherido ni se asignan beneficios tributarios locales sin norma u ordenanza verificable.
- No se encontró una base oficial que permita contar proyectos RPIE aprobados, en evaluación o en ejecución; no se incorporaron conteos.
- La fecha 2026-06-01 del brochure se identifica a partir del nombre del archivo publicado; no se presenta como fecha explícita de publicación.
- La página oficial del RPIE no exhibe fecha de última actualización.
- El simulador es una clasificación orientativa del tramo por monto; no evalúa elegibilidad, no calcula impuestos, no garantiza beneficios ni sustituye el trámite administrativo.

## Archivos modificados

- `data/pba-rpie-intelligence.json` — nuevo catálogo estructurado con fuentes, vigencias, condiciones, cautelas y fechas de verificación.
- `investment-finder/index.html` — ficha operativa, visualización de requisitos, enlaces y simulador accesible.
- `tests/pba-rpie-intelligence.test.js` — pruebas de datos, fuentes, fechas, IDs/URLs, estructura, sintaxis y límites del simulador.
- `.github/workflows/static.yml` — incorporación del nuevo test al workflow de validación.

## Commits, PR y validación

- PR #61 integrado: https://github.com/leandrocuellarok-netizen/mapafederal/pull/61
- Commit funcional integrado: `dd238bc0c9e72e7a580168b616a9f8628e88102c`
- PR #62 integrado para corregir una aserción de prueba: https://github.com/leandrocuellarok-netizen/mapafederal/pull/62
- Commit de corrección: `763272f3d4d66114701fb54389eba4bece029ebd`

Prevalidación: JSON válido, nueve fuentes con IDs y URLs únicos, referencias internas resueltas, fechas coherentes, JavaScript inline y archivo de prueba compilados. Se probaron USD 4.999.999, 5M, 49.999.999, 50M, 50.000.001, 200M y 200.000.001.

El primer workflow del commit funcional falló únicamente porque una aserción buscaba la expresión literal “dos rangos”, distinta de la redacción almacenada. Se corrigió la prueba para verificar “primer tramo” y “segundo”; no se modificaron los datos ni la lógica del simulador.

- Workflow de corrección #46365294091: https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46365294091
- Job `validate`: success.
- Test `Test IA Finder RPIE operational intelligence`: success.
- Job `deploy`: success.
- `Upload artifact`: success.
- `Deploy to GitHub Pages`: success.
- Artefacto `github-pages`: ID 15352101870, 2.020.432 bytes, SHA-256 `2b7ed7234e9eb788d676db4d1a85d8f177b44724c50ce4d028876936ff202ffc`.
- Workflow disparado por el commit inicial de bitácora #46365681031: `validate` y `deploy` completados con `success`, incluido `Deploy to GitHub Pages`.

GitHub Actions confirmó la publicación. La comprobación HTTP independiente de la página pública no estuvo disponible en esta ejecución, por lo que no se certifica visualmente la respuesta servida por CDN.

## Integridad de los módulos

- IA Finder conserva 135 municipios y ocho secciones electorales.
- El catálogo de oportunidades permanece en 128 registros.
- Los 202 agrupamientos industriales y los dos casos municipales documentados no se alteraron.
- Invertí en Argentina no se modificó.
- La automatización anterior del mapa nacional permanece pausada y sin cambios.

## Próxima prioridad de rotación

Invertí en Argentina: continuar con la cobertura federal de nodos, infraestructura y proyectos por provincia, manteniendo los estados documentales diferenciados.
