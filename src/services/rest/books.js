import { request } from '../http';
export const getBooks = () =>
  request(
    '/api/libros',
    undefined,
    'No pudimos cargar el catálogo. Revisa tu conexión y vuelve a intentarlo.',
  );
export const getGenres = () =>
  request('/api/generos', undefined, 'No pudimos cargar los géneros. Vuelve a intentarlo.');
export const getBook = (id) =>
  request(
    `/api/libros/${encodeURIComponent(id)}`,
    undefined,
    'No pudimos cargar este libro. Comprueba el enlace o vuelve a intentarlo.',
  );
