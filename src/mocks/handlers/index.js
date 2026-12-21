import { bookclubHandlers } from './bookclub';
import { http, graphql, HttpResponse, delay } from 'msw';
import { books } from '../data/books';
import { users } from '../data/users';
import { loans } from '../data/loans';
import { availability } from '../../utils/library';

const catalog = () => books.map((book) => availability(book, loans));
const activeLoans = () =>
  loans
    .filter((loan) => loan.estado === 'activo')
    .map((loan) => ({
      ...loan,
      libro: catalog().find((book) => book.id === loan.libroId),
      usuario: users.find((user) => user.id === loan.usuarioId),
    }));

export const handlers = [
  ...bookclubHandlers,
  http.get('/api/libros', async () => {
    await delay(150);
    return HttpResponse.json(catalog());
  }),
  http.get('/api/libros/:id', async ({ params }) => {
    await delay(150);
    const book = catalog().find((item) => item.id === params.id);
    return book
      ? HttpResponse.json(book)
      : HttpResponse.json({ message: 'Libro no encontrado' }, { status: 404 });
  }),
  http.get('/api/generos', () => HttpResponse.json([...new Set(books.map((book) => book.genero))])),
  graphql.query('UsuariosConPrestamos', async () => {
    await delay(150);
    return HttpResponse.json({
      data: {
        usuarios: users.map((user) => ({
          ...user,
          prestamos: activeLoans().filter((loan) => loan.usuarioId === user.id),
        })),
      },
    });
  }),
  graphql.query('PrestamosPorLibro', async ({ variables }) => {
    await delay(150);
    return HttpResponse.json({
      data: { prestamos: activeLoans().filter((loan) => loan.libroId === variables.libroId) },
    });
  }),
];
