import { screen } from '@testing-library/react';
import { Route, Routes, MemoryRouter } from 'react-router';
import { restFailsWith, restRespondsEmpty } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';
import { WorkoutDetailPage } from './WorkoutDetailPage';

function renderDetail(slug) {
  return renderWithProviders({
    ui: (
      <MemoryRouter initialEntries={[`/entrenamientos/${slug}`]}>
        <Routes>
          <Route path="/entrenamientos/:slug" element={<WorkoutDetailPage />} />
        </Routes>
      </MemoryRouter>
    ),
  });
}

describe('The Workout Detail Page', () => {
  it('shows metadata for a known slug without listing exercises', async () => {
    renderDetail('carrera-suave');

    expect(await screen.findByRole('heading', { level: 1, name: 'Carrera suave' })).toBeInTheDocument();
    expect(screen.getByText(/ritmo conversacional/i)).toBeInTheDocument();
    expect(screen.getByText('cardio')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: /ejercicios/i })).not.toBeInTheDocument();
  });

  it('shows a not-found message for an unknown slug', async () => {
    renderDetail('no-existe');

    expect(await screen.findByText(/no encontramos ese entrenamiento/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute(
      'href',
      '/entrenamientos'
    );
  });

  it('shows an alert when the catalog fails', async () => {
    server.use(restFailsWith('/api/workouts', 500, 'Detalle no disponible.'));

    renderDetail('carrera-suave');

    expect(await screen.findByRole('alert')).toHaveTextContent('Detalle no disponible.');
  });

  it('shows not found when the catalog is empty', async () => {
    server.use(restRespondsEmpty('/api/workouts'));

    renderDetail('carrera-suave');

    expect(await screen.findByText(/no encontramos ese entrenamiento/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute(
      'href',
      '/entrenamientos'
    );
  });
});
