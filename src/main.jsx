import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/400-italic.css';
import './styles/main.css';
import './styles/community.css';

async function start() {
  // El mock también está activo en preview: este proyecto no tiene backend real.
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </StrictMode>,
  );
}
start().catch(() => {
  createRoot(document.getElementById('root')).render(
    <div className="shell page-space">
      <div className="state-panel" role="alert">
        <h1>No pudimos iniciar la biblioteca</h1>
        <p>Comprueba que usas localhost y vuelve a intentarlo.</p>
        <button className="button" onClick={() => window.location.reload()}>
          Volver a intentar
        </button>
      </div>
    </div>,
  );
});
