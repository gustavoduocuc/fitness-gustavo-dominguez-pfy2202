import { screen, within } from '@testing-library/react';
import { writePlan } from '../plan/planStorage';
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
  it('offers Inicio, Entrenamientos and Mi plan', async () => {
    renderWithProviders({ path: '/' });

    const menu = await readMenu();
    const links = within(menu).getAllByRole('link');

    expect(links.map((link) => link.textContent)).toEqual(['Inicio', 'Entrenamientos', 'Mi plan']);
    expect(within(menu).getByRole('link', { name: /mi plan/i })).toHaveAttribute('href', '/mi-plan');
  });

  it('announces zero when the plan is empty', async () => {
    renderWithProviders({ path: '/' });

    const menu = await readMenu();

    expect(within(menu).getByRole('link', { name: 'Mi plan, 0 entrenamientos' })).toBeInTheDocument();
  });

  it('announces one workout in singular', async () => {
    writePlan([
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
    ]);

    renderWithProviders({ path: '/' });

    const menu = await readMenu();

    expect(within(menu).getByRole('link', { name: 'Mi plan, 1 entrenamiento' })).toBeInTheDocument();
  });

  it('announces the plan count when the plan has items', async () => {
    writePlan([
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
      {
        slug: 'hiit-express',
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        completed: false,
      },
    ]);

    renderWithProviders({ path: '/' });

    const menu = await readMenu();

    expect(within(menu).getByRole('link', { name: 'Mi plan, 2 entrenamientos' })).toBeInTheDocument();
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

  it('marks Mi plan on the mi-plan page', async () => {
    renderWithProviders({ path: '/mi-plan' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Mi plan');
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
