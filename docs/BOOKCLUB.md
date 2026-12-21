# Extensión institucional y comunidades BookClub

## Alcance y navegación

El menú superior contiene **Inicio, Catálogo, Préstamos, Nosotros y Únete al BookClub**. Préstamos mantiene la ruta `/usuarios` para conservar enlaces existentes. BookClub se destaca como botón y permanece activo en la ruta de inscripción. El logotipo, eslogan y navegación son compartidos por todas las páginas. En móvil, los cinco enlaces se distribuyen en dos filas sin ocultar opciones.

La biblioteca continúa siendo de consulta. El único POST adicional expresa interés en una comunidad ficticia; no modifica libros, usuarios registrados ni préstamos y no crea una cuenta.

## Nosotros

`/nosotros` presenta historia, misión, visión, cinco valores y los pilares descubrir, compartir y aprender. La fundación en 2018 es una narrativa ficticia de identidad, identificada explícitamente en la página. Los accesos conducen al catálogo y a BookClub.

## Comunidades

Los datos se centralizan en `src/data/bookclubs.js` y el contenido institucional en `src/data/institution.js`. No hay una base de datos ni servicios de comunidades reales.

| Identificador | Nombre | Temática |
| --- | --- | --- |
| `orbita-literaria` | Órbita Literaria | Ciencia ficción. |
| `salon-austen` | El Salón de Austen | Literatura de Jane Austen. |
| `english-reading-room` | The English Reading Room | Literatura inglesa. No exige saber inglés. |
| `mentes-curiosas` | Mentes Curiosas | Ciencia e investigación. |

Cada tarjeta presenta una imagen local, categoría, eslogan, descripción, público al que se dirige, cuatro lecturas sugeridas, cuatro actividades propuestas y el enlace «Quiero unirme». Las actividades se despliegan con un elemento details accesible mediante teclado.

Las reglas de encuentros virtuales o presenciales, dos encuentros mensuales y participación gratuita son propuestas ficticias, no compromisos de una institución real. No se anuncian fechas, horarios, integrantes o cupos.

La imagen institucional de Nosotros sigue siendo una ilustración SVG original. Las cuatro imágenes de BookClub fueron aportadas por la usuaria: img3.jpeg para Mentes Curiosas, img4.jpg para The English Reading Room, Persuasion Floral Canvas Display.png para El Salón de Austen e img2.jpeg para Órbita Literaria. Se copiaron al proyecto con nombres descriptivos; no se modificaron los archivos originales. Las imágenes llenan todo el ancho de las tarjetas, con altura uniforme de 320 px en escritorio y 240 px en móvil. Se usa object-fit: cover para conservar las proporciones sin deformación. Órbita Literaria desplaza el encuadre al 80 % vertical para mostrar al astronauta. Austen utiliza la versión horizontal PNG con object-fit: cover y encuadre centrado: llena todo el ancho y conserva la misma altura que las demás tarjetas, sin deformación. El generador SVG conserva las ilustraciones anteriores y no sobrescribe los archivos aportados.

## Formulario y validación

El enlace de cada tarjeta lleva a `/bookclub/inscripcion?club=<id>`. La URL preselecciona un solo club y el usuario puede cambiarlo antes de enviar. Los enlaces sin identificador o con uno desconocido muestran una selección vacía, sin bloquear la página.

Campos obligatorios: nombre completo, correo con formato básico válido, club conocido y experiencia lectora. La motivación es opcional. Los errores identifican el campo con `aria-invalid` y `aria-describedby`; el resumen recibe foco al intentar enviar datos inválidos.

Las experiencias permitidas son `comenzando`, `ocasional`, `frecuente` y `apasionado`, con las descripciones solicitadas en pantalla. El payload recorta los espacios exteriores del nombre, correo y motivación y agrega una fecha ISO al pulsar enviar.

Durante el POST se muestran estado de envío y campos deshabilitados. Una referencia síncrona evita también duplicados antes de que React termine de actualizar el botón. Los errores de red o HTTP muestran un mensaje comprensible y conservan los campos. La confirmación incluye un identificador y un enlace para volver a los clubes. No se guarda progreso en localStorage.

## Contrato REST mock

```http
POST /api/bookclub/inscripciones
Content-Type: application/json
```

Ejemplo ficticio de solicitud:

```json
{
  "nombre": "Lectora de ejemplo",
  "correo": "lectora@example.com",
  "bookclubId": "orbita-literaria",
  "experiencia": "frecuente",
  "motivacion": "Compartir nuevas lecturas.",
  "fechaSolicitud": "2026-12-20T12:30:00.000Z"
}
```

Respuesta HTTP 201 de ejemplo:

```json
{
  "id": "BC-0001",
  "mensaje": "Solicitud simulada recibida.",
  "simulada": true
}
```

JSON malformado, campos obligatorios ausentes, selección desconocida, correo inválido o fecha inválida producen HTTP 400. El handler está en `src/mocks/handlers/bookclub.js` y se incorpora a los mismos adaptadores MSW del navegador y Node. El cliente utiliza `src/services/rest/bookclub.js` y el helper HTTP existente.

El mock no almacena solicitudes ni datos personales. Conserva únicamente un contador volátil para los identificadores; se reinicia al reiniciar el módulo. No envía correos ni interactúa con servicios externos. La confirmación solo aparece tras recibir una respuesta del POST.

## Pruebas y regresión

- `tests/unit/bookclub.test.js`: modelo, validaciones, fecha, JSON inválido, HTTP 201/400, red y catálogo inalterado.
- `tests/integration/community.test.jsx`: Nosotros, cuatro tarjetas, selección, validación, envío, campos deshabilitados, prevención de duplicados y reintento.
- `cypress/e2e/community.cy.js`: los trece escenarios de la extensión agrupados en cinco recorridos, incluido error REST y móvil.
- `cypress/production/community.cy.js`: imágenes, navegación, recarga, formulario móvil y confirmación sobre dist sin instrumentación.

Se reejecutaron también las pruebas originales del catálogo, préstamos, usuarios, filtros, errores y disponibilidad. Los umbrales siguen siendo 90 % en las cuatro métricas globales de Jest y 51 % en las cuatro de E2E. No se excluyeron las nuevas páginas, formulario, helper o handler del denominador.

Ver [RESULTADOS.md](RESULTADOS.md), [MATRIZ-PRUEBAS.md](MATRIZ-PRUEBAS.md) y [VALIDACION-FINAL.md](VALIDACION-FINAL.md) para resultados y evidencias.
