import { useState } from 'react';
import { useUsers } from '../hooks/useLibrary';
import { normalize } from '../utils/library';
import QueryState from '../components/common/QueryState';
import EmptyState from '../components/common/EmptyState';
import LoanTable from '../components/users/LoanTable';
import Icon from '../components/common/Icon';
export default function Users() {
  const users = useUsers();
  const [search, setSearch] = useState('');
  const visible = users.items.filter((user) => normalize(user.nombre).includes(normalize(search)));
  return (
    <div className="shell page-space">
      <div className="page-heading">
        <span className="eyebrow">Nuestra comunidad lectora</span>
        <h1>Usuarios y préstamos</h1>
        <p>Consulta quiénes están disfrutando de nuestras historias y sus fechas de devolución.</p>
      </div>
      <QueryState {...users}>
        <label className="search-field users-search">
          <Icon name="search" />
          <span className="sr-only">Buscar usuario por nombre</span>
          <input
            type="search"
            placeholder="Buscar un lector por su nombre…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <p className="results-line" role="status">
          {visible.length} usuarios encontrados
        </p>
        <div className="users-list">
          {visible.map((user) => (
            <section className="panel user-panel" key={user.id}>
              <div className="user-heading">
                <span className="avatar" aria-hidden="true">
                  {user.nombre
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <div>
                  <h2>{user.nombre}</h2>
                  <p>{user.correo}</p>
                </div>
                <span className="user-loan-count">
                  {user.prestamos.length}{' '}
                  {user.prestamos.length === 1 ? 'préstamo activo' : 'préstamos activos'}
                </span>
              </div>
              <LoanTable loans={user.prestamos} />
            </section>
          ))}
        </div>
        {!visible.length && (
          <EmptyState title="No encontramos lectores con ese nombre">
            <p>Prueba con otro nombre de usuario.</p>
          </EmptyState>
        )}
      </QueryState>
    </div>
  );
}
