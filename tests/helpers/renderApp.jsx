import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { StrictMode } from 'react';
import App from '../../src/App';
import { createLibraryStore } from '../../src/store/store';
import { server } from '../../src/mocks/server';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

export function renderApp(path = '/') {
  const store = createLibraryStore();
  const view = render(
    <StrictMode>
      <Provider store={store}>
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>
      </Provider>
    </StrictMode>,
  );
  return { ...view, store };
}
export { server };
