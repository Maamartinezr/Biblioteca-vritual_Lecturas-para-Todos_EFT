import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import Catalog from '../../src/pages/Catalog';
import { createLibraryStore } from '../../src/store/store';
import { books } from '../../src/mocks/data/books';
import { loans } from '../../src/mocks/data/loans';
import { availability } from '../../src/utils/library';

test('catálogo: filtra, busca, muestra vacío y permite limpiar filtros', async () => {
  const user = userEvent.setup();
  const items = books.map((book) => availability(book, loans));
  const store = createLibraryStore({
    books: {
      items,
      genres: [...new Set(items.map((book) => book.genero))],
      status: 'succeeded',
      error: null,
    },
  });
  render(
    <Provider store={store}>
      <MemoryRouter>
        <Catalog />
      </MemoryRouter>
    </Provider>,
  );
  expect(screen.getAllByTestId('book-card')).toHaveLength(28);
  await user.click(screen.getByRole('button', { name: 'Narrativa' }));
  expect(screen.getAllByTestId('book-card')).toHaveLength(10);
  const input = screen.getByRole('searchbox');
  await user.type(input, 'Hijo de ladrón');
  expect(screen.getAllByTestId('book-card')).toHaveLength(1);
  await user.clear(input);
  await user.type(input, 'No existe');
  expect(screen.getByText('No encontramos resultados')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
  expect(screen.getAllByTestId('book-card')).toHaveLength(28);
});
