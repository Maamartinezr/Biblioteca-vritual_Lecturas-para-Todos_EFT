import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { useUsers } from '../../hooks/useLibrary';
import { selectActiveLoans } from '../../store/selectors';
import QueryState from '../common/QueryState';
import LoanTable from '../users/LoanTable';
import Icon from '../common/Icon';
export default function ActiveLoans() {
  const users = useUsers();
  const loans = useSelector(selectActiveLoans);
  return (
    <section className="section-space">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Historias en movimiento</span>
          <h2>Préstamos activos</h2>
        </div>
        <Link className="text-link" to="/usuarios">
          Ver usuarios y préstamos <Icon name="arrow" />
        </Link>
      </div>
      <div className="panel">
        <QueryState {...users}>
          <LoanTable loans={loans.slice(0, 4)} showUser />
        </QueryState>
      </div>
    </section>
  );
}
