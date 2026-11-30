# IA Finder Bs. As. — Licitación de hormigón elaborado en San Isidro

- Ejecución: 30/11/2026, 18:00–18:07 ART (UTC−3).
- Foco principal: IA Finder Bs. As. (`investment-finder/`).
- HEAD inicial inspeccionado: `b629c4bd034e362f1fc2aacddfe129e0873bde11`.
- Commit funcional: `c24d522aea1c6531142da484a6d940c9f3031ec4`.
- Commit de corrección de pruebas y HEAD final: `8b8d445f217c43c7bebaacc6021c58ad8dcbd2f9`.

## Mejora incorporada

Se agregó la oportunidad documentada `san-isidro-licitacion-46-2026-hormigon-elaborado` al catálogo bonaerense.

- Licitación Pública municipal 46/2026: provisión de hormigón elaborado para repavimentación, pavimentación, bacheo y veredas.
- Presupuesto oficial: ARS 254.000.810; no equivale a adjudicación ni gasto ejecutado.
- Apertura: 21/12/2026 a las 10:00.
- Pliego sin costo; mantenimiento de oferta por 90 días corridos.
- Contrato previsto por 18 meses, por unidad de medida y con entregas a demanda; el municipio informa cantidad, lugar y día con al menos 24 horas de anticipación.
- Especificaciones: hormigones H38, H17, H21 y RDC 330, además de servicio de bombeo.
- Condición técnica crítica: planta propia con al menos 10 años de antigüedad, dentro de 60 km de San Isidro y capacidad instalada superior a 60 m³/h. Se advierte expresamente que no es una oportunidad abierta a cualquier pyme.
- Estado del registro: llamado publicado y disponibilidad abierta verificada al 30/11/2026, con ofertas admitidas hasta el acto de apertura según el pliego particular.
- Clasificación territorial: Partido de San Isidro, Primera sección electoral.

## Fuentes primarias consultadas

1. Boletín Oficial de la Provincia de Buenos Aires, edición 30364, 18/11/2026, licitación municipal 46/2026: https://boletinoficial.gba.gob.ar/secciones/14517/ver
2. Ficha oficial de la Municipalidad de San Isidro: https://www.sanisidro.gob.ar/gobierno/gestion-municipal/compras/licitacion-publica-no-46
3. Pliego de bases y condiciones particulares: https://www.sanisidro.gob.ar/sites/default/files/documentos/2026/11/licitacion_publica_no_46_de_2026-pliego_de_condiciones_particulares.pdf
4. Pliego de especificaciones técnicas: https://www.sanisidro.gob.ar/sites/default/files/documentos/2026/11/licitacion_publica_no_46_de_2026-pliego_de_especificaciones_tecnicas.pdf

## Cobertura y registros

- Catálogo PBA: 130 → 131 oportunidades.
- Catálogo maestro nacional: 183 oportunidades, sin cambios.
- Universo territorial: 135 municipios y 8 secciones electorales, sin cambios.
- Municipios con registros: 36; municipios sin registros: 99.
- Registros municipales documentados: 101 (antes 100). La cobertura territorial no aumenta porque San Isidro ya estaba cubierto.
- No se duplicó el ID en el catálogo PBA ni se incorporó el registro al catálogo maestro.

## Archivos modificados

- `data/pba-investment-opportunities.json`
- `data/ai-modules.json`
- `tests/pba-san-isidro-concrete-tender.test.js` (nuevo)
- `tests/pba-municipal-coverage.test.js`
- `tests/pba-berisso-digital-tender.test.js`
- `tests/pba-bonaerense-research-scholarships.test.js`
- `tests/pba-boletin-14533-procurement.test.js`
- `.github/workflows/static.yml`

## Validación, workflow y Pages

- IDs de oportunidades únicos; la ficha nueva no aparece en el catálogo maestro.
- URLs de fuente principal y fuentes complementarias únicas dentro de la ficha, HTTPS y sin credenciales.
- Fechas, monto, estado, vigencia, jurisdicción y sección electoral comprobados.
- Filtros por municipio, sección, alcance, estado y texto; exportación y trazabilidad comprobadas.
- Workflow #1003, run ID `46512933744`: falló únicamente porque la prueba de cobertura esperaba 100 registros municipales; el cálculo correcto pasó a 101 al sumar una segunda ficha de San Isidro. Se corrigió esa expectativa en el commit `8b8d445f217c43c7bebaacc6021c58ad8dcbd2f9`.
- Workflow #1004, run ID `46513070685`, sobre el HEAD final: job `validate` exitoso; job `deploy` exitoso; paso exacto `Deploy to GitHub Pages` exitoso.
- Pages informó `Reported success!` y evaluó la URL base `https://leandrocuellarok-netizen.github.io/mapafederal/`.
- La comprobación HTTP independiente de la subpágina y del JSON no pudo completarse desde el navegador de verificación; por eso se registra el éxito del despliegue de GitHub Actions, no una comprobación HTTP independiente.

## Brechas y seguimiento

- No se verificaron oferentes, acta de apertura, evaluación, adjudicación, orden de compra ni ejecución.
- El presupuesto es oficial y referencial; no hay volumen total garantizado ni demanda mínima publicada.
- La exigencia de planta propia, antigüedad, radio y capacidad instalada limita la elegibilidad. No se presume que distribuidores, intermediarios o pymes sin planta propia puedan ofertar.
- Próximo seguimiento: acta de apertura y documentación posterior, circulares aclaratorias y eventual adjudicación.
- La siguiente ejecución horaria debe rotar a Invertí en Argentina. No se modificó ni reanudó la automatización del mapa nacional pausada.
