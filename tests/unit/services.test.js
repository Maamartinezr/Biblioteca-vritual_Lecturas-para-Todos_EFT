import { getBooks, getBook, getGenres } from '../../src/services/rest/books';
import { getUsers, getBookLoans } from '../../src/services/graphql/loans';

beforeEach(() => {
  globalThis.fetch = jest.fn();
});
afterEach(() => {
  delete globalThis.fetch;
});

test('REST utiliza endpoints distintos para listado, detalle y géneros', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => [] });
  await getBooks();
  await getBook('un id');
  await getGenres();
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([
    '/api/libros',
    '/api/libros/un%20id',
    '/api/generos',
  ]);
});
test('GraphQL envía operaciones HTTP y variables reconocibles', async () => {
  fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: { usuarios: [{ id: 'u1' }] } }),
  });
  expect(await getUsers()).toEqual([{ id: 'u1' }]);
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ data: { prestamos: [] } }) });
  expect(await getBookLoans('libro-1')).toEqual([]);
  const [url, options] = fetch.mock.calls[1];
  expect(url).toBe('/graphql');
  expect(options.method).toBe('POST');
  expect(JSON.parse(options.body)).toEqual({
    query: expect.stringContaining('query PrestamosPorLibro'),
    variables: { libroId: 'libro-1' },
  });
});
test.each(['network', 'http', 'graphql', 'json'])(
  'traduce fallos %s a mensajes comprensibles',
  async (kind) => {
    if (kind === 'network') fetch.mockRejectedValue(new Error('Failed to fetch'));
    if (kind === 'http') fetch.mockResolvedValue({ ok: false });
    if (kind === 'graphql')
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ errors: [{ message: 'Internal' }] }),
      });
    if (kind === 'json')
      fetch.mockResolvedValue({
        ok: true,
        json: async () => {
          throw new Error('Invalid JSON');
        },
      });
    await expect(getBook('libro-1')).rejects.toThrow('No pudimos cargar este libro.');
  },
);
