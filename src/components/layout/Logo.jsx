import { Link } from 'react-router';
import Icon from '../common/Icon';
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Lecturas para Todos, inicio">
      <span className="logo-mark">
        <Icon />
      </span>
      <span>
        Lecturas<span className="logo-sub">para Todos</span>
      </span>
    </Link>
  );
}
