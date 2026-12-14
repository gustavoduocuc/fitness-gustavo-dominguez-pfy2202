import { PLAN_STORAGE_KEY, readPlan, writePlan } from './planStorage';

describe('The Plan Storage', () => {
  it('round-trips a valid plan array under trainingPlan', () => {
    const plan = [
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: true,
      },
    ];

    writePlan(plan);

    expect(localStorage.getItem(PLAN_STORAGE_KEY)).toBe(JSON.stringify(plan));
    expect(readPlan()).toEqual(plan);
  });

  it('returns an empty plan when stored data is invalid', () => {
    localStorage.setItem(PLAN_STORAGE_KEY, '{not-json');
    expect(readPlan()).toEqual([]);

    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify({ slug: 'x' }));
    expect(readPlan()).toEqual([]);

    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify([{ title: 'sin slug' }]));
    expect(readPlan()).toEqual([]);
  });
});
