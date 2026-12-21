import { useMemo, useState } from 'react';
import { useBooks } from '../hooks/useLibrary';
import { filterBooks } from '../utils/library';
import QueryState from '../components/common/QueryState';
import EmptyState from '../components/common/EmptyState';
import CatalogFilters from '../components/books/CatalogFilters';
import BookCard from '../components/books/BookCard';

export default function Catalog() {
  const books = useBooks();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const visible = useMemo(
    () => filterBooks(books.items, search, genre),
    [books.items, search, genre],
  );
  return (
    <div className="shell page-space">
      <div className="page-heading">
        <span className="eyebrow">Encuentra tu próxima historia</span>
        <h1>Nuestro catálogo</h1>
        <p>Grandes historias, nuevas ideas y un libro esperando por ti.</p>
      </div>
      <QueryState {...books}>
        <CatalogFilters
          search={search}
          setSearch={setSearch}
          genre={genre}
          setGenre={setGenre}
          genres={books.genres}
        />
        <div className="results-line">
          <p role="status">
            {visible.length} {visible.length === 1 ? 'libro encontrado' : 'libros encontrados'}
          </p>
          <span>Hasta 10 libros por género</span>
        </div>
        {visible.length ? (
          <div className="book-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visible.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <EmptyState>
            <p>Prueba con otro título, autor, ISBN o género.</p>
            <button
              className="button"
              onClick={() => {
                setSearch('');
                setGenre('');
              }}
            >
              Limpiar filtros
            </button>
          </EmptyState>
        )}
      </QueryState>
    </div>
  );
}
