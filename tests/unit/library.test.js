import {
  availability,
  filterBooks,
  collectionStats,
  formatDate,
  availabilityLabel,
} from '../../src/utils/library';
import { books } from '../../src/mocks/data/books';
import { loans } from '../../src/mocks/data/loans';
import { users } from '../../src/mocks/data/users';

const catalog = books.map((book) => availability(book, loans));
test('los datos conservan identificadores y relaciones coherentes', () => {
  expect(new Set(books.map((book) => book.id)).size).toBe(30);
  expect(new Set(users.map((user) => user.id)).size).toBe(12);
  expect(new Set(loans.map((loan) => loan.id)).size).toBe(loans.length);
  for (const loan of loans) {
    expect(books.some((book) => book.id === loan.libroId)).toBe(true);
    expect(users.some((user) => user.id === loan.usuarioId)).toBe(true);
    expect(loan.fechaDevolucionPrevista > loan.fechaPrestamo).toBe(true);
  }
});
test('cada ISBN-13 tiene dígito verificador válido', () => {
  for (const book of books) {
    expect(book.ISBN).toMatch(/^\d{13}$/);
    expect(
      [...book.ISBN].reduce(
        (sum, digit, index) => sum + Number(digit) * (index % 2 === 0 ? 1 : 3),
        0,
      ) % 10,
    ).toBe(0);
  }
});
test('la disponibilidad cuenta únicamente préstamos activos', () => {
  expect(catalog[0]).toMatchObject({ copiasPrestadas: 2, copiasDisponibles: 2 });
  expect(catalog[2].copiasPrestadas).toBe(0);
  expect(catalog[3].copiasDisponibles).toBe(0);
  expect(availabilityLabel(catalog[3])).toBe('Sin disponibilidad');
  expect(availabilityLabel(catalog[0])).toBe('Disponible');
});
test.each([-1, 1.5, 1])('rechaza cantidades inconsistentes: %s', (totalCopias) => {
  expect(() => availability({ ...books[0], totalCopias }, loans)).toThrow('inconsistente');
});
test('los indicadores incluyen toda la colección', () => {
  const stats = collectionStats(catalog);
  expect(stats.titulos).toBe(30);
  expect(stats.prestados).toBe(16);
  expect(stats.ejemplares).toBe(stats.prestados + stats.disponibles);
  expect(collectionStats([])).toEqual({ titulos: 0, ejemplares: 0, prestados: 0, disponibles: 0 });
});
test('limita cada género a 10 libros sin alterar los datos originales', () => {
  expect(filterBooks(catalog, '', 'Narrativa')).toHaveLength(10);
  expect(filterBooks(catalog)).toHaveLength(28);
  expect(catalog).toHaveLength(30);
});
test('busca ignorando tildes y aplica el límite después de buscar', () => {
  expect(filterBooks(catalog, '  GARCIA  ')).toHaveLength(2);
  expect(filterBooks(catalog, books[0].ISBN)).toHaveLength(1);
  expect(filterBooks(catalog, 'Hijo de ladrón', 'Narrativa')[0].id).toBe('libro-12');
  expect(filterBooks(catalog, 'no existe')).toEqual([]);
  expect(filterBooks(catalog, 'Dune', 'Poesía')).toEqual([]);
});
test('las fechas no cambian de día al formatearlas', () => {
  expect(formatDate('2026-12-01')).toContain('01');
  expect(formatDate('2026-12-01')).toContain('2026');
});
