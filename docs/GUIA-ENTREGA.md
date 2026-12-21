# Guía de entrega y demostración

## Archivo que se entrega

El archivo final es `entrega/Lecturas_para_Todos_EFT.zip`. Contiene una carpeta `Lecturas_para_Todos_EFT` con:

- Código fuente React y servicios REST/GraphQL mock.
- Datos ficticios, portadas SVG, favicon y worker MSW.
- Configuraciones y archivo de bloqueo de pnpm.
- Pruebas Jest/React Testing Library, Cypress E2E y validación de producción.
- Compilación `dist/` lista para servir en localhost o HTTPS.
- Reportes completos de cobertura, resultados JSON, documentación y capturas.

No incluye `node_modules`, el caché `.nyc_output`, el historial Git, los binarios de Cypress ni copias del propio ZIP. Las dependencias se reinstalan con el archivo de bloqueo. La primera instalación requiere acceso al registro de paquetes y descarga del navegador de Cypress.

## Ejecutar la aplicación

Descomprimir el ZIP, abrir una terminal en la carpeta que contiene `package.json` y ejecutar, con Node.js >=22.12 y pnpm 11:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abrir http://127.0.0.1:5173 o el puerto que indique Vite. Para utilizar la compilación:

```sh
pnpm build
pnpm preview
```

El puerto de preview habitual es 4173. No abrir `index.html` mediante file://. La aplicación utiliza un service worker, por lo que debe servirse en localhost o HTTPS. No requiere credenciales, base de datos ni backend externo.

El despliegue preparado utiliza la raíz del sitio. Un servidor estático externo debe devolver `index.html` para las rutas de React Router y servir `mockServiceWorker.js` desde la raíz. No se ha realizado un despliegue público.

## Verificación completa

```sh
pnpm lint
pnpm test:coverage
pnpm e2e:coverage
pnpm reports:verify
pnpm build
pnpm validate:production
pnpm validate:delivery
```

Los puertos 5174 y 4173 deben estar libres para los servidores temporales de las comprobaciones. `validate:production` inicia y detiene su propio preview. Su configuración no carga el plugin de cobertura y sus resultados se guardan aparte.

Si el proyecto se mueve a otra ruta, regenerar las dos suites de cobertura antes de ejecutar `reports:verify`: los mapas de cobertura incluyen las rutas absolutas del equipo que los generó. Los reportes HTML incluidos se pueden consultar directamente sin regenerarlos.

Desde PowerShell, se puede volver a crear el ZIP después de una validación correcta:

```powershell
& .\scripts\package-delivery.ps1
```

El script verifica los entregables antes de empaquetar y revisa el inventario del ZIP terminado. Si la terminal hereda `ELECTRON_RUN_AS_NODE` de una aplicación Electron, consultar la solución en [PRUEBAS.md](PRUEBAS.md).

## Demostración sugerida para la evaluación

1. Abrir Inicio: explicar la diferencia entre **30 títulos** y **89 ejemplares**. Mostrar 16 prestados y 73 disponibles.
2. Abrir Catálogo y elegir Narrativa: existen 12 títulos en los datos, pero se muestran como máximo 10. Buscar «Hijo de ladrón» para demostrar que la búsqueda ocurre antes de limitar.
3. Buscar por autor «garcia» o ISBN `9789560000019`. Mostrar también un término inexistente y limpiar los filtros.
4. Abrir «Cien años de soledad»: consultar autor, ISBN, 4 ejemplares, 2 préstamos, 2 disponibles, usuarios y fechas. Recargar la página para demostrar el acceso directo a la ruta.
5. Consultar «Pedro Páramo» para mostrar un libro agotado y «El amor en los tiempos del cólera» para mostrar uno sin préstamos activos.
6. En Usuarios, buscar «Camila» para mostrar dos préstamos; buscar «Josefa» para mostrar una usuaria sin préstamos activos.
7. Explicar que los componentes consumen HTTP: REST entrega catálogo, detalle y géneros; GraphQL entrega usuarios y relaciones de préstamos. MSW intercepta las solicitudes antes del primer render.
8. Mostrar el estado compartido con Redux y las rutas de React Router. Las búsquedas y la consulta puntual del detalle utilizan estado local.
9. Abrir los [reportes unitarios](../coverage/unit/index.html), los [reportes E2E](../coverage/e2e/index.html) y la [matriz de trazabilidad](MATRIZ-PRUEBAS.md). Distinguir cobertura de código de cobertura de escenarios.

## Datos y límites del proyecto

Todos los usuarios, correos, préstamos y cantidades son ejemplos académicos. Los ISBN tienen formato y dígito verificador válidos, pero son sintéticos y no representan ediciones comerciales. Las portadas son composiciones originales de ejemplo.

La biblioteca permite consultar información. BookClub añade exclusivamente una solicitud de interés mock: no registra préstamos ni devoluciones, no administra libros o usuarios, no crea cuentas ni guarda datos en una base real. Los resultados corresponden a Electron en Windows y no se presentan como certificación de todos los navegadores ni como auditoría completa de accesibilidad.

## Demostración de la extensión

Abrir Nosotros desde el menú para mostrar historia ficticia, misión, visión y valores. Abrir BookClub para revisar las cuatro comunidades y sus actividades. Pulsar Quiero unirme en Órbita Literaria, comprobar la selección, cambiarla si se desea y usar datos ficticios (por ejemplo lectora@example.com). Completar la experiencia, enviar y mostrar la referencia de confirmación simulada. Los errores de servicio se demuestran mediante las pruebas automatizadas, sin añadir controles de fallo a la interfaz. Ver [BOOKCLUB.md](BOOKCLUB.md).
