import { Link } from 'react-router';
import { useBooks } from '../hooks/useLibrary';
import QueryState from '../components/common/QueryState';
import Icon from '../components/common/Icon';
import StatsGrid from '../components/dashboard/StatsGrid';
import ActiveLoans from '../components/dashboard/ActiveLoans';
import BookCard from '../components/books/BookCard';

export default function Home() {
  const books = useBooks();
  return (
    <div className="shell page-home">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="small-line" />
            Bienvenido a tu biblioteca
          </span>
          <h1>
            Un mundo de historias
            <br />
            al alcance de <em>todos.</em>
          </h1>
          <p>
            Hay un libro para cada momento. Explora nuestra colección,
            <br className="desktop-break" /> encuentra tu próxima lectura y deja que una historia te
            acompañe.
          </p>
          <Link className="button" to="/catalogo">
            Explorar el catálogo <Icon name="arrow" />
          </Link>
          <div className="hero-footnote">
            <span className="tiny-book">
              <Icon />
            </span>
            Un espacio para descubrir, aprender y compartir.
          </div>
        </div>
        <div
          className="hero-art"
          role="img"
          aria-label="Ilustración editorial de libros y una planta"
        >
          <div className="art-circle" />
          <div className="art-spark">✦</div>
          <div className="art-caption">
            SIEMPRE HAY
            <br />
            UNA NUEVA
            <br />
            <em>historia.</em>
          </div>
          <div className="draw-book book-one">
            <span>
              EL ARTE
              <br />
              DE LEER
            </span>
            <i />
          </div>
          <div className="draw-book book-two">
            <span>
              Un mundo
              <br />
              por descubrir
            </span>
          </div>
          <div className="draw-book book-three">
            <span>
              LECTURAS
              <br />
              PARA TODOS
            </span>
          </div>
          <div className="plant">
            <i />
            <i />
            <i />
            <i />
            <b />
          </div>
          <div className="art-shelf" />
          <span className="art-note">Entre páginas, nos encontramos.</span>
        </div>
      </section>
      <QueryState {...books}>
        <StatsGrid />
        <section className="section-space">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Un buen lugar para empezar</span>
              <h2>Tu próxima lectura te espera</h2>
            </div>
            <Link to="/catalogo" className="text-link">
              Ver todo el catálogo <Icon name="arrow" />
            </Link>
          </div>
          <div className="book-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.items.slice(0, 4).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      </QueryState>
      <ActiveLoans />
      <aside className="reading-note">
        <Icon />
        <p>
          “Siempre imaginé que el Paraíso sería algún tipo de biblioteca.”
          <span>Jorge Luis Borges</span>
        </p>
        <span className="note-flower" aria-hidden="true">
          ✳
        </span>
      </aside>
    </div>
  );
}
