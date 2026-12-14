import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { neverResponds, restFailsWith, restRespondsEmpty } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';
import { WorkoutsPage } from './WorkoutsPage';

function renderPage() {
  return renderWithProviders({
    ui: (
      <MemoryRouter>
        <WorkoutsPage />
      </MemoryRouter>
    ),
  });
}

describe('The Workouts Page', () => {
  it('shows a loading status while the catalog is pending', async () => {
    server.use(neverResponds('/api/workouts'));

    renderPage();

    expect(await screen.findByRole('status')).toHaveTextContent(/cargando/i);
  });

  it('shows an alert when the catalog fails', async () => {
    server.use(restFailsWith('/api/workouts', 500, 'No se pudo cargar el catálogo.'));

    renderPage();

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el catálogo.');
  });

  it('shows an empty state when there are no workouts', async () => {
    server.use(restRespondsEmpty('/api/workouts'));

    renderPage();

    expect(await screen.findByText(/no hay entrenamientos/i)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/no hay entrenamientos/i);
  });

  it('lists workout cards when the catalog loads', async () => {
    renderPage();

    expect(await screen.findByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Carrera suave' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /carrera suave/i })).toHaveAttribute(
      'href',
      '/entrenamientos/carrera-suave'
    );
  });

  it('filters the list by category and duration', async () => {
    renderPage();

    await screen.findByRole('heading', { name: 'Carrera suave' });

    userEvent.selectOptions(screen.getByLabelText('Categoría'), 'cardio');
    userEvent.selectOptions(screen.getByLabelText('Duración'), '30');

    const list = screen.getByRole('list', { name: 'Entrenamientos' });
    expect(within(list).getByRole('heading', { name: 'Carrera suave' })).toBeInTheDocument();
    expect(within(list).queryByRole('heading', { name: 'Caminata con intervalos' })).not.toBeInTheDocument();
    expect(within(list).queryByRole('heading', { name: 'Fuerza full body' })).not.toBeInTheDocument();
  });

  it('shows an empty filter message when nothing matches', async () => {
    renderPage();

    await screen.findByRole('heading', { name: 'Carrera suave' });

    userEvent.selectOptions(screen.getByLabelText('Categoría'), 'HIIT');
    userEvent.selectOptions(screen.getByLabelText('Duración'), '45');

    expect(await screen.findByText(/ningún entrenamiento coincide/i)).toBeInTheDocument();
  });

  it('shows the icon of its category in every workout card', async () => {
    renderPage();

    const cards = await screen.findAllByRole('article');
    const carrera = cards.find((card) => within(card).queryByRole('heading', { name: 'Carrera suave' }));
    const fuerza = cards.find((card) => within(card).queryByRole('heading', { name: 'Fuerza full body' }));
    expect(within(carrera).getAllByRole('img', { hidden: true })[0]).toHaveAttribute('data-icon', 'cardio');
    expect(within(fuerza).getAllByRole('img', { hidden: true })[0]).toHaveAttribute('data-icon', 'fuerza');
  });
});
