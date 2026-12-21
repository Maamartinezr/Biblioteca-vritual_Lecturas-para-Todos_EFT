# Guía de pruebas y cobertura

## Ejecución reproducible

Desde la carpeta de la aplicación, con Node.js >=22.12 y pnpm 11:

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm test:coverage
pnpm e2e:coverage
pnpm reports:verify
pnpm build
```

`e2e:coverage` levanta Vite en el puerto 5174, espera su respuesta, ejecuta Cypress, verifica los umbrales y detiene ese servidor al terminar. El puerto debe estar libre. La aplicación normal puede permanecer en 5173. El comando usa explícitamente pnpm para no depender de npm.

Antes de cada ejecución de verificación, se eliminan únicamente `.nyc_output/`, `coverage/e2e/` y el resumen de ejecución E2E anterior. Así, el reporte representa una ejecución nueva y no acumula cobertura de intentos previos. La limpieza valida que todas las rutas permanezcan dentro del proyecto y conserva los reportes unitarios.

Para explorar las pruebas manualmente:

```sh
pnpm dev:coverage
# En otra terminal:
pnpm e2e:open
```

`pnpm e2e` requiere ese servidor instrumentado activo. El comando `e2e:verify` añade la verificación CLI de NYC. Para ejecutar todos los procesos de forma automática, usar `pnpm e2e:coverage`.

Si Cypress se inicia desde un proceso Electron que exporta `ELECTRON_RUN_AS_NODE`, retirar esa variable de la terminal actual antes de ejecutar Cypress, con `Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue` en PowerShell.

## Cobertura unitaria y de componentes

Jest utiliza Babel para instrumentar **todos los archivos `.js` y `.jsx` de `src/`**, aunque no se hayan importado en una prueba. Se conservan en el denominador tanto el arranque `main.jsx` como los adaptadores mock. No se excluyen páginas, hooks, Redux, servicios ni handlers.

La configuración exige al menos **90 % en cada métrica global**: sentencias, ramas, funciones y líneas. No se interpreta como un promedio entre métricas ni como porcentaje de pruebas que pasan.

Las pruebas con React Testing Library incluyen renderizado, carga, navegación, filtros, búsquedas, límite por género, disponibilidad, usuarios, fechas, vacíos, errores HTTP y de red, respuestas GraphQL con errores y recuperación mediante reintento. Las pruebas de datos verifican relaciones, ISBN, cantidades y préstamos activos. Redux tiene pruebas de carga, errores, reintentos y solicitudes duplicadas.

Las pruebas de integración consumen los servicios HTTP de la aplicación, interceptados por `setupServer` de MSW. `jest-fixed-jsdom` conserva las API web nativas de Node; la adaptación de URL relativa en `tests/setup.js` reproduce la resolución del navegador. Se transforman las dependencias ESM necesarias para que MSW funcione con Jest. Cada prueba restablece sus handlers y cada suite cierra el servidor.

## Cobertura de código E2E

Vite incorpora `vite-plugin-istanbul` únicamente en modo `coverage`. Cypress recoge `window.__coverage__` mediante `@cypress/code-coverage` y NYC produce los reportes. La compilación de producción normal no se instrumenta.

El alcance abarca **todos los archivos JavaScript de navegador bajo `src/`**, incluidos `main.jsx`, Redux, servicios, mocks y datos. Se excluye exclusivamente `src/mocks/server.js`, adaptador de MSW para Node que no se ejecuta en un navegador. `all: true` incluye archivos no visitados como cobertura cero. No se instrumentan dependencias, pruebas, CSS, portadas ni el worker generado de terceros.

Se exige **51 % como mínimo en cada métrica**, lo que garantiza un valor estrictamente superior al 50 %. El plugin valida el umbral al terminar la ejecución y `nyc check-coverage` lo comprueba también por CLI. La suite exige la presencia de `window.__coverage__`: una aplicación sin instrumentar falla la ejecución.

La instrumentación de Babel/Jest y la transformación de Vite/Istanbul pueden producir diferentes cantidades de sentencias y ramas. Ambos reportes mantienen su propio alcance explícito; sus contadores no se suman ni se mezclan.

## Fallos de red en navegador

Para probar errores, Cypress pausa el worker de la ventana de la aplicación y utiliza `cy.intercept` para responder con fallos controlados. Luego reactiva el mismo worker y verifica que el reintento vuelve a consumir los datos mock normales. No se añaden controles ni endpoints de prueba a la interfaz del producto.

El detalle realiza dos consultas y StrictMode puede iniciar dos juegos de solicitudes. La prueba de fallo de detalle mantiene respuestas consistentes hasta reactivar MSW, evitando que errores distintos compitan entre sí. No se usan esperas de duración fija para sincronizar la interfaz; se esperan peticiones y resultados observables.

## Reportes y control del denominador

| Archivo | Contenido |
| --- | --- |
| `coverage/unit/index.html` | Reporte navegable de Jest. |
| `coverage/unit/coverage-summary.json` | Porcentajes y contadores globales y por archivo. |
| `coverage/unit/coverage-final.json` | Mapa de cobertura unitaria. |
| `coverage/unit/lcov.info` | Cobertura unitaria en formato LCOV. |
| `coverage/unit-tests.json` | Estado y resultados de las pruebas Jest. |
| `coverage/e2e/index.html` | Reporte navegable de NYC/Cypress. |
| `coverage/e2e/coverage-summary.json` | Porcentajes y contadores E2E. |
| `coverage/e2e/coverage-final.json` | Mapa de cobertura E2E. |
| `coverage/e2e/lcov.info` | Cobertura E2E en formato LCOV. |
| `coverage/e2e-tests.json` | Pruebas aprobadas, fallidas, pendientes y omitidas de Cypress. |
| `docs/COBERTURA.json` | Resumen verificado de ambas suites. |

`pnpm reports:verify` compara el inventario real de fuentes con ambos mapas y falla si falta cualquier archivo esperado, si una métrica queda por debajo del umbral o si hay pruebas fallidas, pendientes u omitidas. El resumen se genera solo después de superar estas comprobaciones.

Los reportes HTML están disponibles en la carpeta de entrega. `coverage/` y `.nyc_output/` permanecen ignorados por Git porque son artefactos regenerables. `docs/COBERTURA.json`, la matriz y el informe de resultados son parte de la documentación entregable.

## Límites de la evidencia

La ejecución E2E se realiza en Electron headless sobre Windows, con comprobaciones de escritorio y móvil a 390 px. No equivale a probar todos los navegadores o dispositivos. La cobertura señala código ejecutado; las aserciones y la matriz establecen qué comportamientos se comprobaron. No garantiza ausencia de todos los defectos.

El arranque y el adaptador de navegador pueden conservar cobertura unitaria cero; siguen incluidos y el arranque normal se ejecuta en E2E. Los fallos excepcionales de inicio del service worker se identifican como una limitación en el reporte, sin excluirlos para elevar cifras.

Referencias: [Cypress Code Coverage](https://github.com/cypress-io/code-coverage), [Vite Plugin Istanbul](https://github.com/iFaxity/vite-plugin-istanbul), [Jest Fixed JSDOM](https://github.com/mswjs/jest-fixed-jsdom).

## Extensión institucional y BookClub

Se mantiene el alcance automático de todos los archivos de src, incluidas las nuevas páginas, el formulario, helper, datos y handler POST. La validación técnica permite solo POST /api/bookclub/inscripciones y sigue rechazando CRUD de biblioteca. Las nuevas pruebas verifican validación cliente/servidor, campos, fecha, POST real, confirmación, procesamiento, duplicados y recuperación. Los recorridos de producción están en cypress/production/community.cy.js y no se mezclan con los contadores instrumentados. Detalles en [BOOKCLUB.md](BOOKCLUB.md) y [RESULTADOS.md](RESULTADOS.md).
