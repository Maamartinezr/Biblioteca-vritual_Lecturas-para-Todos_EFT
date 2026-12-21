export function availability(book, loans) {
  const copiasPrestadas = loans.filter(
    (loan) => loan.libroId === book.id && loan.estado === 'activo',
  ).length;
  if (
    !Number.isInteger(book.totalCopias) ||
    book.totalCopias < copiasPrestadas ||
    book.totalCopias < 0
  ) {
    throw new Error('La cantidad de ejemplares es inconsistente.');
  }
  return { ...book, copiasPrestadas, copiasDisponibles: book.totalCopias - copiasPrestadas };
}

export function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .trim();
}

export function filterBooks(books, search = '', genre = '') {
  const counts = {};
  const query = normalize(search);
  return books.filter((book) => {
    if (genre && book.genero !== genre) return false;
    if (!normalize(`${book.titulo} ${book.autor} ${book.ISBN}`).includes(query)) return false;
    counts[book.genero] = (counts[book.genero] || 0) + 1;
    return counts[book.genero] <= 10;
  });
}

export function collectionStats(books) {
  return books.reduce(
    (stats, book) => ({
      titulos: stats.titulos + 1,
      ejemplares: stats.ejemplares + book.totalCopias,
      prestados: stats.prestados + book.copiasPrestadas,
      disponibles: stats.disponibles + book.copiasDisponibles,
    }),
    { titulos: 0, ejemplares: 0, prestados: 0, disponibles: 0 },
  );
}

export function formatDate(value) {
  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T12:00:00Z`));
}

export function availabilityLabel(book) {
  return book.copiasDisponibles > 0 ? 'Disponible' : 'Sin disponibilidad';
}
