import {
  addWorkoutToPlan,
  clearPlan,
  removeWorkoutFromPlan,
  togglePlanItemCompleted,
} from './planTransitions';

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

  it('keeps the other item unchanged when one workout is completed', () => {
    const plan = [
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
      {
        slug: 'hiit-express',
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        completed: true,
      },
    ];

    const next = togglePlanItemCompleted(plan, 'carrera-suave');

    expect(next[1]).toEqual(plan[1]);
    expect(next[0].completed).toBe(true);
  });

  it('removes only the item with the given slug', () => {
    const plan = [
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
      {
        slug: 'hiit-express',
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        completed: true,
      },
    ];

    const remaining = removeWorkoutFromPlan(plan, 'carrera-suave');

    expect(remaining).toEqual([plan[1]]);
  });

  it('clears the plan to an empty list', () => {
    const plan = [
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
    ];

    const cleared = clearPlan(plan);

    expect(cleared).toEqual([]);
  });
});
