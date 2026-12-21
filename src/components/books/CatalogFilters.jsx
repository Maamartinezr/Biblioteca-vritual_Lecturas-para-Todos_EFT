import Icon from '../common/Icon';
export default function CatalogFilters({ search, setSearch, genre, setGenre, genres }) {
  return (
    <div className="catalog-controls">
      <label className="search-field">
        <Icon name="search" />
        <span className="sr-only">Buscar por título, autor o ISBN</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Busca una historia, un autor o un ISBN…"
        />
      </label>
      <div className="genre-filters" role="group" aria-label="Filtrar por género">
        {['', ...genres].map((item) => (
          <button
            key={item}
            className={`filter-chip ${genre === item ? 'selected' : ''}`}
            aria-pressed={genre === item}
            onClick={() => setGenre(item)}
          >
            {item || 'Todos los géneros'}
          </button>
        ))}
      </div>
    </div>
  );
}
