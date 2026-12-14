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

  it('does not duplicate a slug already in the plan', () => {
    const existing = {
      slug: 'carrera-suave',
      title: 'Carrera suave',
      durationMinutes: 30,
      caloriesBurned: 250,
      completed: false,
    };

    const plan = addWorkoutToPlan([existing], {
      slug: 'carrera-suave',
      title: 'Carrera suave',
      durationMinutes: 30,
      caloriesBurned: 250,
    });

    expect(plan).toEqual([existing]);
  });
});
