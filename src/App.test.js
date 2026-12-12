import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('./utils/catalog', () => ({
  loadProducts: async () => [],
}));

const renderPage = (path) => render(
  <HelmetProvider>
    <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  </HelmetProvider>
);

beforeEach(() => jest.spyOn(window, 'scrollTo').mockImplementation(() => {}));
afterEach(() => jest.restoreAllMocks());

test('opens each page from the main navigation', async () => {
  renderPage('/');

  for (const [label, path] of [
    ['Productos', '/productos'],
    ['Contacto', '/contacto'],
    ['Quién soy', '/quien-soy'],
    ['Nuestros trabajos', '/nuestros-trabajos'],
    ['Inicio', '/'],
  ]) {
    const navigation = screen.getByRole('navigation', { name: 'Navegación principal' });
    const link = within(navigation).getByRole('link', { name: label });
    expect(link).toHaveAttribute('href', path);
    fireEvent.click(link);
    await waitFor(() => {
      const activeNavigation = screen.getByRole('navigation', { name: 'Navegación principal' });
      expect(within(activeNavigation).getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
    });
  }
});

test('rejects blank contact details and keeps the encoded WhatsApp link when the popup is blocked', async () => {
  const open = jest.spyOn(window, 'open').mockReturnValue(null);
  renderPage('/contacto');
  const name = await screen.findByRole('textbox', { name: /Nombre/ });
  const message = screen.getByRole('textbox', { name: /En qué podemos ayudarte/ });
  const submit = screen.getByRole('button', { name: /Continuar por WhatsApp/ });
  fireEvent.change(name, { target: { value: '  ' } });
  fireEvent.change(message, { target: { value: '  ' } });
  fireEvent.click(submit);
  expect(open).not.toHaveBeenCalled();
  expect(name).toHaveFocus();

  fireEvent.change(name, { target: { value: '  María  ' } });
  fireEvent.change(message, { target: { value: '  ¿Precio & disponibilidad?  ' } });
  fireEvent.click(submit);
  const url = new URL(screen.getByRole('link', { name: 'Abrir WhatsApp' }).href);
  expect(url.origin + url.pathname).toBe('https://wa.me/5491144702726');
  expect(url.searchParams.get('text')).toBe(
    'Hola Luis, quisiera hacer una consulta.\nNombre: María\nConsulta: ¿Precio & disponibilidad?'
  );
  expect(open).toHaveBeenCalledWith(url.href, '_blank');
});

test('loads the video player only after the visitor presses play', async () => {
  renderPage('/');
  await screen.findByText(/Estamos actualizando los ingresos/);
  expect(screen.queryByTitle('Video de Pasión por la Náutica')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Reproducir video' }));
  expect(screen.getByTitle('Video de Pasión por la Náutica')).toHaveAttribute(
    'src',
    'https://www.youtube-nocookie.com/embed/3J9yc-VdUkU?autoplay=1'
  );
});
