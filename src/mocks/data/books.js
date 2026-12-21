// Fichas académicas de ejemplo. Los ISBN identifican el mock, no una edición comercial.
const records = [
  ['Cien años de soledad', 'Gabriel García Márquez', 'Narrativa', 4],
  ['La casa de los espíritus', 'Isabel Allende', 'Narrativa', 3],
  ['El amor en los tiempos del cólera', 'Gabriel García Márquez', 'Narrativa', 3],
  ['Pedro Páramo', 'Juan Rulfo', 'Narrativa', 2],
  ['Rayuela', 'Julio Cortázar', 'Narrativa', 4],
  ['La tregua', 'Mario Benedetti', 'Narrativa', 2],
  ['El túnel', 'Ernesto Sabato', 'Narrativa', 3],
  ['Ficciones', 'Jorge Luis Borges', 'Narrativa', 3],
  ['La amortajada', 'María Luisa Bombal', 'Narrativa', 2],
  ['Los detectives salvajes', 'Roberto Bolaño', 'Narrativa', 4],
  ['El lugar sin límites', 'José Donoso', 'Narrativa', 2],
  ['Hijo de ladrón', 'Manuel Rojas', 'Narrativa', 3],
  ['Veinte poemas de amor', 'Pablo Neruda', 'Poesía', 4],
  ['Desolación', 'Gabriela Mistral', 'Poesía', 3],
  ['Poemas y antipoemas', 'Nicanor Parra', 'Poesía', 2],
  ['Tala', 'Gabriela Mistral', 'Poesía', 3],
  ['Los versos del capitán', 'Pablo Neruda', 'Poesía', 2],
  ['El principito', 'Antoine de Saint-Exupéry', 'Infantil y juvenil', 5],
  ['Papelucho', 'Marcela Paz', 'Infantil y juvenil', 4],
  ['Matilda', 'Roald Dahl', 'Infantil y juvenil', 3],
  ['Alicia en el país de las maravillas', 'Lewis Carroll', 'Infantil y juvenil', 4],
  ['Momo', 'Michael Ende', 'Infantil y juvenil', 2],
  ['Dune', 'Frank Herbert', 'Ciencia ficción', 3],
  ['Fahrenheit 451', 'Ray Bradbury', 'Ciencia ficción', 3],
  ['El fin de la eternidad', 'Isaac Asimov', 'Ciencia ficción', 2],
  ['1984', 'George Orwell', 'Ciencia ficción', 4],
  ['Una habitación propia', 'Virginia Woolf', 'Ensayo', 3],
  ['El arte de amar', 'Erich Fromm', 'Ensayo', 2],
  ['Ética para Amador', 'Fernando Savater', 'Ensayo', 3],
  ['La utilidad de lo inútil', 'Nuccio Ordine', 'Ensayo', 2],
];

function exampleIsbn(index) {
  const base = `978956000${String(index + 1).padStart(3, '0')}`;
  const sum = [...base].reduce(
    (total, digit, position) => total + Number(digit) * (position % 2 === 0 ? 1 : 3),
    0,
  );
  return `${base}${(10 - (sum % 10)) % 10}`;
}

export const books = records.map(([titulo, autor, genero, totalCopias], index) => ({
  id: `libro-${index + 1}`,
  titulo,
  autor,
  genero,
  totalCopias,
  ISBN: exampleIsbn(index),
  portada: `/covers/libro-${index + 1}.svg`,
}));
