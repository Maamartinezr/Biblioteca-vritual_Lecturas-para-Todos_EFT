import { Link, useSearchParams } from 'react-router';
import { bookclubs } from '../data/bookclubs';
import InterestForm from '../components/bookclub/InterestForm';

export default function BookClubJoin() {
  const [params] = useSearchParams();
  const selected = bookclubs.find((club) => club.id === params.get('club'));
  const initialClub = selected ? selected.id : '';
  return (
    <div className="shell page-space join-page">
      <Link className="back-link" to="/bookclub">
        ← Volver a los BookClubs
      </Link>
      <div className="join-layout">
        <aside className="join-introduction">
          <span className="eyebrow">Un libro es solo el comienzo</span>
          <h1>
            Encuentra tu
            <br />
            <em>comunidad lectora.</em>
          </h1>
          <p>
            Un espacio para compartir preguntas, nuevas miradas y el gusto por una buena historia.
          </p>
          {selected && (
            <div className="selected-club">
              <img src={selected.image} alt={selected.imageAlt} />
              <span className="eyebrow">Tu comunidad elegida</span>
              <h2>{selected.name}</h2>
              <p>Puedes cambiar la comunidad en el formulario.</p>
            </div>
          )}
        </aside>
        <InterestForm key={initialClub} initialClub={initialClub} />
      </div>
    </div>
  );
}
