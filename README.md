# Lecturas para Todos

Aplicación académica de consulta de libros, disponibilidad, usuarios y préstamos. Su objetivo es facilitar el acceso a la información de la biblioteca **Lecturas para Todos**, bajo el eslogan «Un mundo de historias al alcance de todos».

El catálogo, los usuarios de la biblioteca y los préstamos son exclusivamente de consulta. La extensión BookClub permite enviar una solicitud de interés a un endpoint mock; no registra usuarios de biblioteca ni modifica libros o préstamos. No hay login, base de datos ni un servidor backend externo. Todos los datos e historias institucionales son ficticios.

## Entrega final

Aplicación validada y compilada para la Evaluación Final Transversal, incluida la extensión Nosotros y BookClub. Hay 58 pruebas Jest y 20 pruebas E2E aprobadas, con cobertura global superior al 90 % en las cuatro métricas unitarias y superior al 50 % en las cuatro métricas E2E. La versión compilada pasó además 9 verificaciones de producción, incluidas REST, GraphQL, inscripción simulada, recarga de enlaces directos y navegación en móvil, tableta y escritorio.

Consultar el [informe final de requisitos](docs/VALIDACION-FINAL.md) y la [guía de entrega y demostración](docs/GUIA-ENTREGA.md). El paquete comprimido se guarda en `entrega/Lecturas_para_Todos_EFT.zip` e incluye código, compilación, documentación, pruebas, capturas y reportes de cobertura.

## Requisitos e instalación

Node.js >=22.12 y pnpm 11. Desde esta carpeta:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abrir la dirección que indique Vite (normalmente http://127.0.0.1:5173). El service worker requiere localhost o HTTPS. No abrir index.html con file://.

```sh
pnpm lint
pnpm build
pnpm preview
pnpm test
pnpm test:coverage
pnpm e2e:coverage
pnpm reports:verify
pnpm validate:production
pnpm validate:delivery
pnpm e2e:open
pnpm e2e
```

`pnpm test:coverage` exige **90 % en cada métrica global** e incluye todos los archivos JavaScript de `src/`, incluso los no ejecutados. `pnpm e2e:coverage` inicia automáticamente un servidor instrumentado en el puerto 5174, ejecuta Cypress, exige **51 % en cada métrica de código E2E** y detiene ese servidor al terminar. `pnpm reports:verify` comprueba los porcentajes, el inventario de archivos y que no haya pruebas fallidas u omitidas. No se mezcla la cobertura unitaria con la E2E.

Para usar `e2e:open` o `e2e` de forma manual, mantener `pnpm dev:coverage` activo en otra terminal. Los reportes HTML se generan en [coverage/unit/index.html](coverage/unit/index.html) y [coverage/e2e/index.html](coverage/e2e/index.html). Consultar la [guía de pruebas](docs/PRUEBAS.md), la [matriz de trazabilidad](docs/MATRIZ-PRUEBAS.md) y los [resultados verificados](docs/RESULTADOS.md).

`pnpm validate:production` comprueba una compilación existente de `dist/`, sin instrumentación, mediante un servidor temporal en el puerto 4173. Ejecutar antes `pnpm build`. `pnpm validate:delivery` revisa datos, recursos, contraste de combinaciones principales, documentación, resultados de producción y reportes. Estas comprobaciones de producción están separadas de la medición E2E instrumentada y no alteran sus contadores.

## Tecnologías y estructura

React, JavaScript, Vite, React Router, Redux Toolkit, React Redux, Tailwind CSS, MSW, GraphQL, Jest, React Testing Library, Cypress y ESLint. Inter y Playfair Display se sirven localmente mediante Fontsource.

```text
src/
  components/    # layout, books, users, dashboard, common
  pages/         # inicio, catálogo, detalle, usuarios y 404
  hooks/         # carga de datos compartidos
  store/         # slices de libros y usuarios, selectores y store
  services/      # HTTP, REST y GraphQL
  mocks/         # datos únicos, handlers y adaptadores navegador/Node
  utils/         # filtros, fechas, disponibilidad y estadísticas
  styles/        # Tailwind y variables de identidad visual
tests/           # pruebas unitarias e integración
cypress/         # recorridos de navegador
public/          # favicon, worker y portadas SVG locales
docs/            # decisiones y estado de validación
```

## Funcionalidades y rutas

| Ruta | Función |
| --- | --- |
| `/` | Indicadores reales de la colección, libros destacados y préstamos activos. |
| `/catalogo` | Búsqueda por título, autor o ISBN, filtro por género, máximo de 10 resultados por género. |
| `/libros/:id` | Autor, ISBN, género, ejemplares, disponibilidad y usuarios con préstamos activos y fechas. |
| `/usuarios` | Búsqueda de usuarios y consulta de sus libros y fechas. |
| `/nosotros` | Historia institucional ficticia, misión, visión, valores y propósito. |
| `/bookclub` | Cuatro comunidades temáticas, lecturas sugeridas y actividades propuestas. |
| `/bookclub/inscripcion?club=orbita-literaria` | Solicitud de interés con comunidad preseleccionada y modificable. |
| Otras | Mensaje de página no encontrada y enlace al inicio. |

La búsqueda ignora mayúsculas y tildes. Se filtra antes de aplicar el límite. Los indicadores cuentan toda la colección, no los resultados visibles. Las fechas se muestran con configuración es-CL y zona UTC.

## API REST mock

| Endpoint GET | Respuesta |
| --- | --- |
| `/api/libros` | Los 30 títulos con disponibilidad derivada de préstamos activos. |
| `/api/libros/:id` | Libro individual o 404. |
| `/api/generos` | Géneros únicos. |

### Solicitudes de interés BookClub

`POST /api/bookclub/inscripciones` recibe `nombre`, `correo`, `bookclubId`, `experiencia`, `motivacion` (puede estar vacía) y `fechaSolicitud` en formato ISO. El mock valida los campos y devuelve HTTP 201 con `{ id, mensaje, simulada: true }`. Los datos malformados o inválidos devuelven HTTP 400. No se conserva información personal: solo se genera un identificador mediante un contador volátil.

El formulario valida nombre, correo, selección de una comunidad y experiencia lectora. Cada tarjeta abre el formulario con su club preseleccionado; la selección se puede cambiar. Durante el POST se deshabilitan los campos y se impiden envíos duplicados. Los errores conservan los datos para reintentar; el éxito muestra el identificador y explica que no existe inscripción ni correo real.

### Nosotros y comunidades

La historia de una biblioteca fundada en 2018 es narrativa ficticia, identificada como tal en pantalla. La página incluye misión, visión, cinco valores y los pilares descubrir, compartir y aprender. La imagen institucional SVG es original del proyecto. Los cuatro BookClubs utilizan imágenes aportadas por la usuaria, servidas localmente en marcos del mismo ancho y altura, sin deformación. Órbita Literaria enfoca al astronauta y Austen llena todo el ancho con la versión horizontal y recorte centrado. El generador `node scripts/generate-community-art.mjs` conserva las ilustraciones SVG originales y no sobrescribe esas fotografías e imágenes.

| Comunidad | Temática |
| --- | --- |
| Órbita Literaria | Ciencia ficción. |
| El Salón de Austen | Literatura de Jane Austen. |
| The English Reading Room | Literatura inglesa, con lecturas posibles en español. |
| Mentes Curiosas | Ciencia e investigación. |

Son propuestas académicas, sin fechas reales, cupos ni integrantes anunciados. Más detalles, modelo y trazabilidad en [docs/BOOKCLUB.md](docs/BOOKCLUB.md).

## API GraphQL mock

Las consultas son solicitudes HTTP POST a `/graphql` con `{ query, variables }`. No son llamadas locales a funciones de datos.

```graphql
query UsuariosConPrestamos {
  usuarios {
    id nombre correo
    prestamos {
      id fechaPrestamo fechaDevolucionPrevista
      libro { id titulo autor ISBN }
    }
  }
}

query PrestamosPorLibro($libroId: ID!) {
  prestamos(libroId: $libroId) {
    id fechaPrestamo fechaDevolucionPrevista
    usuario { id nombre }
  }
}
```

MSW reconoce estas operaciones y devuelve respuestas mock; no es un servidor GraphQL general ni valida un esquema completo. El worker se inicia antes de renderizar React, tanto en desarrollo como en la compilación de demostración.

## Modelo de datos

- Libro: `id`, `titulo`, `autor`, `ISBN`, `genero`, `portada`, `totalCopias`. La respuesta REST incorpora `copiasPrestadas` y `copiasDisponibles` calculadas.
- Usuario: `id`, `nombre`, `correo` ficticio bajo example.com.
- Préstamo: `id`, `usuarioId`, `libroId`, `fechaPrestamo`, `fechaDevolucionPrevista`, `estado`.

Hay 30 libros, 12 usuarios y 17 préstamos (16 activos y uno devuelto). Narrativa tiene 12 títulos para comprobar el límite. ISBN-13 sintéticos con dígito verificador válido: no identifican ediciones comerciales. Las fechas son datos fijos del ejercicio. Las portadas SVG son composiciones originales de ejemplo, no portadas editoriales oficiales. Se pueden regenerar con `node scripts/generate-covers.mjs`.

## Decisiones

Redux se incluye por exigencia de la rúbrica. Almacena catálogo, géneros, usuarios, préstamos y estados de consultas compartidas. Búsquedas, detalle y formulario BookClub mantienen estado local. No se guarda información en localStorage ni se añade Redux innecesariamente al formulario. El POST BookClub es la única escritura mock y no cambia la colección ni sus usuarios o préstamos.

Se utilizan componentes por archivo, servicios separados y selectores memoizados. Las consultas fallidas ofrecen reintento y mensajes específicos. La interfaz incluye navegación por teclado, enlace para saltar al contenido, indicadores de estado con texto, tablas desplazables y adaptación móvil.

Ver [docs/RESULTADOS.md](docs/RESULTADOS.md) para el estado real de validación de esta entrega.
