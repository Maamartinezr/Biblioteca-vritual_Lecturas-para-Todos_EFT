import { createLibraryStore } from '../../src/store/store';
import { loadBooks } from '../../src/store/booksSlice';
import { loadUsers } from '../../src/store/usersSlice';
import { selectStats, selectActiveLoans } from '../../src/store/selectors';
import { getBooks, getGenres } from '../../src/services/rest/books';
import { getUsers } from '../../src/services/graphql/loans';
jest.mock('../../src/services/rest/books');
jest.mock('../../src/services/graphql/loans');

test('Redux carga catálogo y usuarios y deriva indicadores y préstamos', async () => {
  getBooks.mockResolvedValue([{ totalCopias: 3, copiasPrestadas: 1, copiasDisponibles: 2 }]);
  getGenres.mockResolvedValue(['Narrativa']);
  getUsers.mockResolvedValue([{ nombre: 'Camila', prestamos: [{ id: 'p1' }] }]);
  const store = createLibraryStore();
  await store.dispatch(loadBooks());
  await store.dispatch(loadUsers());
  expect(store.getState().books.status).toBe('succeeded');
  expect(store.getState().users.status).toBe('succeeded');
  expect(selectStats(store.getState())).toEqual({
    titulos: 1,
    ejemplares: 3,
    prestados: 1,
    disponibles: 2,
  });
  expect(selectActiveLoans(store.getState())).toEqual([{ id: 'p1', usuario: 'Camila' }]);
});
test('Redux expone errores y permite reintentar', async () => {
  getBooks.mockRejectedValueOnce(new Error('Error de catálogo')).mockResolvedValueOnce([]);
  getGenres.mockResolvedValue([]);
  getUsers.mockRejectedValue(new Error('Error de usuarios'));
  const store = createLibraryStore();
  await store.dispatch(loadBooks());
  await store.dispatch(loadUsers());
  expect(store.getState().books).toMatchObject({ status: 'failed', error: 'Error de catálogo' });
  expect(store.getState().users).toMatchObject({ status: 'failed', error: 'Error de usuarios' });
  await store.dispatch(loadBooks());
  expect(store.getState().books).toMatchObject({ status: 'succeeded', error: null });
});
test('evita solicitudes duplicadas mientras hay una consulta pendiente', async () => {
  let finish;
  getBooks.mockReturnValue(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  getGenres.mockResolvedValue([]);
  const store = createLibraryStore();
  const first = store.dispatch(loadBooks());
  expect(store.getState().books.status).toBe('loading');
  const second = await store.dispatch(loadBooks());
  expect(second.meta.condition).toBe(true);
  finish([]);
  await first;
});
