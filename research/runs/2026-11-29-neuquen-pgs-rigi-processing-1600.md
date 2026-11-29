# Invertí en Argentina — PGS / Proyecto de Procesamiento aprobado bajo RIGI

- Fecha y hora: 2026-11-29 16:00 ART.
- Repositorio: `leandrocuellarok-netizen/mapafederal`, rama `main`.
- HEAD observado antes de la mejora: `ebbd565bb1f0feba63c11343de8daf271399fdd2`.
- Commit de la mejora: `924e44aaf910d89f6cdd25dc8c2578cfbedda868`.
- Foco principal: Invertí en Argentina. IA Finder Bs. As. no se modificó.
- Cobertura conservada: 24 perfiles jurisdiccionales, 128 nodos estratégicos y 180 oportunidades documentadas. No se agregaron nodos geográficos ni se modificaron los perfiles exportadores.

## Hallazgo y registro incorporado

Se incorporó un registro individual del proyecto de Procesadora de Gas del Sur S.A. (PGS), aprobado bajo el RIGI por Resolución 1977/2026 del Ministerio de Economía, publicada en el Boletín Oficial el 13/11/2026:

- Proyecto: sistema de gasoductos de captación y planta de separación de líquidos de gas natural en la Cuenca Neuquina, con llegada a Tratayén.
- Jurisdicción: Neuquén.
- Etapa material: `under_construction`, porque la resolución reproduce el cronograma presentado por PGS que indica inicio de construcción en mayo de 2026.
- Estado de oportunidad: `unknown`. La aprobación del RIGI no equivale a una licitación abierta, oferta de capital ni contratación disponible para proveedores.
- Inversión en activos computables declarada: USD 1.394.701.392,84. No se presenta como desembolso ejecutado.
- Capacidad total declarada de procesamiento: 1.200 MMSCFD.
- Operación estimada: 01/02/2030.
- Plan de proveedores: la resolución recoge una previsión declarada de contratar proveedores locales para bienes y obras por el 20% de la inversión. No se infieren compras ni contratos ejecutados.

Fuente primaria: Boletín Oficial de la República Argentina, Ministerio de Economía, Resolución 1977/2026:
https://www.boletinoficial.gob.ar/detalleAviso/primera/350288/20261113

La ficha registra publicación y verificación al 29/11/2026, conserva vigencia de convocatoria nula y separa etapa de obra de disponibilidad comercial.

## Archivos modificados

- `data/investment-opportunities.json`: alta de un registro, actualización de `updatedAt` a 2026-11-29 y aclaración de alcance para proyectos RIGI.
- `nodos-estrategicos/index.html`: el total de oportunidades pasó a 180 y ahora se actualiza desde la longitud real del catálogo cargado.
- `.github/workflows/static.yml`: validación específica del ID, jurisdicción, etapa, estado de disponibilidad, monto, fechas, vigencia nula, compromiso de proveedores y contador dinámico.

## Validaciones

- JSON del catálogo parseado; 180 registros y 180 IDs únicos.
- Contrato de oportunidad validado: tipo, alcance provincial, jurisdicción Neuquén, etapa `under_construction`, estado `unknown`, fuente HTTPS, fechas y monto finito.
- No se asignó ventana de convocatoria: `validFrom` y `validUntil` permanecen nulos.
- Se verificó que la ficha no convierte el compromiso de proveedores en compras ejecutadas ni el proyecto en una oportunidad abierta.
- JavaScript inline y suite existente de validación completados por GitHub Actions.
- El contador visible del tablero federal coincide con el catálogo y se actualiza desde los datos cargados.

## GitHub Actions y GitHub Pages

- Workflow exacto: `.github/workflows/static.yml` — `Deploy static content to Pages`.
- Run: 46298434244 — https://github.com/leandrocuellarok-netizen/mapafederal/actions/runs/46298434244
- Job `validate` (141457612084): SUCCESS.
- Job `deploy` (141457677742): SUCCESS.
- Paso `Deploy to GitHub Pages` (`actions/deploy-pages@v5`): SUCCESS; el log informó `Reported success!` para el SHA `924e44aaf910d89f6cdd25dc8c2578cfbedda868`.
- Entorno informado por GitHub: https://leandrocuellarok-netizen.github.io/mapafederal/
- Rutas de las herramientas: https://leandrocuellarok-netizen.github.io/mapafederal/nodos-estrategicos/ y https://leandrocuellarok-netizen.github.io/mapafederal/investment-finder/
- Límite de comprobación: la lectura HTTP externa de ambas rutas no estuvo disponible desde esta sesión. Se confirma el resultado del job de Pages, pero no se afirma una inspección independiente del renderizado en navegador.

## Brechas pendientes

- No se verificaron de manera independiente avance físico, desembolsos, certificaciones, contratos ni compras reales a proveedores.
- La resolución no acredita disponibilidad de participación accionaria, capital para terceros ni una convocatoria de proveedores abierta.
- No se incorporó un marcador cartográfico: la fuente no aporta una parcela o coordenada inequívoca para ubicar la planta y el trazado completo.
- La cobertura nacional de proyectos RIGI continúa dependiendo de resoluciones individualizadas; las cifras agregadas de otras fuentes mantienen sus propios períodos de referencia.
