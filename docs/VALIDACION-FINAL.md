# Validación final — Biblioteca y extensión institucional

Proyecto Lecturas para Todos. Identidad Editorial Natural + Rosa. La historia de fundación en 2018, los clubes y las dinámicas son propuestas ficticias identificadas en pantalla.

## Requisitos comprobados

| Requisito | Evidencia | Estado |
| --- | --- | --- |
| React Router y React Redux | Rutas de inicio, catálogo, detalle, préstamos, Nosotros, BookClub y solicitud; slices y selectores compartidos. | Cumple |
| Menú de cinco opciones | Inicio, Catálogo, Préstamos, Nosotros y BookClub destacado; activo también en la solicitud. | Cumple |
| Marca y diseño responsive | Logo, favicon, eslogan, paleta y fuentes locales; menú móvil en dos filas y pruebas a 390, 768 y 1366 px. | Cumple |
| Usuarios y préstamos | Nombre, libros, autor, ISBN, fechas y estados sin préstamos. | Cumple |
| Catálogo y límite | Búsqueda por título, autor o ISBN; filtro antes de limitar a 10 títulos por género. | Cumple |
| Disponibilidad coherente | 30 títulos, 89 ejemplares = 16 prestados + 73 disponibles; solo préstamos activos. | Cumple |
| REST y GraphQL mock | GET para libros y géneros; consultas HTTP GraphQL para usuarios y relaciones. MSW iniciado antes del render. | Cumple |
| Colección de consulta | Sin autenticación ni CRUD de libros, usuarios o préstamos. | Cumple |
| Nosotros | Historia ficticia, misión, visión, cinco valores, descubrir/compartir/aprender y accesos. | Cumple |
| Cuatro comunidades | Temática, eslogan, descripción, público, imagen aportada por la usuaria, lecturas, actividades y Quiero unirme. | Cumple |
| Selección del club | Preselección por URL, selección única modificable; identificadores inválidos dejan el selector vacío. | Cumple |
| Formulario accesible | Nombre, correo, club y experiencia obligatorios; motivación opcional; mensajes asociados a campos. | Cumple |
| POST de solicitud | Endpoint mock /api/bookclub/inscripciones con campos y fecha; HTTP 201 e identificador. Es la única escritura mock. | Cumple |
| Procesamiento y recuperación | Campos deshabilitados, referencia de bloqueo de duplicados, confirmación real tras respuesta mock, error y reintento con datos retenidos. | Cumple |
| Simulación explícita | Sin correos, cuentas, reservas ni base de datos; contador de referencias volátil sin guardar datos personales. | Cumple |
| Cobertura y regresión | 58 pruebas Jest y 20 E2E aprobadas, incluidos los flujos anteriores. | Cumple |
| Producción | 9 comprobaciones aprobadas, sin instrumentación ni errores de consola o recursos en los recorridos. | Cumple |
| Recursos y documentación | Portadas, imagen institucional y cuatro imágenes BookClub locales, reemplazo, modelos, guías, matriz y reportes incluidos. | Cumple |

## Calidad verificada

| Métrica | Jest / RTL | Cypress E2E |
| --- | --- | --- |
| Sentencias | **97,63 %** · 289/296 | **98,1 %** · 363/370 |
| Ramas | **100 %** · 127/127 | **94,33 %** · 100/106 |
| Funciones | **97,76 %** · 131/134 | **98,59 %** · 140/142 |
| Líneas | **97,34 %** · 257/264 | **98,07 %** · 305/311 |

Los porcentajes corresponden a sentencias, ramas, funciones y líneas de Jest y E2E, respectivamente; los encabezados están en [RESULTADOS.md](RESULTADOS.md). Los umbrales son 90 % y 51 % en cada métrica global. El inventario completo cubre 44 archivos unitarios y 43 de navegador.

Las imágenes BookClub aportadas por la usuaria y el formulario se integran con la identidad existente. Se revisaron capturas de BookClub y del formulario móvil. El contraste de combinaciones principales conserva la corrección de textos pequeños sobre crema y paneles claros. Esa revisión no equivale a una auditoría integral WCAG.

## Evidencias

- [Resultados y límites de cobertura](RESULTADOS.md).
- [Resumen verificado](COBERTURA.json) y [resultados de producción](VALIDACION-PRODUCCION.json).
- [Matriz de pruebas](MATRIZ-PRUEBAS.md) y [documentación BookClub](BOOKCLUB.md).
- [Capturas institucionales y formulario](evidencias/produccion/community.cy.js/).
- [Guía de entrega](GUIA-ENTREGA.md).

El ZIP entrega/Lecturas_para_Todos_EFT.zip incluye código, dist, pruebas, documentación y reportes. La aplicación no se ha publicado en un servicio externo. Los límites de simulación, navegadores y caminos no ejecutados se detallan en [RESULTADOS.md](RESULTADOS.md).
