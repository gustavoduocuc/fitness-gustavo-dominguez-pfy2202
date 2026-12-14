import { findWorkoutBySlug } from './findWorkoutBySlug';

describe('The Workout Lookup By Slug', () => {
  const workouts = [
    { id: '1', slug: 'carrera-suave' },
    { id: '2', slug: 'hiit-express' },
  ];

  it('finds the workout with the given slug', () => {
    expect(findWorkoutBySlug(workouts, 'hiit-express')).toEqual(workouts[1]);
  });

  it('does not find a workout when the slug is unknown', () => {
    expect(findWorkoutBySlug(workouts, 'no-existe')).toBeUndefined();
  });
});
