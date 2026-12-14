import { addWorkoutToPlan, togglePlanItemCompleted } from './planTransitions';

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

  it('toggles completed for a slug and undoes it', () => {
    const plan = [
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
    ];

    const done = togglePlanItemCompleted(plan, 'carrera-suave');
    expect(done[0].completed).toBe(true);

    const undone = togglePlanItemCompleted(done, 'carrera-suave');
    expect(undone[0].completed).toBe(false);
  });
});
