# IA Finder Bs. As. — ficha OPISU Salliqueló enriquecida

- Fecha y hora de verificación: 2026-12-01, 12:13 ART (UTC−3).
- Sección principal: IA Finder Bs. As. (`investment-finder/`).
- HEAD de referencia al inicio: `bce03a98eeb13f9ff4469cbf34f3018c6be16e7d`.
- Commit funcional en `main`: `17c92fef6e4a64d801a81ce47d4ab52c13a93433`.
- PR funcional: [#138](https://github.com/leandrocuellarok-netizen/mapafederal/pull/138).
- Correcciones posteriores: [#139](https://github.com/leandrocuellarok-netizen/mapafederal/pull/139), [#140](https://github.com/leandrocuellarok-netizen/mapafederal/pull/140) y [#141](https://github.com/leandrocuellarok-netizen/mapafederal/pull/141), todas integradas.

## Cobertura y resultado

Se enriqueció el registro existente `opisu-licitacion-publica-1-2027-espacio-polideportivo-salliquelo`; no se creó una oportunidad adicional.

- Catálogo bonaerense: 150 oportunidades; 150 IDs únicos; conteo sin cambios.
- Municipio: Salliqueló, código de distrito 100.
- Sección electoral: Sexta, contrastada con el escrutinio definitivo 2025 de la Junta Electoral bonaerense.
- Tipo y estado: licitación provincial localizada en Salliqueló; etapa anunciada; recepción abierta al corte.
- Presupuesto oficial: ARS 802.914.181,03, mes base julio de 2026.
- Consultas y aclaraciones: hasta el 04/12/2026 inclusive.
- Presentación de ofertas: hasta el 14/12/2026 a las 14:00; apertura el 14/12/2026 a las 15:00.
- Plazo previsto: 150 días corridos.
- Anticipo financiero: 10% del monto contractual, sujeto a garantía y a las condiciones del pliego.

## Inteligencia de elegibilidad incorporada

La ficha ahora diferencia el presupuesto oficial de los requisitos de capacidad del contratista principal. El pliego exige inscripción en Arquitectura / especialidad Arquitectura y capacidad mínima de contratación de ARS 1.271.280.786,63. También exige dos obras similares terminadas en los últimos siete años, cada una de al menos 1.260,16 m² y ARS 642.331.344,82, además de personal y equipos mínimos.

Se describen rubros técnicos respaldados por los pliegos: obra civil, estructuras y cubiertas metálicas, cerramientos, hormigón, mampostería, instalaciones eléctricas y sanitarias, iluminación LED, equipamiento deportivo y maquinaria. No se presenta la licitación como una oportunidad abierta a cualquier pyme ni se inventan lotes de subcontratación.

## Fuentes primarias

1. [Ficha operativa OPISU — SDO 1/2027](https://adquisiciones.opisu.gba.gob.ar/ver/183).
2. [Resolución RS-2026-42043026-GDEBA-DEOPISU](https://adquisiciones.opisu.gba.gob.ar/files/RS-2026-42043026-GDEBA-DEOPISU.pdf).
3. [Pliego de Bases y Condiciones Particulares](https://adquisiciones.opisu.gba.gob.ar/files/PLIEG-2026-41601330-GDEBA-DPTYLLOPISU.pdf).
4. [Pliego de Especificaciones Técnicas](https://adquisiciones.opisu.gba.gob.ar/files/PLIEG-2026-41505062-GDEBA-DPTYLLOPISU.pdf).
5. [Boletín Oficial PBA — edición 30370](https://boletinoficial.gba.gob.ar/secciones/14533/ver).
6. [Junta Electoral PBA — escrutinio definitivo 2025, distrito 100](https://www.juntaelectoral.gba.gov.ar/escrutinio-definitivo-2025/concejales_distri/2025100.pdf).

La ficha conserva el aviso del Boletín Oficial como fuente complementaria y usa la página OPISU como enlace primario único para el procedimiento. El total de referencias primarias compartidas a la edición 30370 baja de 31 a 30; los demás avisos de esa edición mantienen su trazabilidad. No son registros duplicados.

## Archivos modificados

- `data/pba-investment-opportunities.json`: actualización del registro existente y de su verificación al 01/12/2026.
- `tests/pba-salliquelo-opisu-polideportivo.test.js`: prueba de fuentes, montos, plazos, requisitos, clasificación territorial, filtros y exportación.
- `tests/pba-boletin-14533-procurement.test.js`: adaptación de la prueba de la edición 30370 al nuevo enlace primario OPISU y al enlace BOPBA complementario.
- `.github/workflows/static.yml`: incorporación de la prueba específica OPISU al job de validación.
- `research/runs/2026-12-01-ia-finder-salliquelo-opisu-detail-1213.md`: esta bitácora.

## Pruebas y correcciones

Se registraron tres fallos de regresión en ejecuciones intermedias y se corrigieron de forma acotada:

1. La primera prueba exigía la fecha completa de apertura en el texto del período. Se explicitó `14/12/2026 a las 15:00`.
2. Una aserción textual era sensible a mayúsculas/minúsculas. Se hizo la comparación insensible al caso.
3. La prueba heredada de BOPBA 30370 esperaba que Salliqueló mantuviera como fuente primaria el enlace compartido de la edición. Se actualizó para reconocer la ficha OPISU como primaria y conservar BOPBA como fuente relacionada.

Ejecución final: [workflow 46676307304](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46676307304).

- Job `validate` (ID `142745010051`): success. Las 65 etapas del job finalizaron sin fallos; la prueba OPISU y la prueba BOPBA 30370 pasaron.
- Job `deploy` (ID `142745381206`): success.
- Artefacto Pages: ID `15502594134`, 2.582.283 bytes; SHA-256 `e224bcb392c4976d0ad327a353175c388b8b34ea271d389fe8fcc6f7897574ea`.
- GitHub Pages creó el deployment para el commit funcional y devolvió `Reported success!`.
- URL de entorno: https://leandrocuellarok-netizen.github.io/mapafederal/.
- La recuperación HTTP independiente de la subpágina y del JSON desde el verificador externo no estuvo disponible; la confirmación de publicación corresponde al resultado oficial de GitHub Pages.

## Brechas y límites

- No se verificaron ofertas presentadas, acta de apertura, evaluación, adjudicación, contrato ni inicio de obra.
- El anticipo del 10% es contractual y condicionado a garantía; no es un pago disponible para proveedores.
- No se identificaron lotes independientes ni subcontratos publicados.
- La clasificación electoral se limita a distrito 100 / Sección Sexta; no se infieren intendencia ni signo político.
- La reutilización de URLs de boletines por avisos distintos sigue existiendo en otros registros; no se alteraron masivamente enlaces sin cotejo aviso por aviso.

## Alcance preservado

No se modificó `nodos-estrategicos/` ni sus catálogos. La automatización anterior del mapa nacional continúa pausada y sin cambios. No se contactaron personas, enviaron mensajes, completaron formularios ni realizaron compras.
