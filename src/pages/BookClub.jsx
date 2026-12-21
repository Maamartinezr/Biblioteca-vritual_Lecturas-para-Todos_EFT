import { bookclubs } from '../data/bookclubs';
import ClubCard from '../components/bookclub/ClubCard';
import Icon from '../components/common/Icon';

export default function BookClub() {
  return (
    <div className="shell page-space community-page">
      <header className="community-heading">
        <span className="eyebrow">Cuatro comunidades. Infinitas conversaciones.</span>
        <h1>
          Únete al <em>BookClub</em>
        </h1>
        <p className="community-subtitle">
          No leas solamente un libro.
          <br />
          <strong>¡Vívelo en comunidad!</strong>
        </p>
        <p>
          En Lecturas para Todos creemos que una historia puede disfrutarse aún más cuando se
          comparte.
        </p>
        <p>
          Nuestros BookClubs son espacios de encuentro para lectores curiosos, apasionados por las
          historias y dispuestos a descubrir nuevas perspectivas.
        </p>
        <p>
          Elige tu comunidad, conoce a otros lectores y participa en conversaciones, encuentros
          temáticos y actividades especiales.
        </p>
        <span className="community-flower" aria-hidden="true">
          ✳
        </span>
      </header>
      <aside className="community-demo">
        <Icon />
        <p>
          Comunidades ficticias de una biblioteca de ejemplo. La solicitud es una demostración: no
          reserva cupos ni confirma encuentros reales.
        </p>
      </aside>
      <section className="clubs-grid grid md:grid-cols-2 gap-7" aria-label="Comunidades de lectura">
        {bookclubs.map((club) => (
          <ClubCard key={club.id} club={club} />
        ))}
      </section>
      <section className="community-how">
        <div>
          <span className="eyebrow">Un lugar para empezar, a tu ritmo</span>
          <h2>Así imaginamos nuestros encuentros</h2>
          <p>Propuesta informativa y ficticia para esta demostración académica.</p>
        </div>
        <dl>
          {[
            ['Modalidad', 'Virtual o presencial, anunciada por la biblioteca.'],
            ['Frecuencia propuesta', 'Dos encuentros mensuales.'],
            ['Participación', 'Voluntaria y gratuita.'],
            ['Lecturas', 'Seleccionadas por cada comunidad.'],
            ['Dinámica', 'Conversaciones, debates y actividades temáticas.'],
            ['Nivel', 'Abierto a lectores principiantes y experimentados.'],
          ].map(([term, description]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
