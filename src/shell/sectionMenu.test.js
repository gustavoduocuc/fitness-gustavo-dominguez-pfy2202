import { screen, within } from '@testing-library/react';
import { renderWithProviders } from '../testing/renderWithProviders';

async function readMenu() {
  return screen.findByRole('navigation', { name: 'Secciones' });
}

function markedLinks(menu) {
  return within(menu)
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page');
}

describe('The Section Menu', () => {
  it('offers Inicio and Entrenamientos', async () => {
    renderWithProviders({ path: '/' });

    const menu = await readMenu();

    expect(within(menu).getAllByRole('link').map((link) => link.textContent)).toEqual([
      'Inicio',
      'Entrenamientos',
    ]);
  });

  it('marks Inicio on the home page', async () => {
    renderWithProviders({ path: '/' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Inicio');
  });

  it('marks Entrenamientos on the catalog page', async () => {
    renderWithProviders({ path: '/entrenamientos' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Entrenamientos');
  });

  it('marks Entrenamientos on a workout detail page', async () => {
    renderWithProviders({ path: '/entrenamientos/carrera-suave' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Entrenamientos');
  });

  it('marks no section on an unknown address', async () => {
    renderWithProviders({ path: '/no-existe' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(0);
  });

  it('shows the not found notice inside the shell', async () => {
    renderWithProviders({ path: '/no-existe' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a Inicio' })).toHaveAttribute('href', '/');
    const brandLink = screen
      .getAllByRole('link', { name: 'Entrenamientos' })
      .find((link) => link.getAttribute('href') === '/');

    expect(brandLink).toBeTruthy();
  });
});
