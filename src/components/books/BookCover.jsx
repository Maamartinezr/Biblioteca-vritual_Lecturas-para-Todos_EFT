export default function BookCover({ book, className = '' }) {
  return (
    <img
      className={`book-cover ${className}`}
      src={book.portada}
      alt={`Portada de ${book.titulo}`}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = '/covers/fallback.svg';
      }}
    />
  );
}
