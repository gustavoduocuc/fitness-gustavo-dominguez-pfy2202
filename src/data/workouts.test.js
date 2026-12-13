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

  it('describes every exercise by repetitions or by time, never both', () => {
    const exercises = workouts.flatMap((workout) => workout.exercises);

    expect(exercises.length).toBeGreaterThan(0);
    exercises.forEach(function expectExerciseShape(exercise) {
      expect(Object.keys(exercise).sort()).toEqual(
        ['durationSeconds', 'muscleGroup', 'name', 'reps', 'restSeconds', 'sets']
      );
      expect(typeof exercise.name).toBe('string');
      expect(typeof exercise.muscleGroup).toBe('string');
      expect(typeof exercise.sets).toBe('number');
      expect(typeof exercise.restSeconds).toBe('number');
      expect((exercise.reps === null) !== (exercise.durationSeconds === null)).toBe(true);
    });
  });

  it('gives every workout calories burned and an equipment list', () => {
    workouts.forEach(function expectDetailFields(workout) {
      expect(Number.isInteger(workout.caloriesBurned)).toBe(true);
      expect(workout.caloriesBurned).toBeGreaterThan(0);
      expect(Array.isArray(workout.equipment)).toBe(true);
    });
  });

  it('includes at least one workout that needs no equipment', () => {
    const withoutEquipment = workouts.filter((workout) => workout.equipment.length === 0);

    expect(withoutEquipment.length).toBeGreaterThan(0);
  });
});
