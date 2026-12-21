import { screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse, delay } from 'msw';
import { renderApp, server } from '../helpers/renderApp';

const fillForm = async (user) => {
  await user.type(screen.getByLabelText('Nombre completo *'), 'Lectora de ejemplo');
  await user.type(screen.getByLabelText('Correo electrónico *'), 'lectora@example.com');
  await user.selectOptions(screen.getByLabelText('Experiencia como lector *'), 'frecuente');
};
test('Nosotros muestra historia ficticia, misión, visión, valores y accesos', async () => {
  const user = userEvent.setup();
  renderApp('/');
  await user.click(screen.getByRole('link', { name: 'Nosotros' }));
  expect(screen.getByRole('heading', { name: 'Nuestra historia' })).toBeVisible();
  expect(screen.getByText(/Historia institucional ficticia/)).toHaveTextContent('2018');
  expect(screen.getByRole('heading', { name: 'Nuestra misión' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Nuestra visión' })).toBeVisible();
  for (const title of [
    'Inclusión',
    'Curiosidad',
    'Comunidad',
    'Conocimiento',
    'Imaginación',
    'Descubrir',
    'Compartir',
    'Aprender',
  ])
    expect(screen.getByRole('heading', { name: title })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Explorar el catálogo' })).toHaveAttribute(
    'href',
    '/catalogo',
  );
  expect(
    within(screen.getByRole('navigation')).getByRole('link', { name: 'Nosotros' }),
  ).toHaveAttribute('aria-current', 'page');
});
test('BookClub muestra cuatro tarjetas y preselecciona el club de cada enlace', async () => {
  const user = userEvent.setup();
  renderApp('/bookclub');
  expect(screen.getAllByTestId('club-card')).toHaveLength(4);
  expect(screen.getByText(/No es obligatorio saber inglés/)).toBeVisible();
  expect(screen.getByText(/Comunidades ficticias/)).toBeVisible();
  for (const details of screen.getAllByText('Lo que compartiremos')) await user.click(details);
  expect(screen.getByText('Debates sobre futuros posibles')).toBeVisible();
  await user.click(screen.getByRole('link', { name: 'Quiero unirme a Órbita Literaria' }));
  expect(screen.getByLabelText('BookClub de interés *')).toHaveValue('orbita-literaria');
  expect(screen.getByRole('link', { name: /Volver a los BookClubs/ })).toHaveAttribute(
    'href',
    '/bookclub',
  );
});
test.each(['/bookclub/inscripcion', '/bookclub/inscripcion?club=inexistente'])(
  'un enlace sin club válido permite seleccionar una comunidad: %s',
  async (path) => {
    const user = userEvent.setup();
    renderApp(path);
    const select = screen.getByLabelText('BookClub de interés *');
    expect(select).toHaveValue('');
    await user.selectOptions(select, 'salon-austen');
    expect(select.selectedOptions).toHaveLength(1);
    expect(select).toHaveValue('salon-austen');
  },
);
test('el formulario bloquea datos incompletos, valida correo y conserva los mensajes accesibles', async () => {
  const user = userEvent.setup();
  renderApp('/bookclub/inscripcion');
  await user.click(screen.getByRole('button', { name: 'Enviar solicitud simulada' }));
  expect(screen.getByText('Escribe tu nombre completo.')).toBeVisible();
  expect(screen.getByText('Escribe un correo electrónico válido.')).toBeVisible();
  expect(screen.getByText('Selecciona un BookClub.')).toBeVisible();
  expect(screen.getByText('Selecciona tu experiencia como lector.')).toBeVisible();
  expect(screen.getByLabelText('Correo electrónico *')).toHaveAttribute('aria-invalid', 'true');
  await user.type(screen.getByLabelText('Nombre completo *'), 'Lectora');
  await user.type(screen.getByLabelText('Correo electrónico *'), 'correo-incorrecto');
  await user.click(screen.getByRole('button', { name: 'Enviar solicitud simulada' }));
  expect(screen.queryByText('Escribe tu nombre completo.')).not.toBeInTheDocument();
  expect(screen.getByText('Escribe un correo electrónico válido.')).toBeVisible();
  expect(screen.queryByText('¡Solicitud simulada recibida!')).not.toBeInTheDocument();
});
test('un envío al mock confirma la comunidad elegida y permite volver a los clubes', async () => {
  const user = userEvent.setup();
  renderApp('/bookclub/inscripcion?club=orbita-literaria');
  await fillForm(user);
  await user.selectOptions(screen.getByLabelText('BookClub de interés *'), 'mentes-curiosas');
  await user.type(
    screen.getByLabelText(/¿Por qué te gustaría participar/),
    'Me interesa la divulgación.',
  );
  await user.click(screen.getByRole('button', { name: 'Enviar solicitud simulada' }));
  expect(screen.getByRole('button', { name: /Enviando solicitud/ })).toBeDisabled();
  expect(
    await screen.findByRole('heading', { name: '¡Solicitud simulada recibida!' }),
  ).toBeVisible();
  expect(screen.getByText('Mentes Curiosas', { selector: 'strong' })).toBeVisible();
  expect(screen.getByText(/No existe una inscripción real/)).toBeVisible();
  expect(screen.getByText(/^BC-\d+$/)).toBeVisible();
  await user.click(screen.getByRole('link', { name: 'Volver a los BookClubs' }));
  expect(screen.getAllByTestId('club-card')).toHaveLength(4);
});
test('el envío evita duplicados y transmite campos y fecha al servicio HTTP', async () => {
  const user = userEvent.setup();
  let payload;
  const receive = jest.fn(async ({ request }) => {
    payload = await request.json();
    await delay(150);
    return HttpResponse.json({ id: 'BC-TEST', simulada: true }, { status: 201 });
  });
  server.use(http.post('/api/bookclub/inscripciones', receive));
  renderApp('/bookclub/inscripcion?club=orbita-literaria');
  await fillForm(user);
  const form = screen.getByRole('form', { name: 'Solicitud de interés BookClub' });
  fireEvent.submit(form);
  fireEvent.submit(form);
  expect(form).toHaveAttribute('aria-busy', 'true');
  expect(screen.getByLabelText('Nombre completo *')).toBeDisabled();
  expect(
    await screen.findByRole('heading', { name: '¡Solicitud simulada recibida!' }),
  ).toBeVisible();
  expect(receive).toHaveBeenCalledTimes(1);
  expect(payload).toMatchObject({
    nombre: 'Lectora de ejemplo',
    correo: 'lectora@example.com',
    bookclubId: 'orbita-literaria',
    experiencia: 'frecuente',
    motivacion: '',
  });
  expect(new Date(payload.fechaSolicitud).toISOString()).toBe(payload.fechaSolicitud);
});
test('un fallo del servicio conserva los campos y permite reintentar', async () => {
  const user = userEvent.setup();
  server.use(
    http.post('/api/bookclub/inscripciones', () => new HttpResponse(null, { status: 503 }), {
      once: true,
    }),
  );
  renderApp('/bookclub/inscripcion?club=salon-austen');
  await fillForm(user);
  await user.click(screen.getByRole('button', { name: 'Enviar solicitud simulada' }));
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No pudimos enviar tu solicitud simulada.',
  );
  expect(screen.getByLabelText('Nombre completo *')).toHaveValue('Lectora de ejemplo');
  expect(screen.getByLabelText('BookClub de interés *')).toHaveValue('salon-austen');
  await user.click(screen.getByRole('button', { name: 'Enviar solicitud simulada' }));
  expect(
    await screen.findByRole('heading', { name: '¡Solicitud simulada recibida!' }),
  ).toBeVisible();
});
