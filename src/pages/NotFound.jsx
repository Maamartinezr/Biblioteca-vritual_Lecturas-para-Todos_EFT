import { Link } from 'react-router';
import EmptyState from '../components/common/EmptyState';
export default function NotFound() {
  return (
    <div className="shell page-space">
      <EmptyState title="Esta página aún no tiene una historia">
        <p>No encontramos la dirección que buscas.</p>
        <Link className="button" to="/">
          Volver al inicio
        </Link>
      </EmptyState>
    </div>
  );
}
