import Icon from './Icon';
export default function EmptyState({ title = 'No encontramos resultados', children }) {
  return (
    <div className="state-panel">
      <span className="empty-icon">
        <Icon name="search" />
      </span>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
