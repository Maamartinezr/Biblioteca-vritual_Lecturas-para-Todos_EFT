import { http, HttpResponse } from 'msw';
import { bookclubs, readerExperiences } from '../../src/data/bookclubs';
import { createInterestPayload, validateInterest } from '../../src/utils/bookclub';
import { sendInterest } from '../../src/services/rest/bookclub';
import { server } from '../../src/mocks/server';

const values = {
  nombre: ' Lectora de ejemplo ',
  correo: ' lectora@example.com ',
  bookclubId: 'orbita-literaria',
  experiencia: 'frecuente',
  motivacion: ' Compartir lecturas. ',
};
const payload = () => createInterestPayload(values);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('las cuatro comunidades y experiencias tienen identificadores únicos', () => {
  expect(bookclubs).toHaveLength(4);
  expect(new Set(bookclubs.map((club) => club.id)).size).toBe(4);
  expect(readerExperiences).toHaveLength(4);
  expect(validateInterest(values)).toEqual({});
});
test('valida campos obligatorios, correo y selecciones conocidas', () => {
  expect(
    validateInterest({
      nombre: '  ',
      correo: 'sin-correo',
      bookclubId: 'no-existe',
      experiencia: '',
    }),
  ).toEqual({
    nombre: 'Escribe tu nombre completo.',
    correo: 'Escribe un correo electrónico válido.',
    bookclubId: 'Selecciona un BookClub.',
    experiencia: 'Selecciona tu experiencia como lector.',
  });
  expect(validateInterest({ ...values, motivacion: '' })).toEqual({});
});
test('el payload recorta campos y agrega una fecha ISO sin modificar el formulario', () => {
  expect(createInterestPayload(values, new Date('2026-12-20T12:30:00Z'))).toEqual({
    nombre: 'Lectora de ejemplo',
    correo: 'lectora@example.com',
    bookclubId: 'orbita-literaria',
    experiencia: 'frecuente',
    motivacion: 'Compartir lecturas.',
    fechaSolicitud: '2026-12-20T12:30:00.000Z',
  });
  expect(values.nombre).toBe(' Lectora de ejemplo ');
});
test('el POST real devuelve 201 e identificador sin guardar o devolver datos personales', async () => {
  const response = await fetch('/api/bookclub/inscripciones', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload()),
  });
  expect(response.status).toBe(201);
  expect(await response.json()).toEqual({
    id: expect.stringMatching(/^BC-\d+$/),
    mensaje: 'Solicitud simulada recibida.',
    simulada: true,
  });
});
test('el servicio consume el endpoint mock y no altera el catálogo', async () => {
  const before = await (await fetch('/api/libros')).json();
  expect(await sendInterest(payload())).toMatchObject({ simulada: true });
  expect(await (await fetch('/api/libros')).json()).toEqual(before);
});
test.each([null, {}, { ...payload(), nombre: 123 }])(
  'rechaza una estructura inválida: %p',
  async (body) => {
    const response = await fetch('/api/bookclub/inscripciones', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    expect(response.status).toBe(400);
    expect(await response.json()).toHaveProperty('message');
  },
);
test.each([
  {
    ...payload(),
    nombre: '',
    correo: 'incorrecto',
    bookclubId: 'inexistente',
    experiencia: 'invalida',
  },
  { ...payload(), fechaSolicitud: 'fecha inválida' },
])('el mock también valida los datos de la solicitud: %p', async (body) => {
  const response = await fetch('/api/bookclub/inscripciones', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  expect(response.status).toBe(400);
  expect((await response.json()).message).toBe('Revisa los datos de la solicitud.');
});
test('rechaza JSON malformado y el servicio muestra un mensaje comprensible al fallar', async () => {
  const response = await fetch('/api/bookclub/inscripciones', {
    method: 'POST',
    body: '{malformado',
  });
  expect(response.status).toBe(400);
  expect((await response.json()).message).toContain('JSON válido');
  server.use(http.post('/api/bookclub/inscripciones', () => HttpResponse.error()));
  await expect(sendInterest(payload())).rejects.toThrow('No pudimos enviar tu solicitud simulada.');
});
