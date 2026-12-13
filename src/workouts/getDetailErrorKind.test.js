import { GET_WORKOUT_DETAIL } from '../graphql/queries';
import { graphqlFailsWith } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testing/renderWithProviders';
import { getDetailErrorKind } from './getDetailErrorKind';

async function captureQueryError(slug) {
  const view = renderWithProviders({ ui: <p>cliente</p> });
  try {
    await view.client.query({ query: GET_WORKOUT_DETAIL, variables: { slug } });
  } catch (error) {
    return error;
  }
  throw new Error('La consulta debía fallar');
}

describe('The Detail Error Kind', () => {
  it('recognizes a not-found error from the service', async () => {
    const error = await captureQueryError('no-existe');

    expect(getDetailErrorKind(error)).toBe('not-found');
  });

  it('treats any other service error as a failure', async () => {
    server.use(graphqlFailsWith('GetWorkoutDetail', 'Detalle no disponible.'));

    const error = await captureQueryError('fuerza-full-body');

    expect(getDetailErrorKind(error)).toBe('error');
  });
});
