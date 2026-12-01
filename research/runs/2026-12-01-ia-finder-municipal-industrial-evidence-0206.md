# IA Finder Bs. As. — evidencia municipal de parques y suelo industrial

- Inicio de ejecución: 2026-12-01 02:06 ART.
- Sección principal: `investment-finder/`; se preservó `nodos-estrategicos/` sin cambios.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD de `main` inspeccionado antes de escribir: `a09cb2a8c0ce8da44417b6859c60b9625efc796f`.
- Últimos commits revisados: `a09cb2a` (bitácora INDEC), `e11c1f2` (panel de complejos exportadores), `14addba` (catálogo INDEC) y `8925d42` (códigos distritales IA Finder).
- Esquema previo: `data/pba-industrial-intelligence.json`, versión 1; 12 fuentes y 3 casos específicos de Arriba Parques. Se elevó a versión 2 para separar evidencia municipal de sitios/regímenes industriales de los casos de subsidios Arriba Parques.
- Cobertura nueva: 2 registros municipales, con IDs únicos, distrito electoral y sección contrastados contra `data/pba-territories.json`. No se altera el total provincial de agrupamientos (202) ni el catálogo de oportunidades (133).
- Registro 1: Parque Industrial Privado San Vicente. Ordenanza 5580/2026 (16/04/2026), promulgada por Decreto 906 (20/04/2026). La norma lo describe como en funcionamiento y aprueba un convenio de cesión/compensación de equipamiento industrial. Se advierte que la transferencia dominial debe instrumentarse y que no se conocen lotes vacantes, empresas, superficie total ni servicios actuales.
- Registro 2: SIPLA de General Belgrano. Ordenanza 64/2026 (21/10/2026): autoriza concesiones onerosas de hasta 15 años por convocatoria pública, con bonificaciones de canon condicionadas a empleo local registrado. El texto identifica trámites pendientes de mensura, calles internas e infraestructura; no se afirma convocatoria abierta ni suelo disponible.
- Clasificación territorial: San Vicente, distrito 109, Tercera Sección; General Belgrano, distrito 042, Quinta Sección. Ambos cruces se verifican contra el catálogo electoral ya existente, sin alterar sus registros.
- Fuentes primarias consultadas el 01/12/2026:
  - SIBOM San Vicente, Ordenanza 5580/2026: https://sibom.slyt.gba.gob.ar/bulletins/14967/contents/2387987
  - SIBOM General Belgrano, Ordenanza 64/2026: https://sibom.slyt.gba.gob.ar/bulletins/16125/contents/2474459
  - Ministerio de Producción PBA, Arriba Parques (revisión del corte provincial 202/95/107): https://www.gba.gob.ar/produccion/programa_arriba_parques
  - Datos Abiertos PBA, Agrupamientos Industriales: https://catalogo.datos.gba.gob.ar/dataset/parques-industriales
- Catálogo abierto: el portal mantiene el recurso CSV actualizado al 20/05/2026, pero su vista previa oficial informa que no está disponible. No se importaron filas ni se distribuyeron parques entre municipios a partir del CSV.
- Archivos funcionales modificados: `data/pba-industrial-intelligence.json`, `investment-finder/index.html`, `tests/pba-industrial-intelligence.test.js`.
- Archivos ajenos: ninguno. No se modificaron `nodos-estrategicos/`, el directorio de municipios ni otros módulos.
- Pruebas añadidas: esquema v2; IDs/URLs de fuentes únicos; fechas ISO; estados permitidos; referencias de fuente; coherencia de código/sección electoral; disponibilidad no confirmada; renderizado responsive; escape HTML y rechazo de URLs no HTTPS.
- Validación: la primera ejecución `46581547485` falló únicamente por una diferencia literal entre la nota del catálogo y el texto esperado por el test. Se corrigió la redacción de la nota sin alterar los datos; la ejecución final `46581642528` terminó con `validate=success` y `deploy=success`.
- PR funcional: [#110](https://github.com/leandrocuellarok-netizen/mapafederal/pull/110), integrado mediante squash. Commit de integración: `ad0f3d97d9ae1fb0291f6efda58ffe28515de6e3`; commit de corrección: `f72cdcfc76fd35ceed09dc17d9c213ee03cd323b` (HEAD de `main` al validar la mejora).
- Workflow exacto: `.github/workflows/static.yml`, `Deploy static content to Pages`, run [46581642528](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46581642528). Job `validate` ID `142417394183`: success, incluido `Check inline JavaScript syntax` y `Test IA Finder industrial intelligence and Arriba Parques`. Job `deploy` ID `142417535818`: success, incluidos `Setup Pages`, `Upload artifact` y `Deploy to GitHub Pages`.
- URL de entorno informada por el job: `https://leandrocuellarok-netizen.github.io/mapafederal/`; ruta del módulo: `https://leandrocuellarok-netizen.github.io/mapafederal/investment-finder/`. El verificador HTTP externo no pudo recuperar la ruta exacta; se confirma el resultado exitoso del job de Pages, pero no se afirma una comprobación independiente del HTML servido.
- Brechas: no hay padrón nominal completo de los 202 agrupamientos ni evidencia suficiente para asignar parques a los otros municipios. No se infiere disponibilidad comercial de suelo, cantidad de empresas, empleo ni servicios. El estado operativo de San Vicente se atribuye al texto de la ordenanza, no a inspección física actual.
- Automatización anterior del mapa nacional: permanece pausada, sin reanudación ni cambios de alcance.

- Cierre de ejecución: 2026-12-01 02:16 ART. La bitácora se actualiza después de la validación funcional; el commit documental dispara una ejecución adicional del workflow que se inspeccionará por separado.
