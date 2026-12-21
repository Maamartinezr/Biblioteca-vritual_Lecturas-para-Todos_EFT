import Icon from './Icon';
export default function QueryState({ status, error, retry, children }) {
  if (status === 'idle' || status === 'loading')
    return (
      <div className="state-panel" role="status">
        <span className="spinner" />
        Estamos preparando tus lecturas…
      </div>
    );
  if (status === 'failed')
    return (
      <div className="state-panel error-panel" role="alert">
        <Icon />
        <h2>No pudimos completar la consulta</h2>
        <p>{error}</p>
        <button className="button" onClick={retry}>
          Volver a intentar
        </button>
      </div>
    );
  return children;
}
