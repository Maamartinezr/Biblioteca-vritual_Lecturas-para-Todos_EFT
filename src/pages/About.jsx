import { Link } from 'react-router';
import { history, pillars, values } from '../data/institution';
import Icon from '../components/common/Icon';

export default function About() {
  return (
    <div className="shell page-space institutional-page">
      <header className="institutional-hero">
        <div>
          <span className="eyebrow">Libros que conectan personas</span>
          <h1>
            Una biblioteca.
            <br />
            Muchas historias.
            <br />
            <em>Un lugar para todos.</em>
          </h1>
          <p>Un mundo de historias al alcance de todos.</p>
          <Link to="/bookclub" className="text-link">
            Conoce nuestra comunidad <Icon name="arrow" />
          </Link>
        </div>
        <img
          src="/community/nosotros.svg"
          alt="Ilustración editorial de una biblioteca abierta a su comunidad, con libros, plantas y un rincón de lectura"
        />
      </header>
      <section className="about-history" aria-labelledby="history-title">
        <div>
          <span className="eyebrow">Nosotros · Desde una idea compartida</span>
          <h2 id="history-title">Nuestra historia</h2>
          <p className="academic-note">
            Historia institucional ficticia creada para este proyecto académico. La fecha de 2018
            forma parte de esa narrativa.
          </p>
        </div>
        <div className="editorial-prose">
          {history.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <blockquote>
            Porque creemos que cada libro puede abrir una puerta y cada lector tiene una historia
            que contar.
          </blockquote>
        </div>
      </section>
      <section className="purpose-grid grid md:grid-cols-2 gap-6" aria-label="Nuestro propósito">
        <article className="purpose-card">
          <span className="eyebrow">Lo que nos mueve</span>
          <h2>Nuestra misión</h2>
          <p>
            Facilitar el acceso a la lectura y al conocimiento, promoviendo una comunidad inclusiva
            donde los libros sean herramientas de aprendizaje, imaginación y crecimiento.
          </p>
        </article>
        <article className="purpose-card purpose-vision">
          <span className="eyebrow">Hacia donde queremos ir</span>
          <h2>Nuestra visión</h2>
          <p>
            Ser una biblioteca reconocida por conectar lectores, impulsar la cultura y crear
            experiencias que inspiren a nuevas generaciones.
          </p>
        </article>
      </section>
      <section className="section-space">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Nuestra forma de compartir</span>
            <h2>Los valores que nos unen</h2>
          </div>
        </div>
        <div className="values-grid">
          {values.map(([name, description], index) => (
            <article className="value-card" key={name}>
              <span className="value-number">0{index + 1}</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="more-than-books">
        <span className="eyebrow">Un espacio que crece contigo</span>
        <h2>Mucho más que libros</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map(([title, description]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <aside className="community-invitation">
        <div>
          <span className="eyebrow">Cada lector tiene una historia que contar</span>
          <h2>La próxima puede ser la tuya.</h2>
        </div>
        <div>
          <Link className="button" to="/catalogo">
            Explorar el catálogo <Icon name="arrow" />
          </Link>
          <Link className="button button-outline" to="/bookclub">
            Únete al BookClub
          </Link>
        </div>
      </aside>
    </div>
  );
}
