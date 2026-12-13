export function findWorkoutBySlug(workouts, slug) {
  return workouts.find(function matchesSlug(workout) {
    return workout.slug === slug;
  });
}
