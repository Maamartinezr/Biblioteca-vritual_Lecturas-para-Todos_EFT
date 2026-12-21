import { useSelector } from 'react-redux';
import { selectStats } from '../../store/selectors';
import Icon from '../common/Icon';
export default function StatsGrid() {
  const stats = useSelector(selectStats);
  return (
    <section
      className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-4"
      aria-label="Resumen de la colección"
    >
      {[
        ['titulos', 'Títulos para descubrir', 'book', '30 historias, muchas posibilidades'],
        ['ejemplares', 'Ejemplares en colección', 'grid', 'Nuestra colección compartida'],
        ['prestados', 'Ejemplares prestados', 'users', 'Historias que están viajando'],
        ['disponibles', 'Ejemplares disponibles', 'check', 'Listos para una nueva lectura'],
      ].map(([key, label, icon, note]) => (
        <article key={key} className={`stat stat-${key}`}>
          <div className="stat-top">
            <span>{label}</span>
            <Icon name={icon} />
          </div>
          <strong data-testid={`stat-${key}`}>{stats[key]}</strong>
          <p>{key === 'titulos' ? `${stats.titulos} historias, muchas posibilidades` : note}</p>
        </article>
      ))}
    </section>
  );
}
