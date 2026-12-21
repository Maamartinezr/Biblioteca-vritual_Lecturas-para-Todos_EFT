import { Link } from 'react-router';
import { formatDate } from '../../utils/library';
export default function LoanTable({ loans, showUser = false }) {
  if (!loans.length) return <p className="no-loans">Actualmente no hay préstamos activos.</p>;
  return (
    <div className="table-scroll" role="region" aria-label="Préstamos activos" tabIndex={0}>
      <table>
        <caption className="sr-only">Libros prestados y fechas de devolución previstas</caption>
        <thead>
          <tr>
            {showUser && <th scope="col">Usuario</th>}
            <th scope="col">Libro</th>
            <th scope="col">Fecha de préstamo</th>
            <th scope="col">Devolución prevista</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr key={loan.id}>
              {showUser && <td>{loan.usuario}</td>}
              <td>
                <Link to={`/libros/${loan.libro.id}`} className="table-title">
                  {loan.libro.titulo}
                </Link>
                <span className="table-meta">
                  {loan.libro.autor} · ISBN {loan.libro.ISBN}
                </span>
              </td>
              <td>
                <time dateTime={loan.fechaPrestamo}>{formatDate(loan.fechaPrestamo)}</time>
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
  );
}
