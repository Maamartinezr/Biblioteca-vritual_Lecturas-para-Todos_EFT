# Matriz de trazabilidad de pruebas

Los 12 escenarios mínimos del enunciado se relacionan con aserciones concretas en Cypress. Todos están implementados y fueron ejecutados. La cobertura funcional de esta matriz es **12/12 escenarios (100 %)**; este valor no es cobertura de código. La cobertura de código se obtiene por separado con Istanbul y NYC, y se publica en `RESULTADOS.md` y `COBERTURA.json`.

| N.º | Escenario mínimo | Archivo y prueba E2E | Evidencia comprobada |
| --- | --- | --- | --- |
| 1 | Ingreso directo al inicio | `library.cy.js`: ingresa directamente y muestra indicadores coherentes | URL inicial accesible, navegación y título visibles sin login. |
| 2 | Indicadores | `library.cy.js`: ingresa directamente y muestra indicadores coherentes | 30 títulos, 89 ejemplares, 16 prestados, 73 disponibles. |
| 3 | Acceso al catálogo | `library.cy.js`: navega al catálogo y limita Narrativa a 10 libros | Enlace desde inicio, filtros y tarjetas visibles. |
| 4 | Filtrado por género | `library.cy.js`: navega al catálogo y limita Narrativa a 10 libros | Narrativa devuelve 10 y Poesía 5 tarjetas. |
| 5 | Límite de 10 libros | `library.cy.js`: navega al catálogo…; busca antes de aplicar el límite… | Narrativa tiene 12 datos, muestra 10; buscar un título fuera del primer grupo lo encuentra. |
| 6 | Búsqueda | `library.cy.js`: busca antes de aplicar el límite…; `search-navigation.cy.js`: busca por autor sin tildes y por ISBN | Búsquedas por título, autor sin tildes e ISBN con cantidades esperadas. |
| 7 | Detalle | `library.cy.js`: abre detalle y consulta usuarios y fechas | Ruta de detalle, título y usuario asociado. |
| 8 | Usuarios con préstamos | `library.cy.js`: consulta usuarios con varios préstamos y usuarios sin préstamos | Camila aparece con dos títulos; Josefa no tiene préstamos activos. |
| 9 | Fechas de préstamo y devolución | `library.cy.js`: abre detalle y consulta usuarios y fechas | Elementos time visibles con fechas 2026-12-01 y 2026-12-15. |
| 10 | Libros agotados | `library.cy.js`: muestra libros agotados y libros sin préstamos | Pedro Páramo indica «Sin disponibilidad». |
| 11 | Resultados vacíos | `library.cy.js`: busca antes de aplicar el límite…; `search-navigation.cy.js`: muestra usuarios inexistentes… | Mensajes de vacío, limpieza y recuperación de tarjetas o usuarios. |
| 12 | Errores de consulta | `errors.cy.js`: explica un fallo de red REST…; explica errores GraphQL HTTP 200…; reintenta un detalle fallido… | Mensajes específicos, ausencia de «Failed to fetch», reintento y recuperación con MSW. |

## Comprobaciones complementarias

| Requerimiento | Pruebas |
| --- | --- |
| Fechas, autor e ISBN en préstamos de usuarios | Jest: usuarios muestra libros, autor, ISBN, fechas y estados vacíos. |
| Préstamos activos y disponibilidad coherente | Jest: disponibilidad, estadísticas, relaciones e ISBN; integración REST y GraphQL. |
| Libros sin préstamos | Cypress: muestra libros agotados y libros sin préstamos; Jest: detalle libro-3. |
| Carga y errores recuperables | Jest: QueryState, catálogo con error HTTP/de red, géneros, usuarios con errores GraphQL y detalle. |
| Protección ante respuestas tardías | Jest: una respuesta tardía no reemplaza la ruta actual al abandonar el detalle; StrictMode activo. |
| Portadas de reemplazo | Jest: portada fallida; Cypress: usa una portada local de reemplazo si falla la imagen original. |
| Responsive | Cypress: permite navegar en móvil sin desbordar la página; 390 px de ancho. |
| Navegación y foco | Cypress: respeta el historial y ofrece un enlace para saltar al contenido; Jest: foco del main y navegación Router. |
| Rutas inexistentes | Cypress: ofrece una salida en rutas inexistentes y errores de detalle; Jest: Router informa una ruta desconocida… |
| Estado global y deduplicación | Jest: carga, errores y reintentos Redux; evita solicitudes duplicadas mientras hay una consulta pendiente. |

Los archivos E2E están en [cypress/e2e](../cypress/e2e/). Los tests unitarios y de integración están en [tests](../tests/). Los conteos reales de ejecución se conservan en `coverage/unit-tests.json` y `coverage/e2e-tests.json`.

## Extensión institucional y BookClub

Los trece escenarios adicionales están implementados, ejecutados y trazados en [MATRIZ-EXTENSION.md](MATRIZ-EXTENSION.md). Se mantienen separados de los doce escenarios originales; ambos conjuntos se verificaron en la ejecución actual. Los porcentajes de código se consultan en RESULTADOS.md.

