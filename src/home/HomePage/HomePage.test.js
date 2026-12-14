import { screen, within } from '@testing-library/react';
import { neverResponds, restFailsWith, restRespondsEmpty } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Home Page', () => {
  it('welcomes the person with the app title', async () => {
    renderWithProviders({ path: '/' });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Seguimiento de entrenamientos' })
    ).toBeInTheDocument();
  });

  it('explains what the app is for', async () => {
    renderWithProviders({ path: '/' });

    expect(await screen.findByText(/sigue tu progreso/i)).toBeInTheDocument();
  });

  it('shows a loading status while featured workouts are pending', async () => {
    server.use(neverResponds('/api/workouts'));

    renderWithProviders({ path: '/' });

    expect(await screen.findByRole('status')).toHaveTextContent(/cargando destacados/i);
  });

  it('shows an alert when featured workouts fail', async () => {
    server.use(restFailsWith('/api/workouts', 500, 'Destacados no disponibles.'));

    renderWithProviders({ path: '/' });

    expect(await screen.findByRole('alert')).toHaveTextContent('Destacados no disponibles.');
  });

  it('shows an empty state when there are no featured workouts', async () => {
    server.use(restRespondsEmpty('/api/workouts'));

    renderWithProviders({ path: '/' });

    expect(await screen.findByText(/no hay entrenamientos destacados/i)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/no hay entrenamientos destacados/i);
  });

  it('shows featured workouts and a link to the catalog', async () => {
    renderWithProviders({ path: '/' });

    expect(await screen.findByRole('heading', { name: 'Carrera suave' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Fuerza full body' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Movilidad matutina' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'HIIT express' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver todos los entrenamientos' })).toHaveAttribute(
      'href',
      '/entrenamientos'
    );
  });

  it('shows a category icon in every featured workout', async () => {
    renderWithProviders({ path: '/' });

    const cards = await screen.findAllByRole('article');
    cards.forEach((card) => {
      expect(within(card).getAllByRole('img', { hidden: true })[0]).toHaveAttribute('data-icon');
    });
  });
});
