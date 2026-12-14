import { PLAN_STORAGE_KEY, readPlan, writePlan } from './planStorage';

describe('The Plan Storage', () => {
  it('stores a valid plan and reads it back', () => {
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

  it('treats invalid stored data as an empty plan', () => {
    localStorage.setItem(PLAN_STORAGE_KEY, '{not-json');

    const broken = readPlan();

    expect(broken).toEqual([]);

    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify({ slug: 'x' }));

    const notAList = readPlan();

    expect(notAList).toEqual([]);

    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify([{ title: 'sin slug' }]));

    const missingSlug = readPlan();

    expect(missingSlug).toEqual([]);
  });
});
