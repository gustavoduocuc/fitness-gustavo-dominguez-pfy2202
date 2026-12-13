import { workouts } from './workouts';

const requiredCategories = ['cardio', 'fuerza', 'flexibilidad', 'HIIT', 'movilidad'];
const requiredFields = ['id', 'slug', 'title', 'durationMinutes', 'category', 'level', 'summary', 'exercises'];

describe('The Workout Seed Catalog', () => {
  it('contains exactly ten workouts', () => {
    expect(workouts).toHaveLength(10);
  });

  it('covers every required category at least once', () => {
    const categories = new Set(workouts.map((workout) => workout.category));

    requiredCategories.forEach(function expectCategory(category) {
      expect(categories.has(category)).toBe(true);
    });
  });

  it('exposes the catalog fields on every workout', () => {
    workouts.forEach(function expectFields(workout) {
      requiredFields.forEach(function expectField(field) {
        expect(workout).toHaveProperty(field);
      });
    });
  });

  it('reserves exactly one workout with an empty exercises list', () => {
    const emptyExerciseWorkouts = workouts.filter((workout) => workout.exercises.length === 0);

    expect(emptyExerciseWorkouts).toHaveLength(1);
  });
});
