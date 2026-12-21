# Resultados verificados — Biblioteca, Nosotros y BookClub

Validación realizada el 20 de diciembre de 2026 (America/Santiago). El resumen [COBERTURA.json](COBERTURA.json) conserva la hora UTC de verificación y los contadores reales. Se ejecutaron nuevamente las pruebas originales y las de la extensión.

## Cobertura de código

| Métrica | Jest y React Testing Library | Cypress / Istanbul / NYC |
| --- | --- | --- |
| Sentencias | **97,63 %** · 289/296 | **98,1 %** · 363/370 |
| Ramas | **100 %** · 127/127 | **94,33 %** · 100/106 |
| Funciones | **97,76 %** · 131/134 | **98,59 %** · 140/142 |
| Líneas | **97,34 %** · 257/264 | **98,07 %** · 305/311 |
| Umbral por métrica global | ≥90 % | ≥51 % (estrictamente >50 %) |
| Resultado | Cumple las cuatro métricas | Cumple las cuatro métricas |

Jest incluye **44 archivos JavaScript de src**, importados o no. E2E incluye **43 archivos de navegador**: únicamente se excluye el adaptador de MSW para Node. Las nuevas páginas, datos, formulario, servicios y handler BookClub están incluidos. No se mezclan contadores de Jest y E2E ni se interpreta la cantidad de pruebas como cobertura de código. Los contadores difieren por las transformaciones de cada herramienta.

## Ejecución

- Jest: **58 pruebas aprobadas en 8 suites**.
- Cypress E2E: **20 pruebas aprobadas en 4 archivos**, desde una limpieza de artefactos anteriores.
- Producción: **9/9 comprobaciones aprobadas**, sin instrumentación y sin errores de consola o recursos HTTP en esos recorridos.
- No hay pruebas fallidas, pendientes u omitidas. Lint y compilación correctos.
- El catálogo sigue teniendo 30 títulos, 89 ejemplares, 16 prestados y 73 disponibles después de enviar solicitudes BookClub.

La extensión verifica historia institucional ficticia, propósito y valores; cuatro comunidades; preselección y cambio de club; campos obligatorios y correo; POST, fecha e identificador; procesamiento, duplicados, error y reintento. La regresión conserva los recorridos originales de libros, usuarios y préstamos.

## Reportes y reproducción

- [HTML unitario](../coverage/unit/index.html) y [HTML E2E](../coverage/e2e/index.html).
- [Resumen unitario](../coverage/unit/coverage-summary.json) y [resumen E2E](../coverage/e2e/coverage-summary.json).
- [Mapa unitario](../coverage/unit/coverage-final.json) y [mapa E2E](../coverage/e2e/coverage-final.json).
- [LCOV unitario](../coverage/unit/lcov.info) y [LCOV E2E](../coverage/e2e/lcov.info).
- [Ejecución Jest](../coverage/unit-tests.json), [ejecución E2E](../coverage/e2e-tests.json) y [ejecución de producción](VALIDACION-PRODUCCION.json).
- [Matriz de trazabilidad](MATRIZ-PRUEBAS.md), [extensión BookClub](BOOKCLUB.md) y [validación final](VALIDACION-FINAL.md).

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm test:coverage
pnpm e2e:coverage
pnpm reports:verify
pnpm build
pnpm validate:production
pnpm validate:delivery
```

Los reportes HTML y JSON están incluidos en el ZIP. Las pruebas de producción se guardan aparte y no se suman a los porcentajes E2E. La guía [PRUEBAS.md](PRUEBAS.md) explica la instrumentación y los comandos.

## Límites

La cobertura es global, no por archivo. El arranque excepcional fallido y la recarga del service worker no se ejecutaron; main.jsx y el adaptador de navegador permanecen incluidos incluso con cobertura unitaria cero. Los payloads inválidos y el bloqueo síncrono de duplicados tienen pruebas Jest; no todos esos caminos se provocan por UI en E2E. Se verificó Electron headless en Windows, no todos los navegadores. Los clubes y la biblioteca son ficticios; no se envían correos ni se almacenan inscripciones reales.
