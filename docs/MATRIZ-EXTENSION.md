# Trazabilidad de los 13 escenarios de la extensión

Los 13 escenarios se ejecutaron dentro de cinco recorridos Cypress. Esta matriz describe comportamientos; no representa un porcentaje de cobertura de código.

| N.º | Escenario solicitado | Prueba en community.cy.js |
| --- | --- | --- |
| 1 | Acceder a Nosotros desde el menú | Navega desde el menú y muestra historia, propósito y comunidades. |
| 2 | Visualizar historia institucional | Comprueba Nuestra historia y la identificación como narrativa ficticia. |
| 3 | Acceder a Únete al BookClub | Navega desde el menú a la ruta BookClub. |
| 4 | Ver los cuatro clubes | Comprueba cuatro tarjetas y sus cuatro nombres. |
| 5 | Seleccionar Órbita Literaria | Preselecciona Órbita, cambia de comunidad y envía un POST mock real. |
| 6 | Abrir el formulario desde una tarjeta | Pulsa Quiero unirme a Órbita Literaria. |
| 7 | Verificar preselección | Comprueba el valor orbita-literaria del selector. |
| 8 | Completar el formulario | Ingresa nombre, correo, experiencia y motivación; cambia el club. |
| 9 | Enviar solicitud | Pulsa Enviar solicitud simulada; observa el estado deshabilitado durante envío. |
| 10 | Ver confirmación | Comprueba título, referencia BC-, club elegido y aclaración de simulación. |
| 11 | Intentar formulario incompleto | Rechaza campos vacíos y correo incorrecto sin fingir una confirmación. |
| 12 | Ver mensajes de validación | Comprueba cuatro errores y mensaje de formato de correo. |
| 13 | Error REST mock | Se recupera de un error REST conservando el formulario: 503, datos retenidos y reintento real con MSW. |

El quinto recorrido verifica además menú, selección, envío y confirmación a 390 px. Las pruebas Jest comprueban el payload y fecha ISO, la prevención síncrona de duplicados, HTTP 400 para entradas inválidas y que el catálogo no cambia tras un POST. Producción verifica las imágenes locales, la recarga del formulario preseleccionado y el regreso al inicio con indicadores inalterados.

Los 12 escenarios originales de biblioteca siguen en [MATRIZ-PRUEBAS.md](MATRIZ-PRUEBAS.md). La cobertura real de código está en [RESULTADOS.md](RESULTADOS.md) y la configuración y modelo en [BOOKCLUB.md](BOOKCLUB.md).
