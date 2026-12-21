import { screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, graphql, HttpResponse, delay } from 'msw';
import { renderApp, server } from '../helpers/renderApp';

test('inicio carga REST y GraphQL reales, deriva estadísticas y navega por Router', async () => {
  const user = userEvent.setup();
  renderApp();
  expect(screen.getAllByRole('status').length).toBeGreaterThan(0);
  expect(await screen.findByTestId('stat-titulos')).toHaveTextContent('30');
  expect(screen.getByTestId('stat-ejemplares')).toHaveTextContent('89');
  expect(screen.getByTestId('stat-prestados')).toHaveTextContent('16');
  expect(screen.getByTestId('stat-disponibles')).toHaveTextContent('73');
  expect(await screen.findByRole('link', { name: 'La casa de los espíritus' })).toBeVisible();
  expect((await screen.findAllByText('Diego Muñoz'))[0]).toBeVisible();
  expect(screen.getByRole('main')).toHaveFocus();
  await user.click(screen.getByRole('link', { name: 'Explorar el catálogo' }));
  expect(await screen.findByRole('heading', { name: 'Nuestro catálogo' })).toBeVisible();
  expect(screen.getAllByTestId('book-card')).toHaveLength(28);
  await user.click(screen.getByRole('button', { name: 'Narrativa' }));
  expect(screen.getAllByTestId('book-card')).toHaveLength(10);
});

test('usuarios muestra libros, autor, ISBN, fechas y estados vacíos', async () => {
  const user = userEvent.setup();
  renderApp('/usuarios');
  const heading = await screen.findByRole('heading', { name: 'Camila Rojas' });
  const camila = heading.closest('section');
  expect(within(camila).getByRole('link', { name: 'Cien años de soledad' })).toBeVisible();
  expect(within(camila).getByRole('link', { name: 'Pedro Páramo' })).toBeVisible();
  expect(within(camila).getByText(/Gabriel García Márquez · ISBN/)).toBeVisible();
  expect(camila.querySelector('time[datetime="2026-12-01"]')).toBeInTheDocument();
  expect(camila.querySelector('time[datetime="2026-12-15"]')).toBeInTheDocument();
  expect(screen.getAllByText('Actualmente no hay préstamos activos.')).toHaveLength(2);
  const input = screen.getByRole('searchbox');
  await user.type(input, 'JOSEFA');
  expect(screen.getByRole('heading', { name: 'Josefa Morales' })).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Camila Rojas' })).not.toBeInTheDocument();
  await user.clear(input);
  await user.type(input, 'lector inexistente');
  expect(
    screen.getByRole('heading', { name: 'No encontramos lectores con ese nombre' }),
  ).toBeVisible();
});

test.each([
  ['libro-1', 'Cien años de soledad', 'Camila Rojas'],
  ['libro-4', 'Pedro Páramo', 'Camila Rojas'],
  ['libro-3', 'El amor en los tiempos del cólera', null],
])('detalle %s relaciona disponibilidad y préstamos HTTP', async (id, title, borrower) => {
  renderApp(`/libros/${id}`);
  expect(screen.getByRole('status')).toHaveTextContent('Estamos preparando');
  expect(await screen.findByRole('heading', { level: 1, name: title })).toBeVisible();
  if (borrower) {
    expect(screen.getByRole('link', { name: borrower })).toBeVisible();
    expect(screen.getByRole('columnheader', { name: 'Devolución prevista' })).toBeVisible();
  } else
    expect(screen.getByText('Este libro no tiene ejemplares prestados actualmente.')).toBeVisible();
  if (id === 'libro-4') expect(screen.getByText('Sin disponibilidad')).toBeVisible();
});

test.each(['http', 'network'])(
  'catálogo explica un fallo %s y se recupera con reintento',
  async (kind) => {
    const user = userEvent.setup();
    server.use(
      http.get(
        '/api/libros',
        () => (kind === 'network' ? HttpResponse.error() : new HttpResponse(null, { status: 503 })),
        { once: true },
      ),
    );
    renderApp('/catalogo');
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar el catálogo.');
    expect(screen.queryByText('Failed to fetch')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Volver a intentar' }));
    expect(await screen.findAllByTestId('book-card')).toHaveLength(28);
  },
);

test('el error de géneros tiene un mensaje específico', async () => {
  server.use(http.get('/api/generos', () => new HttpResponse(null, { status: 500 })));
  renderApp('/catalogo');
  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar los géneros.');
});

test('usuarios explica un error GraphQL y permite reintentar', async () => {
  const user = userEvent.setup();
  server.use(
    graphql.query(
      'UsuariosConPrestamos',
      () => HttpResponse.json({ errors: [{ message: 'Error interno de prueba' }] }),
      { once: true },
    ),
  );
  renderApp('/usuarios');
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No pudimos cargar los usuarios y sus préstamos.',
  );
  await user.click(screen.getByRole('button', { name: 'Volver a intentar' }));
  expect(await screen.findByRole('heading', { name: 'Camila Rojas' })).toBeVisible();
});

test('el inicio muestra un resumen vacío si nadie tiene préstamos', async () => {
  server.use(
    graphql.query('UsuariosConPrestamos', () => HttpResponse.json({ data: { usuarios: [] } })),
  );
  renderApp();
  expect(await screen.findByText('Actualmente no hay préstamos activos.')).toBeVisible();
  expect(await screen.findByTestId('stat-titulos')).toHaveTextContent('30');
});

test('el detalle conserva el mensaje específico de sus préstamos y permite reintentar', async () => {
  const user = userEvent.setup();
  server.use(
    graphql.query('PrestamosPorLibro', () => HttpResponse.json({ errors: [{ message: 'Error' }] })),
  );
  renderApp('/libros/libro-1');
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No pudimos cargar los préstamos de este libro.',
  );
  server.resetHandlers();
  await user.click(screen.getByRole('button', { name: 'Volver a intentar' }));
  expect(await screen.findByRole('heading', { name: 'Cien años de soledad' })).toBeVisible();
});

test('el detalle inexistente muestra error de libro y el enlace recupera el catálogo', async () => {
  const user = userEvent.setup();
  renderApp('/libros/no-existe');
  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar este libro.');
  await user.click(screen.getByRole('link', { name: /Volver al catálogo/ }));
  expect(await screen.findAllByTestId('book-card')).toHaveLength(28);
});

test('una respuesta tardía no reemplaza la ruta actual al abandonar el detalle', async () => {
  const user = userEvent.setup();
  let finish;
  const completed = new Promise((resolve) => {
    finish = resolve;
  });
  server.use(
    http.get('/api/libros/libro-1', async () => {
      await delay(100);
      finish();
      return HttpResponse.json({ id: 'libro-1' });
    }),
  );
  renderApp('/libros/libro-1');
  await user.click(screen.getByRole('link', { name: /Volver al catálogo/ }));
  await completed;
  expect(await screen.findByRole('heading', { name: 'Nuestro catálogo' })).toBeVisible();
  await waitFor(() => expect(screen.getAllByTestId('book-card')).toHaveLength(28));
});

test('Router informa una ruta desconocida y permite volver al inicio', async () => {
  const user = userEvent.setup();
  renderApp('/desconocida');
  expect(
    screen.getByRole('heading', { name: 'Esta página aún no tiene una historia' }),
  ).toBeVisible();
  await user.click(screen.getByRole('link', { name: 'Volver al inicio' }));
  expect(await screen.findByTestId('stat-titulos')).toHaveTextContent('30');
});
