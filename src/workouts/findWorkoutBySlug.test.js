import { findWorkoutBySlug } from './findWorkoutBySlug';

describe('The Workout Lookup By Slug', () => {
  const workouts = [
    { id: '1', slug: 'carrera-suave' },
    { id: '2', slug: 'hiit-express' },
  ];

  it('finds the workout with the given slug', () => {
    const workout = findWorkoutBySlug(workouts, 'hiit-express');

    expect(workout).toEqual(workouts[1]);
  });

  it('does not find a workout when the slug is unknown', () => {
    const workout = findWorkoutBySlug(workouts, 'no-existe');

    expect(workout).toBeUndefined();
  });
});
