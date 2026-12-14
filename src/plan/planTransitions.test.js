import { addWorkoutToPlan } from './planTransitions';

describe('The Plan Transitions', () => {
  it('adds a workout with completed false', () => {
    const workout = {
      slug: 'carrera-suave',
      title: 'Carrera suave',
      durationMinutes: 30,
      caloriesBurned: 250,
    };

    const plan = addWorkoutToPlan([], workout);

    expect(plan).toEqual([
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
    ]);
  });
});
