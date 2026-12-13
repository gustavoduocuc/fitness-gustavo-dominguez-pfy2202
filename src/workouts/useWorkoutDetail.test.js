import { screen } from '@testing-library/react';
import { graphqlFailsWith } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testing/renderWithProviders';
import { useWorkoutDetail } from './useWorkoutDetail';

function DetailProbe(props) {
  const detail = useWorkoutDetail(props.slug);

  return (
    <p>
      {detail.status}
      {detail.workout ? ` ${detail.workout.title}` : ''}
      {detail.error ? ` ${detail.error.message}` : ''}
    </p>
  );
}

describe('The Workout Detail Hook', () => {
  it('goes from loading to the workout of the slug', async () => {
    renderWithProviders({ ui: <DetailProbe slug="fuerza-full-body" /> });

    expect(screen.getByText('loading')).toBeInTheDocument();
    expect(await screen.findByText('success Fuerza full body')).toBeInTheDocument();
  });

  it('reports not found for an unknown slug', async () => {
    renderWithProviders({ ui: <DetailProbe slug="no-existe" /> });

    expect(await screen.findByText(/^not-found/)).toBeInTheDocument();
  });

  it('reports an error without workout data when the service fails', async () => {
    server.use(graphqlFailsWith('GetWorkoutDetail', 'Detalle no disponible.'));

    renderWithProviders({ ui: <DetailProbe slug="fuerza-full-body" /> });

    expect(await screen.findByText('error Detalle no disponible.')).toBeInTheDocument();
  });
});
