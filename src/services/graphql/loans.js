import { request } from '../http';
async function query(operation, variables, message) {
  const result = await request(
    '/graphql',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: operation, variables }),
    },
    message,
  );
  return result.data;
}
export async function getUsers() {
  const result = await query(
    `query UsuariosConPrestamos {
    usuarios { id nombre correo prestamos { id fechaPrestamo fechaDevolucionPrevista libro { id titulo autor ISBN } } }
  }`,
    {},
    'No pudimos cargar los usuarios y sus préstamos. Vuelve a intentarlo.',
  );
  return result.usuarios;
}
export async function getBookLoans(libroId) {
  const result = await query(
    `query PrestamosPorLibro($libroId: ID!) {
    prestamos(libroId: $libroId) { id fechaPrestamo fechaDevolucionPrevista usuario { id nombre } }
  }`,
    { libroId },
    'No pudimos cargar los préstamos de este libro. Vuelve a intentarlo.',
  );
  return result.prestamos;
}
