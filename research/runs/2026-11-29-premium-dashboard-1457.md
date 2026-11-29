# Premium dashboard — IA Finder Bs. As. e Invertí en Argentina

- Fecha y hora: 2026-11-29 14:57 ART.
- Repositorio: `leandrocuellarok-netizen/mapafederal`, rama `main`.
- HEAD previo observado: `49cb3685e0c0160758515f929e7f30414f6af5cb`.
- Alcance: actualización de experiencia premium y contexto de datos de las dos páginas solicitadas.

## Cambios

### IA Finder Bs. As.
- Hero y metadatos diferenciados para la Provincia de Buenos Aires.
- Tablero de contexto provincial: 135 partidos, 203 agrupamientos industriales, 337 sedes universitarias y 9 puertos, cifras visibles en el portal oficial de inversiones bonaerenses; la fuente no publica fecha de actualización estadística.
- Módulo del Régimen Provincial de Inversiones Estratégicas (RPIE), con escalas base: hasta 30% para proyectos de USD 5–50 millones; hasta 25% para USD 50–200 millones; hasta 20% para más de USD 200 millones. Se explicita que los topes están sujetos a requisitos, adicionales y máximos del régimen.
- Agenda de Ronda Energía y Minería anunciada por la Provincia para el 01/12/2026 en La Plata, con enlace institucional y advertencia de verificar acreditación/agenda.
- Se preservan los 135 municipios, ocho secciones y el catálogo de 98 oportunidades bonaerenses; no se inventaron autoridades municipales ni se infló el catálogo.

### Invertí en Argentina
- Hero y metadatos diferenciados para la plataforma federal.
- Tablero RIGI basado en OECD, Latin American Economic Outlook 2026: 23 proyectos aprobados por USD 49,7 mil millones y 24 en evaluación por USD 160 mil millones, cifras referidas a septiembre de 2026. Se aclara que evaluación no equivale a aprobación ni a desembolso.
- Señal sectorial de exportaciones de servicios basados en conocimiento: USD 9.600 millones en 2025, +8,1% interanual, según OECD.
- La página independiente expone también oportunidades documentadas, perfiles jurisdiccionales y actualidad, además del directorio territorial.
- Se mantienen 128 nodos estratégicos, 24 jurisdicciones y 179 oportunidades nacionales; sin altas artificiales.

## Fuentes
- Provincia de Buenos Aires — portal de inversiones: https://inversiones.gba.gob.ar/
- Provincia de Buenos Aires — RPIE: https://inversiones.gba.gob.ar/rpie.php
- OECD — Latin American Economic Outlook 2026, Argentina: https://www.oecd.org/en/publications/latin-american-economic-outlook-2026_83a299be-en/full-report/argentina_3a8d9b7e.html
- Argentina.gob.ar — portal RIGI: https://www.argentina.gob.ar/economia/rigi

## Archivos y commits
- `investment-finder/index.html` — `782f751a0a1227cf7430e8d0346b2474221e874b`.
- `nodos-estrategicos/index.html` — `2b265ecf8f085f23f541fc8b72376778bc1964c1`.
- Este registro: agregado como bitácora de la ejecución.

## Validación
- JSON de los catálogos PBA, nacional, nodos y territorios parseado.
- IDs únicos en los catálogos comprobados.
- Conteos: 98 oportunidades PBA, 179 oportunidades nacionales, 128 nodos, 135 municipios y 8 secciones.
- JavaScript inline: sintaxis comprobada en ambas páginas.
- Presencia de los nuevos paneles y metadatos canónicos comprobada.

## GitHub Actions y Pages
- El conector no devolvió ejecuciones de workflow asociadas a los dos commits y los estados combinados consultados llegaron vacíos.
- La consulta externa de las dos URLs de Pages no fue accesible en esta verificación.
- Por lo tanto, validación local de contenido: correcta; workflow y despliegue: pendientes de confirmación. No se afirma publicación verificada.

## Brechas y siguiente prioridad
- Los 135 municipios continúan sin intendente ni signo político en el directorio; completar únicamente con fuentes oficiales vigentes y fecha de verificación.
- Verificar vigencia, requisitos y disponibilidad de cada programa/convocatoria antes de marcarlo como abierto.
- En Invertí en Argentina, revisar cobertura sectorial y geográfica de las 179 oportunidades y actualizar primero registros con vigencia próxima.
