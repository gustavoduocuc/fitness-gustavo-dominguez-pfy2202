import { renderWithProviders } from '../testing/renderWithProviders';
import { GET_WORKOUT_DETAIL } from './queries';

describe('The Workout Detail Query', () => {
  it('asks the service for the fields of the workout by slug', async () => {
    const view = renderWithProviders({ ui: <p>cliente</p> });

    const result = await view.client.query({
      query: GET_WORKOUT_DETAIL,
      variables: { slug: 'hiit-express' },
    });

    expect(result.data.workoutDetail).toEqual(
      expect.objectContaining({
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        equipment: [],
      })
    );
    expect(result.data.workoutDetail.exercises).toHaveLength(2);
    expect(result.data.workoutDetail.exercises[0]).toEqual(
      expect.objectContaining({ name: 'Burpees', durationSeconds: 40, restSeconds: 20 })
    );
  });
});
