import { Link } from 'react-router';
import BookCover from './BookCover';
import AvailabilityBadge from './AvailabilityBadge';
import Icon from '../common/Icon';

export default function BookCard({ book }) {
  return (
    <article className="book-card" data-testid="book-card">
      <Link
        to={`/libros/${book.id}`}
        className="cover-stage"
        aria-label={`Ver detalle de ${book.titulo}`}
      >
        <BookCover book={book} />
        <span className="cover-link">
          <Icon name="arrow" />
        </span>
      </Link>
      <div className="card-body">
        <span className="eyebrow genre-label">{book.genero}</span>
        <h3>
          <Link to={`/libros/${book.id}`}>{book.titulo}</Link>
        </h3>
        <p className="book-author">{book.autor}</p>
        <p className="isbn">ISBN {book.ISBN}</p>
        <div className="card-availability">
          <AvailabilityBadge book={book} />
          <span>
            {book.copiasDisponibles} de {book.totalCopias}
          </span>
        </div>
        <p className="copy-count">
          {book.copiasDisponibles} disponibles <span>·</span> {book.copiasPrestadas} prestados
        </p>
      </div>
    </article>
  );
}
