import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes, MemoryRouter } from 'react-router';
import { PlanProvider } from '../../plan/PlanProvider';
import { writePlan } from '../../plan/planStorage';
import { graphqlFailsWith, neverResponds, respondsSlowly } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';
import { WorkoutDetailPage } from './WorkoutDetailPage';

function renderDetail(slug) {
  return renderWithProviders({
    ui: (
      <PlanProvider>
        <MemoryRouter initialEntries={[`/entrenamientos/${slug}`]}>
          <Routes>
            <Route path="/entrenamientos/:slug" element={<WorkoutDetailPage />} />
          </Routes>
        </MemoryRouter>
      </PlanProvider>
    ),
  });
}

describe('The Workout Detail Page', () => {
  it('shows the stats and the exercises of a known slug', async () => {
    renderDetail('fuerza-full-body');

    expect(await screen.findByRole('heading', { level: 1, name: 'Fuerza full body' })).toBeInTheDocument();
    expect(screen.getByText('fuerza')).toBeInTheDocument();
    expect(screen.getByText('intermedio')).toBeInTheDocument();
    expect(screen.getByText('45 min')).toBeInTheDocument();
    expect(screen.getByText('320 kcal')).toBeInTheDocument();
    expect(screen.getByText('mancuernas, banda elástica')).toBeInTheDocument();
    const items = within(screen.getByRole('list', { name: 'Ejercicios' })).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(within(items[0]).getByText('3 × 12 repeticiones')).toBeInTheDocument();
    expect(within(items[0]).getByText('Descanso 60 s')).toBeInTheDocument();
  });

  it('shows a not-found message for an unknown slug', async () => {
    renderDetail('no-existe');

    expect(await screen.findByText(/no encontramos ese entrenamiento/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute(
      'href',
      '/entrenamientos'
    );
  });

  it('shows an alert when the detail request fails', async () => {
    server.use(graphqlFailsWith('GetWorkoutDetail', 'Detalle no disponible.'));

    renderDetail('fuerza-full-body');

    expect(await screen.findByRole('alert')).toHaveTextContent('Detalle no disponible.');
    expect(screen.queryByRole('list', { name: 'Ejercicios' })).not.toBeInTheDocument();
  });

  it('says no equipment is needed when the workout has none', async () => {
    renderDetail('hiit-express');

    expect(await screen.findByRole('heading', { level: 1, name: 'HIIT express' })).toBeInTheDocument();
    expect(screen.getByText('Sin equipamiento')).toBeInTheDocument();
  });

  it('keeps the stats and tells there are no exercises for a workout without them', async () => {
    renderDetail('estiramiento-nocturno');

    expect(await screen.findByRole('heading', { level: 1, name: 'Estiramiento nocturno' })).toBeInTheDocument();
    expect(screen.getByText('20 min')).toBeInTheDocument();
    expect(screen.getByText('70 kcal')).toBeInTheDocument();
    expect(screen.getByText('colchoneta')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Este entrenamiento aún no tiene ejercicios.');
    expect(screen.queryByRole('list', { name: 'Ejercicios' })).not.toBeInTheDocument();
  });

  it('announces loading while the detail is requested', () => {
    server.use(neverResponds('GetWorkoutDetail'));

    renderDetail('fuerza-full-body');

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamiento…');
  });

  it('does not show the previous workout while the next one loads', async () => {
    server.use(respondsSlowly('GetWorkoutDetail', 50));
    const view = renderWithProviders({ path: '/entrenamientos/fuerza-full-body' });
    expect(await screen.findByRole('heading', { level: 1, name: 'Fuerza full body' })).toBeInTheDocument();

    await act(() => view.router.navigate('/entrenamientos/hiit-express'));

    expect(screen.queryByRole('heading', { name: 'Fuerza full body' })).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamiento…');
    expect(await screen.findByRole('heading', { level: 1, name: 'HIIT express' })).toBeInTheDocument();
  });

  it('adds the workout to the plan and shows En tu plan', async () => {
    renderDetail('fuerza-full-body');

    expect(await screen.findByRole('heading', { level: 1, name: 'Fuerza full body' })).toBeInTheDocument();
    userEvent.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));

    expect(screen.getByRole('button', { name: 'En tu plan' })).toBeDisabled();
  });

  it('shows En tu plan when the workout is already in the plan', async () => {
    writePlan([
      {
        slug: 'fuerza-full-body',
        title: 'Fuerza full body',
        durationMinutes: 45,
        caloriesBurned: 320,
        completed: false,
      },
    ]);

    renderDetail('fuerza-full-body');

    expect(await screen.findByRole('button', { name: 'En tu plan' })).toBeDisabled();
    userEvent.click(screen.getByRole('button', { name: 'En tu plan' }));
    expect(screen.getByRole('button', { name: 'En tu plan' })).toBeDisabled();
  });

  it('shows the category icon in the header next to the title', async () => {
    renderDetail('fuerza-full-body');

    await screen.findByRole('heading', { level: 1, name: 'Fuerza full body' });
    const headerIcon = within(screen.getByRole('article')).getAllByRole('img', { hidden: true })[0];
    expect(headerIcon).toHaveAttribute('data-icon', 'fuerza');
    expect(headerIcon).toHaveClass('h-8', 'w-8');
    expect(screen.getByText('fuerza')).toBeInTheDocument();
  });
});
