// Cada par representa [número de libro, número de usuario]. El libro 4 está agotado.
const active = [
  [1, 1],
  [1, 2],
  [2, 3],
  [4, 1],
  [4, 4],
  [5, 5],
  [8, 6],
  [13, 7],
  [14, 8],
  [18, 9],
  [18, 10],
  [19, 3],
  [23, 4],
  [26, 5],
  [27, 6],
  [30, 2],
];
export const loans = active.map(([book, user], index) => ({
  id: `prestamo-${index + 1}`,
  libroId: `libro-${book}`,
  usuarioId: `usuario-${user}`,
  fechaPrestamo: `2026-12-${String(1 + (index % 12)).padStart(2, '0')}`,
  fechaDevolucionPrevista: `2026-12-${String(15 + (index % 12)).padStart(2, '0')}`,
  estado: 'activo',
}));
loans.push({
  id: 'prestamo-17',
  libroId: 'libro-3',
  usuarioId: 'usuario-11',
  fechaPrestamo: '2026-11-01',
  fechaDevolucionPrevista: '2026-11-15',
  estado: 'devuelto',
});
