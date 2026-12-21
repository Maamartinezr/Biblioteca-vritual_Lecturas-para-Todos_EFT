import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getBook } from '../services/rest/books';
import { getBookLoans } from '../services/graphql/loans';
import { formatDate } from '../utils/library';
import BookCover from '../components/books/BookCover';
import AvailabilityBadge from '../components/books/AvailabilityBadge';
import QueryState from '../components/common/QueryState';

function BookContent({ id }) {
  const [result, setResult] = useState({ status: 'loading', book: null, loans: [], error: null });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let current = true;
    Promise.all([getBook(id), getBookLoans(id)])
      .then(([book, loans]) => {
        if (current) setResult({ status: 'succeeded', book, loans, error: null });
      })
      .catch((error) => {
        if (current) setResult({ status: 'failed', book: null, loans: [], error: error.message });
      });
    return () => {
      current = false;
    };
  }, [id, attempt]);
  const retry = () => {
    setResult({ status: 'loading', book: null, loans: [], error: null });
    setAttempt((value) => value + 1);
  };
  const { book, loans } = result;
  return (
    <QueryState {...result} retry={retry}>
      {book && (
        <>
          <section className="book-detail">
            <div className="detail-cover-stage">
              <BookCover book={book} />
            </div>
            <div className="detail-copy">
              <span className="eyebrow">{book.genero}</span>
              <h1>{book.titulo}</h1>
              <p className="detail-author">{book.autor}</p>
              <AvailabilityBadge book={book} />
              <dl className="book-facts">
                <div>
                  <dt>ISBN</dt>
                  <dd>{book.ISBN}</dd>
                </div>
                <div>
                  <dt>Género literario</dt>
                  <dd>{book.genero}</dd>
                </div>
              </dl>
              <div className="detail-counts">
                <div>
                  <strong>{book.totalCopias}</strong>
                  <span>Ejemplares</span>
                </div>
                <div>
                  <strong>{book.copiasPrestadas}</strong>
                  <span>Prestados</span>
                </div>
                <div>
                  <strong>{book.copiasDisponibles}</strong>
                  <span>Disponibles</span>
                </div>
              </div>
              <p className="consultation-note">
                La disponibilidad corresponde a los préstamos activos de nuestra colección de
                ejemplo.
              </p>
            </div>
          </section>
          <section className="section-space">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Este libro está acompañando a…</span>
                <h2>Préstamos de este libro</h2>
              </div>
            </div>
            <div className="panel">
              {loans.length ? (
                <div
                  className="table-scroll"
                  role="region"
                  aria-label="Usuarios con este libro prestado"
                  tabIndex={0}
                >
                  <table>
                    <caption className="sr-only">
                      Usuarios y fechas de préstamos de este libro
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Usuario</th>
                        <th scope="col">Fecha de préstamo</th>
                        <th scope="col">Devolución prevista</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loans.map((loan) => (
                        <tr key={loan.id}>
                          <td>
                            <Link to="/usuarios" className="table-title">
                              {loan.usuario.nombre}
                            </Link>
                          </td>
                          <td>
                            <time dateTime={loan.fechaPrestamo}>
                              {formatDate(loan.fechaPrestamo)}
                            </time>
                          </td>
                          <td>
                            <time dateTime={loan.fechaDevolucionPrevista}>
                              {formatDate(loan.fechaDevolucionPrevista)}
                            </time>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="no-loans">Este libro no tiene ejemplares prestados actualmente.</p>
              )}
            </div>
          </section>
        </>
      )}
    </QueryState>
  );
}
export default function BookDetail() {
  const { id } = useParams();
  return (
    <div className="shell page-space">
      <Link to="/catalogo" className="back-link">
        ← Volver al catálogo
      </Link>
      <BookContent key={id} id={id} />
    </div>
  );
}
