import { listCategoriesFromWorkouts } from './listCategoriesFromWorkouts';

describe('The Category List From Workouts', () => {
  it('lists distinct categories in alphabetical order', () => {
    const workouts = [
      { category: 'HIIT' },
      { category: 'cardio' },
      { category: 'fuerza' },
      { category: 'cardio' },
    ];

    expect(listCategoriesFromWorkouts(workouts)).toEqual(['cardio', 'fuerza', 'HIIT']);
  });

  it('answers an empty list when there are no workouts', () => {
    expect(listCategoriesFromWorkouts([])).toEqual([]);
  });
});
