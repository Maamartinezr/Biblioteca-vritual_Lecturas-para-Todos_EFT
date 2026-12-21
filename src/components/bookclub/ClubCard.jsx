import { Link } from 'react-router';
import Icon from '../common/Icon';

export default function ClubCard({ club }) {
  return (
    <article className={`club-card club-${club.tone}`} data-testid="club-card">
      <div className="club-image">
        <img src={club.image} alt={club.imageAlt} loading="lazy" />
        <span className="club-number">COMUNIDAD {club.number}</span>
      </div>
      <div className="club-body">
        <span className="eyebrow">{club.category}</span>
        <h2>{club.name}</h2>
        <p className="club-slogan">{club.slogan}</p>
        <p>{club.description}</p>
        <p className="club-audience">{club.audience}</p>
        {club.note && <p className="club-note">{club.note}</p>}
        <div className="club-reading">
          <h3>Lecturas para empezar</h3>
          <ul>
            {club.books.map((book) => (
              <li key={book}>{book}</li>
            ))}
          </ul>
        </div>
        <details className="club-activities">
          <summary>Lo que compartiremos</summary>
          <ul>
            {club.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </details>
        <Link
          to={`/bookclub/inscripcion?club=${club.id}`}
          className="button"
          aria-label={`Quiero unirme a ${club.name}`}
        >
          Quiero unirme <Icon name="arrow" />
        </Link>
      </div>
    </article>
  );
}
