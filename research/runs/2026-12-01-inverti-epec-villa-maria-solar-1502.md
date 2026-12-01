# Invertí en Argentina — PSFV Villa María (EPEC), Arroyo Cabral

- Fecha y hora de ejecución: 2026-12-01 15:02 ART.
- Sección principal: Invertí en Argentina (`nodos-estrategicos/`).
- IA Finder Bs. As. (`investment-finder/`): inspeccionada a nivel de HEAD y workflow; sin modificaciones.
- Repositorio: `leandrocuellarok-netizen/mapafederal`.
- HEAD inicial de `main`: `a174bc21c6c3e16767c5b7cdd8d2fbf1cccd0172`.
- Últimos commits revisados: Daireaux LP 03/2026, correcciones de cobertura de IA Finder, incorporación municipal de Daireaux y actualización RIGI del 01/12. Se comprobó que `main` no avanzó antes de crear la rama de trabajo.

## Mejora principal

Se incorporó un registro documental para el Parque Solar Fotovoltaico Villa María de EPEC S.A.U., relocalizado en Arroyo Cabral, departamento General San Martín, Córdoba.

- ID: `epec-psfv-villa-maria-arroyo-cabral-3mw-2026`.
- Potencia: 3 MW.
- Conexión prevista: red de 33 kV de la Estación Transformadora Villa María; EPEC Distribuidor como PAFTT.
- Etapa: `under_evaluation` — solicitud de acceso publicitada y sujeta al plazo de oposición.
- Disponibilidad comercial: `unknown`; no es una licitación ni una convocatoria de proveedores.
- Monto: `null`; las fuentes consultadas no publican CAPEX.
- Vigencia: sin fechas calculadas; el plazo de oposición corre desde la última publicación en ENReGE/CAMMESA, cuya fecha no se verificó.
- Cronología documentada: solicitud inicial 23/08/2023; relocalización informada 14/01/2026; autorización de ingreso como Agente Generador del MEM por Resolución SE 204/2026 el 11/08/2026; publicidad de la solicitud de acceso el 30/11/2026.

## Fuentes primarias

1. [ENReGE — Resolución RESFC-2026-996-APN-DIRECTORIO#ENREGE, PDF completo](https://www.argentina.gob.ar/sites/default/files/2026/11/996.-_rs-2026-114860887-apn-directorio_enrege.pdf).
2. [ENReGE — nota oficial del 30/11/2026 sobre la solicitud de acceso](https://www.argentina.gob.ar/noticias/resolucion-enrege-no-9962026-solicitud-de-acceso-la-capacidad-de-transporte-de-energia).

La resolución ordena publicar la solicitud durante cinco días hábiles en ENReGE y CAMMESA y otorga otros cinco días hábiles para proyectos alternativos u oposiciones desde la última publicación. Si no se registran oposiciones fundadas o una alternativa superadora, el acceso se considera otorgado. No se computa una fecha de cierre sin verificar la última publicación.

## Auditoría previa

- Se inspeccionaron HEAD, commits recientes, `.github/workflows/static.yml`, `nodos-estrategicos/index.html`, `data/investment-opportunities.json`, `data/strategic-nodes.json`, `data/provincial-profiles.json`, `data/opex-provincial-2026-h1.json`, `data/news.json`, `assets/investment-export.js`, `assets/profile-comparison.js`, `assets/opex-provincial-2026.js`, `assets/i18n.js` y pruebas existentes.
- El catálogo inicial contenía 186 oportunidades y el nuevo ID/fuente no estaban presentes.
- La interfaz ya tenía filtro `under_evaluation`, jurisdicción y exportación CSV con procedencia; se reutilizó el esquema existente sin añadir un módulo paralelo.
- Se actualizó el contador estático y las aserciones dependientes de 186 a 187; la distribución pasa de 63 a 64 registros con disponibilidad no confirmada y de 9 a 10 en otras etapas. Las etapas principales y los conteos de licitaciones no cambian.

## Archivos modificados

- `data/investment-opportunities.json`
- `nodos-estrategicos/index.html`
- `.github/workflows/static.yml`
- `tests/epec-villa-maria-solar-project.test.js` (nuevo)
- Pruebas de catálogo/resumen actualizadas para el total de 187 y la disponibilidad resultante.
- `research/runs/2026-12-01-inverti-epec-villa-maria-solar-1502.md` (esta bitácora).

## Validación, SHA y publicación

- Validación general de `.github/workflows/static.yml`: `validate=success` (69 pasos completados, sin fallos).
- Prueba específica `tests/epec-villa-maria-solar-project.test.js`: aprobada; comprobó 3 MW, relocalización, etapa regulatoria, filtro por provincia/etapa, CSV, fuentes, fechas y ausencia de monto publicado.
- Pruebas de resumen ejecutivo, RIGI, AMBA I, OPEX, nodos, filtros, JavaScript y seguridad CSV: aprobadas.
- Catálogo final: 187 oportunidades, 187 IDs únicos. Resumen: 160 anunciadas, 5 aprobadas, 10 en construcción, 2 operativas y 10 en otras etapas; disponibilidad: 112 abiertas, 64 no confirmadas y 11 cerradas. Las fechas límite transcurridas se mantienen separadas: 14, de las cuales 4 no tienen resultado posterior confirmado.
- PR [#151](https://github.com/leandrocuellarok-netizen/mapafederal/pull/151): integrado por squash.
- SHA funcional de `main`: `6a2e080d7b4e80d72f713b28c44dac63c1a69b18`.
- Workflow exacto: `.github/workflows/static.yml` (blob `ba0fc6c1a2e76d833b5db0517fee7c9619f98d62`).
- Workflow [46711577921](https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46711577921): job `validate` (success; 69 pasos) y job `deploy` (success).
- GitHub Pages: el paso oficial `Deploy to GitHub Pages` terminó en `success`. La URL de la subpágina no pudo recuperarse mediante verificación HTTP independiente; por eso se informa el resultado oficial del job, no una comprobación visual/HTTP del HTML servido.

## Brechas explícitas

- No se verificó la última fecha de publicación de la resolución en los portales de ENReGE y CAMMESA; por eso no se calculó el plazo de oposición.
- No se verificó una decisión posterior que confirme el acceso, ni inicio de obra, habilitación comercial u operación.
- No se publicó monto de inversión, presupuesto, contratación de proveedores ni contratos.
- La autorización de ingreso como Agente Generador del MEM no equivale a autorización final de acceso ni a puesta en servicio.
- No se modifica el directorio de nodos ni los perfiles OPEX: no se incorporan coordenadas del proyecto sin una fuente cartográfica específica.

La automatización pausada del mapa nacional permanece sin cambios.
