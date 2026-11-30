# IA Finder — Ronda de Negocios de Energía y Minería 2026

- Fecha y hora de verificación: 30/11/2026, 09:02 ART.
- Sección intervenida: IA Finder Bs. As. (`investment-finder/`).
- Mejora: ficha estructurada de agenda comercial para la 2.ª Ronda de Negocios de Energía y Minería del 01/12/2026.
- Cobertura: evento en La Plata; cuatro cadenas de valor; ejemplos oficiales de empresas compradoras; compradoras internacionales; estado de inscripción y referencia histórica 2025.
- Registros: 1 evento; 4 fuentes oficiales; 30 ejemplos de empresas compradoras por segmento y 7 compradoras internacionales mencionadas. Las listas se presentan como ejemplos, no como nómina completa.
- Estado: evento anunciado para el 01/12/2026 a las 08:30 en el Teatro Argentino; inscripción cerrada el 13/11/2026, confirmada nuevamente en la página oficial consultada el 30/11/2026.
- Precaución: la preinscripción no garantizaba entrevistas; la selección dependía de las empresas compradoras. No se verificaron reuniones individuales, contratos ni resultados posteriores. La ficha se mantiene fuera del catálogo de oportunidades/licitaciones y no altera sus conteos.
- Fuentes: [convocatoria para PyMEs del 05/11/2026](https://gba.gob.ar/node/55308); [logística del evento del 24/11/2026](https://gba.gob.ar/produccion/noticias/la_provincia_invita_los_medios_la_2%C2%B0_ronda_de_negocios_de_energ%C3%ADa_y_miner%C3%ADa); [página oficial de Rondas de Negocios](https://www.gba.gob.ar/produccion/ronda_de_negocios); [condición de selección de contrapartes del 14/10/2026](https://gba.gob.ar/produccion/noticias/kicillof_impulsa_la_inserci%C3%B3n_de_proveedores_bonaerenses_en_energ%C3%ADa_y_miner%C3%ADa).
- Archivos: `investment-finder/index.html`, `data/pba-energy-mining-round-2026.json`, `assets/pba-energy-mining-round.js`, `tests/pba-energy-mining-round.test.js`, `.github/workflows/static.yml`.
- Pruebas previstas: validación de JSON, fechas, estado cerrado, URLs/IDs únicos, segmentos, regla de selección y transición temporal a «fecha programada transcurrida; resultado no verificado».
- PR: [#71 integrado](https://github.com/leandrocuellarok-netizen/mapafederal/pull/71).
- SHA funcional en main: `38a039aa871eb57f78a24dde2a774d01382cbd56`.
- Workflow [#961](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46415636053): ejecución completada con éxito el 30/11/2026 09:08 ART.
- Job `validate`: éxito; el test específico de la ronda y el resto de validaciones terminaron correctamente.
- Job `deploy`: éxito; `Upload artifact` y `Deploy to GitHub Pages` completados.
- GitHub Pages: despliegue confirmado por Actions para el SHA funcional. La consulta HTTP independiente del sitio público no pudo completarse desde este entorno; no se certifica el renderizado servido por CDN.
- Brechas: no se publica agenda individual de reuniones; no se verificó quiénes asistirán finalmente, qué empresas seleccionaron a cada PyME, ni resultados comerciales. No se infiere que la ronda se haya realizado hasta contar con una fuente posterior.
