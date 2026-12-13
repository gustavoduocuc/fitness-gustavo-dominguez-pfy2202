import { filterWorkouts } from './filterWorkouts';

const sample = [
  { id: '1', title: 'A', category: 'cardio', durationMinutes: 30 },
  { id: '2', title: 'B', category: 'fuerza', durationMinutes: 45 },
  { id: '3', title: 'C', category: 'cardio', durationMinutes: 20 },
  { id: '4', title: 'D', category: 'HIIT', durationMinutes: 20 },
];

describe('The Workout Filters', () => {
  it('keeps every workout when filters are empty', () => {
    expect(filterWorkouts(sample, { category: '', durationMinutes: '' })).toEqual(sample);
  });

  it('keeps workouts of the chosen category', () => {
    expect(filterWorkouts(sample, { category: 'cardio', durationMinutes: '' })).toEqual([
      sample[0],
      sample[2],
    ]);
  });

  it('keeps workouts of the chosen duration', () => {
    expect(filterWorkouts(sample, { category: '', durationMinutes: '20' })).toEqual([
      sample[2],
      sample[3],
    ]);
  });

  it('keeps workouts matching category and duration together', () => {
    expect(filterWorkouts(sample, { category: 'cardio', durationMinutes: '20' })).toEqual([
      sample[2],
    ]);
  });
});
