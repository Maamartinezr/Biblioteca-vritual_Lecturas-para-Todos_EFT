import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QueryState from '../../src/components/common/QueryState';
import Icon from '../../src/components/common/Icon';
import BookCover from '../../src/components/books/BookCover';

test.each(['idle', 'loading'])(
  'QueryState comunica estado %s sin mostrar datos prematuros',
  (status) => {
    render(
      <QueryState status={status}>
        <p>Datos cargados</p>
      </QueryState>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Estamos preparando');
    expect(screen.queryByText('Datos cargados')).not.toBeInTheDocument();
  },
);
test('QueryState ofrece un reintento y luego muestra el contenido disponible', async () => {
  const retry = jest.fn();
  const user = userEvent.setup();
  const { rerender } = render(
    <QueryState status="failed" error="Error de consulta" retry={retry} />,
  );
  expect(screen.getByRole('alert')).toHaveTextContent('Error de consulta');
  await user.click(screen.getByRole('button', { name: 'Volver a intentar' }));
  expect(retry).toHaveBeenCalledTimes(1);
  rerender(
    <QueryState status="succeeded">
      <p>Datos cargados</p>
    </QueryState>,
  );
  expect(screen.getByText('Datos cargados')).toBeVisible();
});
test('la portada fallida se reemplaza por el recurso local conservando su texto alternativo', () => {
  render(
    <BookCover
      book={{ titulo: 'Libro de prueba', portada: '/no-existe.svg' }}
      className="destacada"
    />,
  );
  const image = screen.getByRole('img', { name: 'Portada de Libro de prueba' });
  expect(image).toHaveClass('destacada');
  fireEvent.error(image);
  expect(image).toHaveAttribute('src', '/covers/fallback.svg');
});
test('los iconos decorativos conservan las clases y atributos de su contenedor', () => {
  const { container } = render(<Icon name="search" className="buscador" data-testid="icono" />);
  expect(screen.getByTestId('icono')).toHaveAttribute('aria-hidden', 'true');
  expect(screen.getByTestId('icono')).toHaveClass('icon', 'buscador');
  expect(container.querySelector('circle')).toBeInTheDocument();
});
